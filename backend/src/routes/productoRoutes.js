
const express = require("express");
const router = express.Router();

const conexion = require("../config/db");
const verificarToken = require("../middlewares/authMiddleware");
const verificarAdmin = require("../middlewares/adminMiddleware");

const db = conexion.promise();

// ==========================================
// ADMIN: OBTENER TODOS LOS PRODUCTOS
// ==========================================

router.get(
  "/admin/todos",
  verificarToken,
  verificarAdmin,
  async (req, res) => {
    try {
      const [productos] = await db.query(
        `SELECT
          p.id,
          p.categoria_id,
          p.nombre,
          p.descripcion,
          p.precio,
          p.imagen,
          p.activo,
          p.created_at,
          p.subcategoria,
          c.nombre AS categoria
        FROM productos p
        LEFT JOIN categorias c
          ON p.categoria_id = c.id
        ORDER BY p.created_at DESC, p.id DESC`
      );

      res.json(productos);
    } catch (error) {
      console.error("Error al obtener productos:", error);

      res.status(500).json({
        mensaje: "No se pudieron obtener los productos"
      });
    }
  }
);


// ==========================================
// ADMIN: OBTENER CATEGORÍAS ACTIVAS
// ==========================================

router.get(
  "/admin/categorias",
  verificarToken,
  verificarAdmin,
  async (req, res) => {
    try {
      const [categorias] = await db.query(
        `SELECT id, nombre
         FROM categorias
         WHERE activa = 1
         ORDER BY nombre`
      );

      res.json(categorias);
    } catch (error) {
      console.error("Error al obtener categorías:", error);

      res.status(500).json({
        mensaje: "No se pudieron obtener las categorías"
      });
    }
  }
);


// ==========================================
// ADMIN: CREAR PRODUCTO
// ==========================================

router.post(
  "/admin/crear",
  verificarToken,
  verificarAdmin,
  async (req, res) => {
    try {
      const {
        categoria_id,
        nombre,
        descripcion,
        precio,
        imagen,
        subcategoria
      } = req.body;

      if (
        !nombre ||
        !Number.isInteger(Number(categoria_id)) ||
        Number(categoria_id) <= 0 ||
        !Number.isFinite(Number(precio)) ||
        Number(precio) <= 0
      ) {
        return res.status(400).json({
          mensaje: "Completá correctamente los datos del producto"
        });
      }

      const [categorias] = await db.query(
        `SELECT id FROM categorias
         WHERE id = ? AND activa = 1`,
        [Number(categoria_id)]
      );

      if (categorias.length === 0) {
        return res.status(400).json({
          mensaje: "La categoría seleccionada no existe o está inactiva"
        });
      }

      const [resultado] = await db.query(
        `INSERT INTO productos
          (categoria_id, nombre, descripcion, precio, imagen, subcategoria, activo)
         VALUES (?, ?, ?, ?, ?, ?, 1)`,
        [
          Number(categoria_id),
          nombre.trim(),
          descripcion || null,
          Number(precio),
          imagen || null,
          subcategoria || null
        ]
      );

      res.status(201).json({
        mensaje: "Producto creado correctamente",
        id: resultado.insertId
      });
    } catch (error) {
      console.error("Error al crear producto:", error);

      res.status(500).json({
        mensaje: "No se pudo crear el producto"
      });
    }
  }
);


// ==========================================
// ADMIN: EDITAR PRODUCTO
// ==========================================

router.put(
  "/admin/:id",
  verificarToken,
  verificarAdmin,
  async (req, res) => {
    try {
      const id = Number(req.params.id);

      const {
        categoria_id,
        nombre,
        descripcion,
        precio,
        imagen,
        subcategoria
      } = req.body;

      if (
        !Number.isInteger(id) ||
        id <= 0 ||
        !nombre ||
        !Number.isInteger(Number(categoria_id)) ||
        Number(categoria_id) <= 0 ||
        !Number.isFinite(Number(precio)) ||
        Number(precio) <= 0
      ) {
        return res.status(400).json({
          mensaje: "Los datos del producto no son válidos"
        });
      }

      const [categorias] = await db.query(
        `SELECT id FROM categorias
         WHERE id = ? AND activa = 1`,
        [Number(categoria_id)]
      );

      if (categorias.length === 0) {
        return res.status(400).json({
          mensaje: "La categoría seleccionada no es válida"
        });
      }

      const [resultado] = await db.query(
        `UPDATE productos
         SET categoria_id = ?,
             nombre = ?,
             descripcion = ?,
             precio = ?,
             imagen = ?,
             subcategoria = ?
         WHERE id = ?`,
        [
          Number(categoria_id),
          nombre.trim(),
          descripcion || null,
          Number(precio),
          imagen || null,
          subcategoria || null,
          id
        ]
      );

      if (resultado.affectedRows === 0) {
        return res.status(404).json({
          mensaje: "No se encontró el producto"
        });
      }

      res.json({
        mensaje: "Producto actualizado correctamente"
      });
    } catch (error) {
      console.error("Error al editar producto:", error);

      res.status(500).json({
        mensaje: "No se pudo editar el producto"
      });
    }
  }
);


