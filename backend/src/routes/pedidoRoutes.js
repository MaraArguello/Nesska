const express = require("express");
const router = express.Router();
const crypto = require("crypto");

const conexion = require("../config/db");
const verificarToken = require("../middlewares/authMiddleware");
const verificarAdmin = require("../middlewares/adminMiddleware");

const db = conexion.promise();

// CREAR PEDIDO Y GENERAR PAGO EN MERCADO PAGO
router.post("/", verificarToken, async (req, res) => {
  const { items, direccion_id } = req.body;

  if (
    !Number.isInteger(Number(direccion_id)) ||
    Number(direccion_id) <= 0
  ) {
    return res.status(400).json({
      mensaje: "Seleccioná una dirección de entrega válida"
    });
  }

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
      mensaje: "El carrito está vacío"
    });
  }

  for (const item of items) {
    if (
      !Number.isInteger(Number(item.variante_id)) ||
      !Number.isInteger(Number(item.cantidad)) ||
      Number(item.variante_id) <= 0 ||
      Number(item.cantidad) <= 0
    ) {
      return res.status(400).json({
        mensaje: "Los productos o las cantidades no son válidos"
      });
    }
  }

  if (!process.env.MP_ACCESS_TOKEN) {
    return res.status(500).json({
      mensaje: "No está configurado el acceso a Mercado Pago"
    });
  }

  const cantidades = new Map();

  for (const item of items) {
    const id = Number(item.variante_id);
    const cantidad = Number(item.cantidad);

    cantidades.set(id, (cantidades.get(id) || 0) + cantidad);
  }

  let transaccionIniciada = false;

  try {
    await db.beginTransaction();
    transaccionIniciada = true;

    // Verificar dirección
    const [direcciones] = await db.query(
      `SELECT id
       FROM direcciones
       WHERE id = ? AND usuario_id = ?
       FOR UPDATE`,
      [Number(direccion_id), req.usuarioId]
    );

    if (direcciones.length === 0) {
      const error = new Error("La dirección seleccionada no es válida");
      error.status = 400;
      throw error;
    }

    // Obtener datos del cliente
    const [usuarios] = await db.query(
      `SELECT nombre, apellido, email
       FROM usuarios
       WHERE id = ?`,
      [req.usuarioId]
    );

    if (usuarios.length === 0) {
      const error = new Error("No se encontró el usuario");
      error.status = 404;
      throw error;
    }

    const usuario = usuarios[0];

    let total = 0;
    const productosCompra = [];

    // Verificar productos, precios y stock
    for (const [varianteId, cantidad] of cantidades) {
      const [resultados] = await db.query(
        `SELECT
          v.id,
          v.stock,
          p.nombre,
          p.precio
         FROM variantes v
         INNER JOIN productos p ON v.producto_id = p.id
         WHERE v.id = ? AND p.activo = 1
         FOR UPDATE`,
        [varianteId]
      );

      if (resultados.length === 0) {
        const error = new Error(
          "Uno de los productos ya no está disponible"
        );
        error.status = 400;
        throw error;
      }

      const producto = resultados[0];

      if (producto.stock < cantidad) {
        const error = new Error(
          `No hay stock suficiente de ${producto.nombre}`
        );
        error.status = 400;
        throw error;
      }

      const precio = Number(producto.precio);

      total += precio * cantidad;

      productosCompra.push({
        varianteId,
        cantidad,
        precio
      });
    }

    if (!Number.isFinite(total) || total <= 0) {
      const error = new Error("El total del pedido no es válido");
      error.status = 400;
      throw error;
    }

    // Crear pedido pendiente en MySQL
    const [pedido] = await db.query(
      `INSERT INTO pedidos
       (usuario_id, direccion_id, total, estado)
       VALUES (?, ?, ?, 'pendiente')`,
      [
        req.usuarioId,
        Number(direccion_id),
        total.toFixed(2)
      ]
    );

    const pedidoId = pedido.insertId;

    // Guardar el detalle sin descontar stock
    for (const producto of productosCompra) {
      await db.query(
        `INSERT INTO detalle_pedido
         (pedido_id, variante_id, cantidad, precio_unitario)
         VALUES (?, ?, ?, ?)`,
        [
          pedidoId,
          producto.varianteId,
          producto.cantidad,
          producto.precio
        ]
      );
    }

    // Crear orden en Mercado Pago
    const respuestaMP = await fetch(
      "https://api.mercadopago.com/v1/orders",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.MP_ACCESS_TOKEN}`,
          "X-Idempotency-Key": crypto.randomUUID()
        },
        body: JSON.stringify({
          type: "online",
          total_amount: total.toFixed(2),
          external_reference: String(pedidoId),
          processing_mode: "manual",
          payer: {
            email: usuario.email
          },
          items: [
            {
              title: "Compra NESSKA",
              quantity: 1,
              unit_price: total.toFixed(2)
            }
          ]
        })
      }
    );

    const datosMP = await respuestaMP.json();

    if (!respuestaMP.ok) {
      console.error("Error de Mercado Pago:", datosMP);

      const error = new Error(
        datosMP.message ||
        datosMP.error ||
        "Mercado Pago no pudo generar el pago"
      );

      error.status = 502;
      throw error;
    }

    if (!datosMP.id || !datosMP.checkout_url) {
      console.error("Respuesta inesperada de Mercado Pago:", datosMP);

      const error = new Error(
        "Mercado Pago no devolvió el enlace de pago"
      );

      error.status = 502;
      throw error;
    }

    // Guardar identificador de Mercado Pago
    await db.query(
      `UPDATE pedidos
       SET mp_order_id = ?
       WHERE id = ?`,
      [String(datosMP.id), pedidoId]
    );

    await db.commit();
    transaccionIniciada = false;

    return res.status(201).json({
      mensaje: "Pedido creado. Continuá con el pago.",
      pedido_id: pedidoId,
      total,
      checkout_url: datosMP.checkout_url
    });

  } catch (error) {
    if (transaccionIniciada) {
      await db.rollback();
    }

    console.error("Error al crear pedido:", error);

    return res.status(error.status || 500).json({
      mensaje: error.status
        ? error.message
        : "No se pudo iniciar el proceso de pago"
    });
  }
});


// OBTENER LOS PEDIDOS DEL CLIENTE
router.get("/", verificarToken, async (req, res) => {
  try {
    const [pedidos] = await db.query(
      `SELECT
        p.id AS pedido_id,
        p.created_at,
        p.total,
        p.estado,
        dp.cantidad,
        dp.precio_unitario,
        pr.nombre AS producto,
        v.talle,
        v.color
       FROM pedidos p
       LEFT JOIN detalle_pedido dp
         ON p.id = dp.pedido_id
       LEFT JOIN variantes v
         ON dp.variante_id = v.id
       LEFT JOIN productos pr
         ON v.producto_id = pr.id
       WHERE p.usuario_id = ?
       ORDER BY p.created_at DESC, p.id DESC`,
      [req.usuarioId]
    );

    res.json(pedidos);

  } catch (error) {
    console.error("Error al obtener pedidos:", error);

    res.status(500).json({
      mensaje: "No se pudieron obtener tus pedidos"
    });
  }
});


// ==========================================
// ADMINISTRADOR: OBTENER TODOS LOS PEDIDOS
// ==========================================

router.get(
  "/admin/todos",
  verificarToken,
  verificarAdmin,
  async (req, res) => {
    try {
      const [pedidos] = await db.query(
        `SELECT
          p.id AS pedido_id,
          p.created_at,
          p.total,
          p.estado,
          u.nombre,
          u.apellido,
          u.email,
          d.calle,
          d.numero,
          d.ciudad,
          d.provincia,
          d.codigo_postal,
          dp.cantidad,
          dp.precio_unitario,
          pr.nombre AS producto,
          v.talle,
          v.color
        FROM pedidos p
        INNER JOIN usuarios u
          ON p.usuario_id = u.id
        LEFT JOIN direcciones d
          ON p.direccion_id = d.id
        LEFT JOIN detalle_pedido dp
          ON p.id = dp.pedido_id
        LEFT JOIN variantes v
          ON dp.variante_id = v.id
        LEFT JOIN productos pr
          ON v.producto_id = pr.id
        ORDER BY p.created_at DESC, p.id DESC`
      );

      res.json(pedidos);

    } catch (error) {
      console.error("Error al obtener todos los pedidos:", error);

      res.status(500).json({
        mensaje: "No se pudieron obtener los pedidos"
      });
    }
  }
);


// ==========================================
// ADMINISTRADOR: CAMBIAR ESTADO DEL PEDIDO
// ==========================================

router.put(
  "/admin/:id/estado",
  verificarToken,
  verificarAdmin,
  async (req, res) => {
    try {
      const pedidoId = Number(req.params.id);
      const { estado } = req.body;

      const estadosPermitidos = [
        "pendiente",
        "pagado",
        "preparando",
        "enviado",
        "entregado",
        "cancelado"
      ];

      if (
        !Number.isInteger(pedidoId) ||
        pedidoId <= 0 ||
        !estadosPermitidos.includes(estado)
      ) {
        return res.status(400).json({
          mensaje: "El pedido o el estado no son válidos"
        });
      }

      const [resultado] = await db.query(
        `UPDATE pedidos
         SET estado = ?
         WHERE id = ?`,
        [estado, pedidoId]
      );

      if (resultado.affectedRows === 0) {
        return res.status(404).json({
          mensaje: "No se encontró el pedido"
        });
      }

      res.json({
        mensaje: "Estado del pedido actualizado correctamente"
      });

    } catch (error) {
      console.error("Error al actualizar el pedido:", error);

      res.status(500).json({
        mensaje: "No se pudo actualizar el estado del pedido"
      });
    }
  }
);


module.exports = router;