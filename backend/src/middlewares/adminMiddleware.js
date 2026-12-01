
const conexion = require("../config/db");

const verificarAdmin = (req, res, next) => {
  conexion.query(
    "SELECT rol FROM usuarios WHERE id = ?",
    [req.usuarioId],
    (error, resultados) => {
      if (error) {
        console.error("Error al verificar administrador:", error);

        return res.status(500).json({
          mensaje: "Error al verificar los permisos"
        });
      }

      if (
        resultados.length === 0 ||
        resultados[0].rol !== "admin"
      ) {
        return res.status(403).json({
          mensaje: "No tenés permisos para acceder a esta sección"
        });
      }

      next();
    }
  );
};



module.exports = verificarAdmin;