// ==========================================
// ADMIN: ACTIVAR O DESACTIVAR PRODUCTO
// ==========================================

router.patch(
  "/admin/:id/activo",
  verificarToken,
  verificarAdmin,
  async (req, res) => {
    try {
      const id = Number(req.params.id);
      const { activo } = req.body;

      if (
        !Number.isInteger(id) ||
        id <= 0 ||
        typeof activo !== "boolean"
      ) {
        return res.status(400).json({
          mensaje: "Los datos enviados no son válidos"
        });
      }

      const [resultado] = await db.query(
        `UPDATE productos
         SET activo = ?
         WHERE id = ?`,
        [activo ? 1 : 0, id]
      );

      if (resultado.affectedRows === 0) {
        return res.status(404).json({
          mensaje: "No se encontró el producto"
        });
      }

      res.json({
        mensaje: activo
          ? "Producto activado correctamente"
          : "Producto desactivado correctamente"
      });
    } catch (error) {
      console.error("Error al cambiar estado del producto:", error);

      res.status(500).json({
        mensaje: "No se pudo cambiar el estado del producto"
      });
    }
  }
);


// ==========================================
// ADMIN: AGREGAR VARIANTE
// ==========================================

router.post(
  "/admin/:id/variantes",
  verificarToken,
  verificarAdmin,
  async (req, res) => {
    try {
      const productoId = Number(req.params.id);
      const { talle, color, sku, stock } = req.body;

      if (
        !Number.isInteger(productoId) ||
        productoId <= 0 ||
        !talle ||
        !color ||
        !Number.isInteger(Number(stock)) ||
        Number(stock) < 0
      ) {
        return res.status(400).json({
          mensaje: "Completá correctamente los datos de la variante"
        });
      }

      const [productos] = await db.query(
        "SELECT id FROM productos WHERE id = ?",
        [productoId]
      );

      if (productos.length === 0) {
        return res.status(404).json({
          mensaje: "No se encontró el producto"
        });
      }

      const [resultado] = await db.query(
        `INSERT INTO variantes
          (producto_id, talle, color, sku, stock)
         VALUES (?, ?, ?, ?, ?)`,
        [
          productoId,
          talle.trim(),
          color.trim(),
          sku || null,
          Number(stock)
        ]
      );

      res.status(201).json({
        mensaje: "Variante agregada correctamente",
        id: resultado.insertId
      });
    } catch (error) {
      console.error("Error al agregar variante:", error);

      res.status(500).json({
        mensaje: "No se pudo agregar la variante. Verificá que el SKU no esté repetido."
      });
    }
  }
);


// ==========================================
// ADMIN: MODIFICAR STOCK
// ==========================================

router.patch(
  "/admin/variantes/:id/stock",
  verificarToken,
  verificarAdmin,
  async (req, res) => {
    try {
      const varianteId = Number(req.params.id);
      const { stock } = req.body;

      if (
        !Number.isInteger(varianteId) ||
        varianteId <= 0 ||
        !Number.isInteger(Number(stock)) ||
        Number(stock) < 0
      ) {
        return res.status(400).json({
          mensaje: "El stock ingresado no es válido"
        });
      }

      const [resultado] = await db.query(
        `UPDATE variantes
         SET stock = ?
         WHERE id = ?`,
        [Number(stock), varianteId]
      );

      if (resultado.affectedRows === 0) {
        return res.status(404).json({
          mensaje: "No se encontró la variante"
        });
      }

      res.json({
        mensaje: "Stock actualizado correctamente"
      });
    } catch (error) {
      console.error("Error al actualizar stock:", error);

      res.status(500).json({
        mensaje: "No se pudo actualizar el stock"
      });
    }
  }
);


// ==========================================
// ADMIN: OBTENER VARIANTES DE UN PRODUCTO
// ==========================================

router.get(
  "/admin/:id/variantes",
  verificarToken,
  verificarAdmin,
  async (req, res) => {
    try {
      const productoId = Number(req.params.id);

      if (!Number.isInteger(productoId) || productoId <= 0) {
        return res.status(400).json({
          mensaje: "El producto no es válido"
        });
      }

      const [variantes] = await db.query(
        `SELECT id, producto_id, talle, color, sku, stock
         FROM variantes
         WHERE producto_id = ?
         ORDER BY color, talle`,
        [productoId]
      );

      res.json(variantes);
    } catch (error) {
      console.error("Error al obtener variantes:", error);

      res.status(500).json({
        mensaje: "No se pudieron obtener las variantes"
      });
    }
  }
);

module.exports = router;
