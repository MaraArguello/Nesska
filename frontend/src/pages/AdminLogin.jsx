
import { useState } from "react";
import "./AdminLogin.css";

function AdminLogin({ alVolver, alIngresar }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  
async function manejarEnvio(e) {
  e.preventDefault();
  setError("");
  setCargando(true);

  try {
    const respuesta = await fetch(
      "http://localhost:3001/api/auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      }
    );

    const datos = await respuesta.json();

    if (!respuesta.ok) {
      throw new Error(datos.mensaje || "No se pudo iniciar sesión");
    }

    if (datos.usuario?.rol !== "admin") {
      throw new Error("No tenés permisos para ingresar al panel");
    }

    alIngresar(datos);

  } catch (error) {
    setError(error.message || "Error al conectar con el servidor");
  } finally {
    setCargando(false);
  }
}


  return (
    <main className="admin-login">
      <section className="admin-login-card">

        <button
          type="button"
          className="admin-volver"
          onClick={alVolver}
        >
          ← Volver a la tienda
        </button>

        <div className="admin-login-logo">
          NESSKA
        </div>

        <span className="admin-login-etiqueta">
          ADMINISTRACIÓN
        </span>

        <h1>Bienvenido</h1>

        <p className="admin-login-descripcion">
          Ingresá tus datos para administrar tu tienda.
        </p>

        <form onSubmit={manejarEnvio}>

          <label htmlFor="admin-email">
            Correo electrónico
          </label>

          <input
            id="admin-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="correo@ejemplo.com"
            required
          />

          <label htmlFor="admin-password">
            Contraseña
          </label>

          <div className="admin-password-contenedor">
            <input
              id="admin-password"
              type={mostrarPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Ingresá tu contraseña"
              required
            />

            <button
              type="button"
              onClick={() => setMostrarPassword(!mostrarPassword)}
              className="admin-mostrar-password"
            >
              {mostrarPassword ? "Ocultar" : "Mostrar"}
            </button>
          </div>

          {error && (
            <p className="admin-login-error">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="admin-login-boton"
            disabled={cargando}
          >
            {cargando ? "Ingresando..." : "Ingresar al panel"}
          </button>

        </form>

        <p className="admin-login-pie">
          NESSKA · Panel de administración
        </p>

      </section>
    </main>
  );
}

export default AdminLogin;
