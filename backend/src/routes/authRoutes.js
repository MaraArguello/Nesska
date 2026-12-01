
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const conexion = require("../config/db");
const verificarToken = require("../middlewares/authMiddleware");

const router = express.Router();

// REGISTRO DE USUARIOS
router.post("/registro", async (req, res) => {
  try {
    const { nombre, apellido, email, password, telefono } = req.body;

    if (!nombre || !apellido || !email || !password) {
      return res.status(400).json({
        mensaje: "Completá todos los campos obligatorios"
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        mensaje: "La contraseña debe tener al menos 8 caracteres"
      });
    }

    const emailNormalizado = email.trim().toLowerCase();

    conexion.query(
      "SELECT id FROM usuarios WHERE email = ?",
      [emailNormalizado],
      async (error, resultados) => {
        if (error) {
          console.error(error);
          return res.status(500).json({
            mensaje: "Error al verificar el correo"
          });
        }

        if (resultados.length > 0) {
          return res.status(409).json({
            mensaje: "Ese correo ya está registrado"
          });
        }

        const passwordEncriptada = await bcrypt.hash(password, 10);

        conexion.query(
          `INSERT INTO usuarios
          (nombre, apellido, email, password, telefono)
          VALUES (?, ?, ?, ?, ?)`,
          [
            nombre.trim(),
            apellido.trim(),
            emailNormalizado,
            passwordEncriptada,
            telefono || null
          ],
          (error, resultado) => {
            if (error) {
              console.error(error);
              return res.status(500).json({
                mensaje: "No se pudo registrar el usuario"
              });
            }

            res.status(201).json({
              mensaje: "Usuario registrado correctamente",
              usuario: {
                id: resultado.insertId,
                nombre: nombre.trim(),
                apellido: apellido.trim(),
                email: emailNormalizado
              }
            });
          }
        );
      }
    );
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensaje: "Error interno del servidor"
    });
  }
});

// INICIO DE SESIÓN
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      mensaje: "Ingresá tu correo y contraseña"
    });
  }

  const emailNormalizado = email.trim().toLowerCase();

  conexion.query(
    "SELECT * FROM usuarios WHERE email = ?",
    [emailNormalizado],
    async (error, resultados) => {
      if (error) {
        console.error(error);
        return res.status(500).json({
          mensaje: "Error al iniciar sesión"
        });
      }

      if (resultados.length === 0) {
        return res.status(401).json({
          mensaje: "Correo o contraseña incorrectos"
        });
      }

      const usuario = resultados[0];

      const passwordValida = await bcrypt.compare(
        password,
        usuario.password
      );

      if (!passwordValida) {
        return res.status(401).json({
          mensaje: "Correo o contraseña incorrectos"
        });
      }

      const token = jwt.sign(
        { id: usuario.id },
        process.env.JWT_SECRET,
        { expiresIn: "2h" }
      );

      res.json({
        mensaje: "Inicio de sesión correcto",
        token,
        usuario: {
          id: usuario.id,
          nombre: usuario.nombre,
          apellido: usuario.apellido,
          email: usuario.email,
          telefono: usuario.telefono,
          rol: usuario.rol
        }
      });
    }
  );
});


// OBTENER PERFIL DEL USUARIO
router.get("/perfil", verificarToken, (req, res) => {
  const sql = `
    SELECT id, nombre, apellido, email, telefono, rol, created_at
    FROM usuarios
    WHERE id = ?
  `;

  conexion.query(sql, [req.usuarioId], (error, resultados) => {
    if (error) {
      console.error(error);
      return res.status(500).json({
        mensaje: "Error al obtener el perfil"
      });
    }

    if (resultados.length === 0) {
      return res.status(404).json({
        mensaje: "No se encontró el usuario"
      });
    }

    res.json({
      mensaje: "Perfil obtenido correctamente",
      usuario: resultados[0]
    });
  });
});


// INICIO DE SESIÓN EXCLUSIVO DEL ADMINISTRADOR
router.post("/login-admin", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      mensaje: "Ingresá tu correo y contraseña"
    });
  }

  const emailNormalizado = email.trim().toLowerCase();

  conexion.query(
    "SELECT * FROM usuarios WHERE email = ? AND rol = 'admin'",
    [emailNormalizado],
    async (error, resultados) => {
      if (error) {
        console.error(error);

        return res.status(500).json({
          mensaje: "Error al iniciar sesión"
        });
      }

      if (resultados.length === 0) {
        return res.status(401).json({
          mensaje: "Correo o contraseña incorrectos"
        });
      }

      const usuario = resultados[0];

      const passwordValida = await bcrypt.compare(
        password,
        usuario.password
      );

      if (!passwordValida) {
        return res.status(401).json({
          mensaje: "Correo o contraseña incorrectos"
        });
      }

      const token = jwt.sign(
        { id: usuario.id },
        process.env.JWT_SECRET,
        { expiresIn: "2h" }
      );

      return res.json({
        mensaje: "Bienvenido al panel de administración",
        token,
        usuario: {
          id: usuario.id,
          nombre: usuario.nombre,
          apellido: usuario.apellido,
          email: usuario.email,
          rol: usuario.rol
        }
      });
    }
  );
});


module.exports = router;
