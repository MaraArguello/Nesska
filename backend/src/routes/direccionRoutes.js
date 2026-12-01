
const express = require("express");
const router = express.Router();

const conexion = require("../config/db");
const verificarToken = require("../middlewares/authMiddleware");

const db = conexion.promise();

// REGISTRAR UNA DIRECCIÓN
router.post("/", verificarToken, async (req, res) => {
  const {
    calle,
    numero,
    ciudad,
    provincia,
    codigo_postal
  } = req.body;

  if (
    !calle?.trim() ||
    !numero?.trim() ||
    !ciudad?.trim() ||
    !provincia?.trim()
  ) {
    return res.status(400).json({
      mensaje: "Completá todos los campos obligatorios"
    });
  }

  try {
    const [resultado] = await db.query(
      `INSERT INTO direcciones
      (usuario_id, calle, numero, ciudad, provincia, codigo_postal)
      VALUES (?, ?, ?, ?, ?, ?)`,
      [
        req.usuarioId,
        calle.trim(),
        numero.trim(),
        ciudad.trim(),
        provincia.trim(),
        codigo_postal?.trim() || null
      ]
    );

    res.status(201).json({
      mensaje: "Dirección guardada correctamente",
      direccion_id: resultado.insertId
    });

  } catch (error) {
    console.error("Error al guardar dirección:", error);

    res.status(500).json({
      mensaje: "No se pudo guardar la dirección"
    });
  }
});

// OBTENER LAS DIRECCIONES DEL CLIENTE
router.get("/", verificarToken, async (req, res) => {
  try {
    const [direcciones] = await db.query(
      `SELECT *
       FROM direcciones
       WHERE usuario_id = ?
       ORDER BY id DESC`,
      [req.usuarioId]
    );

    res.json(direcciones);

  } catch (error) {
    console.error("Error al obtener direcciones:", error);

    res.status(500).json({
      mensaje: "No se pudieron obtener las direcciones"
    });
  }
});

module.exports = router;
