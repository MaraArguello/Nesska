
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const conexion = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const pedidoRoutes = require("./routes/pedidoRoutes");
const direccionRoutes = require("./routes/direccionRoutes");
const clienteRoutes = require("./routes/clienteRoutes");
const productoRoutes = require("./routes/productoRoutes");

const app = express();

// MIDDLEWARES
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/pedidos", pedidoRoutes);
app.use("/api/direcciones", direccionRoutes);
app.use("/api/clientes", clienteRoutes);
app.use("/api/productos", productoRoutes);

// RUTA PRINCIPAL
app.get("/", (req, res) => {
  res.send("NESSKA - Servidor funcionando correctamente 💗");
});

// COMPROBAR CONEXIÓN CON MYSQL
app.get("/api/estado-db", (req, res) => {
  conexion.query("SELECT DATABASE() AS base", (error, resultados) => {
    if (error) {
      console.error(error);
      return res.status(500).json({
        mensaje: "Error al consultar MySQL"
      });
    }

    res.json({
      mensaje: "Conexión con MySQL exitosa",
      base: resultados[0].base
    });
  });
});

// OBTENER CATEGORÍAS
app.get("/api/categorias", (req, res) => {
  conexion.query("SELECT * FROM categorias", (error, resultados) => {
    if (error) {
      console.error(error);
      return res.status(500).json({
        mensaje: "Error al obtener categorías",
        error: error.message
      });
    }

    res.json(resultados);
  });
});


 // OBTENER TODOS LOS PRODUCTOS
app.get("/api/productos", (req, res) => {
  const sql = `
    SELECT 
      productos.*,
      categorias.nombre AS categoria
    FROM productos
    INNER JOIN categorias
      ON productos.categoria_id = categorias.id
    WHERE productos.activo = 1
  `;

  conexion.query(sql, (error, resultados) => {
    if (error) {
      console.error(error);
      return res.status(500).json({
        mensaje: "Error al obtener productos",
        error: error.message
      });
    }

    res.json(resultados);
  });
});



app.get("/api/productos/:id/variantes", (req, res) => {
  const { id } = req.params;

  const sql = `
    SELECT id, producto_id, talle, color, stock
    FROM variantes
    WHERE producto_id = ?
    ORDER BY color, talle
  `;

  conexion.query(sql, [id], (error, resultados) => {
    if (error) {
      console.error(error);
      return res.status(500).json({
        mensaje: "Error al obtener variantes",
        error: error.message
      });
    }

    res.json(resultados);
  });
});



// INICIAR SERVIDOR
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`NESSKA funcionando en http://localhost:${PORT}`);
});
