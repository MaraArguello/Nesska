
const jwt = require("jsonwebtoken");


const verificarToken = (req, res, next) => {
  const authorization = req.headers.authorization;

  if (!authorization || !authorization.startsWith("Bearer ")) {
    return res.status(401).json({
      mensaje: "Tenés que iniciar sesión para acceder"
    });
  }

  const token = authorization.split(" ")[1];

  try {
    const datos = jwt.verify(token, process.env.JWT_SECRET);

    req.usuarioId = datos.id;

    next();
  } catch (error) {
    return res.status(401).json({
      mensaje: "Tu sesión no es válida o ha vencido"
    });
  }
};

module.exports = verificarToken;
