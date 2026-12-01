
const express = require("express");
const router = express.Router();
const conexion = require("../config/db");
const verificarToken = require("../middlewares/authMiddleware");
const verificarAdmin = require("../middlewares/adminMiddleware");

// OBTENER TODOS LOS CLIENTES
router.get("/admin/todos", verificarToken, verificarAdmin, (req, res) => {
  const sql = `
    SELECT
      u.id,
      u.nombre,
      u.apellido,
      u.email,
      u.telefono,
      u.created_at,
      COUNT(p.id) AS cantidad_pedidos
    FROM usuarios u
    LEFT JOIN pedidos p ON p.usuario_id = u.id
    WHERE u.rol = 'cliente'
    GROUP BY
      u.id,
      u.nombre,
      u.apellido,
      u.email,
      u.telefono,
      u.created_at
    ORDER BY u.created_at DESC
  `;

  conexion.query(sql, (error, resultados) => {
    if (error) {
      console.error("Error al obtener clientes:", error);
      return res.status(500).json({
        mensaje: "Error al obtener los clientes"
      });
    }

    res.json(resultados);
  });
});

module.exports = router;
