
import { useEffect, useState } from "react";
import "./PanelDueno.css";

const API = "http://localhost:3001/api/pedidos";
const API_CLIENTES = "http://localhost:3001/api/clientes";
const API_PRODUCTOS = "http://localhost:3001/api/productos";

function PanelDueno({ token, alCerrar }) {
  const [pedidos, setPedidos] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);

  const [cargando, setCargando] = useState(true);
  const [cargandoClientes, setCargandoClientes] = useState(false);
  const [cargandoProductos, setCargandoProductos] = useState(false);

  const [error, setError] = useState("");
  const [errorClientes, setErrorClientes] = useState("");
  const [errorProductos, setErrorProductos] = useState("");

  const [actualizando, setActualizando] = useState(null);
  const [seccion, setSeccion] = useState("pedidos");

  // ESTADOS DE PRODUCTOS
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [productoEditando, setProductoEditando] = useState(null);
  const [guardandoProducto, setGuardandoProducto] = useState(false);

  const [formProducto, setFormProducto] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    imagen: "",
    categoria_id: "",
    subcategoria: ""
  });

  const [productoVariantes, setProductoVariantes] = useState(null);
  const [variantes, setVariantes] = useState([]);
  const [cargandoVariantes, setCargandoVariantes] = useState(false);
  console.log("PRODUCTO SELECCIONADO:", productoVariantes);

  const [formVariante, setFormVariante] = useState({
    talle: "",
    color: "",
    sku: "",
    stock: "0"
  });

  const [stockEditado, setStockEditado] = useState({});
  const [guardandoVariante, setGuardandoVariante] = useState(false);

  // CARGAR PEDIDOS
  const cargarPedidos = async () => {
    setCargando(true);
    setError("");

    try {
      const respuesta = await fetch(`${API}/admin/todos`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.mensaje || "No se pudieron cargar los pedidos");
      }

      setPedidos(datos);
    } catch (error) {
      setError(error.message);
    } finally {
      setCargando(false);
    }
  };

  // CARGAR CLIENTES
  const cargarClientes = async () => {
    setCargandoClientes(true);
    setErrorClientes("");

    try {
      const respuesta = await fetch(`${API_CLIENTES}/admin/todos`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.mensaje || "No se pudieron cargar los clientes");
      }

      setClientes(datos);
    } catch (error) {
      setErrorClientes(error.message);
    } finally {
      setCargandoClientes(false);
    }
  };

  // CARGAR PRODUCTOS Y CATEGORÍAS
  const cargarProductos = async () => {
    setCargandoProductos(true);
    setErrorProductos("");

    try {
      const respuesta = await fetch(`${API_PRODUCTOS}/admin/todos`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.mensaje || "No se pudieron cargar los productos");
      }

      setProductos(datos);
    } catch (error) {
      setErrorProductos(error.message);
    } finally {
      setCargandoProductos(false);
    }
  };

  const cargarCategorias = async () => {
    try {
      const respuesta = await fetch(`${API_PRODUCTOS}/admin/categorias`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.mensaje || "No se pudieron cargar las categorías");
      }

      setCategorias(datos);
    } catch (error) {
      setErrorProductos(error.message);
    }
  };

  useEffect(() => {
    cargarPedidos();
  }, []);

  // AGRUPAR PEDIDOS
  const pedidosAgrupados = Object.values(
    pedidos.reduce((grupos, item) => {
      if (!grupos[item.pedido_id]) {
        grupos[item.pedido_id] = {
          id: item.pedido_id,
          fecha: item.created_at,
          total: item.total,
          estado: item.estado,
          cliente: `${item.nombre} ${item.apellido}`,
          email: item.email,
          direccion: item.calle
            ? `${item.calle} ${item.numero}, ${item.ciudad}, ${item.provincia}`
            : "Sin dirección registrada",
          productos: []
        };
      }

      if (item.producto) {
        grupos[item.pedido_id].productos.push(item);
      }

      return grupos;
    }, {})
  );

  // CAMBIAR ESTADO DEL PEDIDO
  const cambiarEstado = async (pedidoId, nuevoEstado) => {
    setActualizando(pedidoId);
    setError("");

    try {
      const respuesta = await fetch(`${API}/admin/${pedidoId}/estado`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ estado: nuevoEstado })
      });

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.mensaje || "No se pudo actualizar el pedido");
      }

      await cargarPedidos();
    } catch (error) {
      setError(error.message);
    } finally {
      setActualizando(null);
    }
  };

  // ABRIR FORMULARIO PARA CREAR PRODUCTO
  const nuevoProducto = () => {
    setProductoEditando(null);

    setFormProducto({
      nombre: "",
      descripcion: "",
      precio: "",
      imagen: "",
      categoria_id: "",
      subcategoria: ""
    });

    setMostrarFormulario(true);
  };

  // ABRIR FORMULARIO PARA EDITAR PRODUCTO
  const editarProducto = producto => {
    setProductoEditando(producto.id);

    setFormProducto({
      nombre: producto.nombre || "",
      descripcion: producto.descripcion || "",
      precio: producto.precio || "",
      imagen: producto.imagen || "",
      categoria_id: producto.categoria_id || "",
      subcategoria: producto.subcategoria || ""
    });

    setMostrarFormulario(true);
  };

  // GUARDAR PRODUCTO
  const guardarProducto = async e => {
    e.preventDefault();
    setGuardandoProducto(true);
    setErrorProductos("");

    try {
      const editando = productoEditando !== null;

      const respuesta = await fetch(
        editando
          ? `${API_PRODUCTOS}/admin/${productoEditando}`
          : `${API_PRODUCTOS}/admin/crear`,
        {
          method: editando ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            ...formProducto,
            precio: Number(formProducto.precio),
            categoria_id: Number(formProducto.categoria_id)
          })
        }
      );

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.mensaje || "No se pudo guardar el producto");
      }

      setMostrarFormulario(false);
      setProductoEditando(null);

      await cargarProductos();
    } catch (error) {
      setErrorProductos(error.message);
    } finally {
      setGuardandoProducto(false);
    }
  };

  // ACTIVAR O DESACTIVAR PRODUCTO
  const cambiarActivo = async producto => {
    setErrorProductos("");

    try {
      const respuesta = await fetch(
        `${API_PRODUCTOS}/admin/${producto.id}/activo`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            activo: !Boolean(producto.activo)
          })
        }
      );

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.mensaje || "No se pudo cambiar el estado");
      }

      await cargarProductos();
    } catch (error) {
      setErrorProductos(error.message);
    }
  };

  // CARGAR VARIANTES DE UN PRODUCTO
  
const cargarVariantes = async producto => {
  console.log("Abriendo variantes del producto:", producto.id);

  setProductoVariantes(producto);
  setVariantes([]);
  setStockEditado({});
  setCargandoVariantes(true);
  setErrorProductos("");

  try {
    const url = `${API_PRODUCTOS}/admin/${producto.id}/variantes`;

    console.log("Consultando URL:", url);

    const respuesta = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const datos = await respuesta.json();

    console.log("Respuesta de variantes:", datos);

    if (!respuesta.ok) {
      throw new Error(datos.mensaje || "No se pudieron cargar las variantes");
    }

    setVariantes(datos);

    const stocks = {};
    datos.forEach(variante => {
      stocks[variante.id] = variante.stock;
    });

    setStockEditado(stocks);

  } catch (error) {
    console.error("Error al cargar variantes:", error);
    setErrorProductos(error.message);
  } finally {
    setCargandoVariantes(false);
  }
};


  // AGREGAR VARIANTE
  const agregarVariante = async e => {
    e.preventDefault();

    if (!productoVariantes) return;

    setGuardandoVariante(true);
    setErrorProductos("");

    try {
      const respuesta = await fetch(
        `${API_PRODUCTOS}/admin/${productoVariantes.id}/variantes`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            ...formVariante,
            stock: Number(formVariante.stock)
          })
        }
      );

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.mensaje || "No se pudo agregar la variante");
      }

      setFormVariante({
        talle: "",
        color: "",
        sku: "",
        stock: "0"
      });

      await cargarVariantes(productoVariantes);
    } catch (error) {
      setErrorProductos(error.message);
    } finally {
      setGuardandoVariante(false);
    }
  };

  // ACTUALIZAR STOCK
  const actualizarStock = async varianteId => {
    setErrorProductos("");

    try {
      const respuesta = await fetch(
        `${API_PRODUCTOS}/admin/variantes/${varianteId}/stock`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            stock: Number(stockEditado[varianteId])
          })
        }
      );

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.mensaje || "No se pudo actualizar el stock");
      }

      await cargarVariantes(productoVariantes);
    } catch (error) {
      setErrorProductos(error.message);
    }
  };

  const dinero = valor =>
    Number(valor).toLocaleString("es-AR", {
      style: "currency",
      currency: "ARS",
      maximumFractionDigits: 2
    });

  const fecha = valor => {
    if (!valor) return "Sin fecha";
    return new Date(valor).toLocaleDateString("es-AR");
  };

  return (
    <main className="panel-dueno">
      <header className="panel-dueno-header">
        <div>
          <p className="panel-etiqueta">NESSKA · ADMINISTRACIÓN</p>
          <h1>Panel del dueño</h1>
          <p>Gestioná tu tienda desde un solo lugar.</p>
        </div>

        <button onClick={alCerrar} className="panel-cerrar-sesion">
          Cerrar sesión
        </button>
      </header>

      <section className="panel-resumen">
        <div className="panel-resumen-card">
          <span>Total de pedidos</span>
          <strong>{pedidosAgrupados.length}</strong>
        </div>

        <div className="panel-resumen-card">
          <span>Pendientes</span>
          <strong>
            {pedidosAgrupados.filter(p => p.estado === "pendiente").length}
          </strong>
        </div>

        <div className="panel-resumen-card">
          <span>Entregados</span>
          <strong>
            {pedidosAgrupados.filter(p => p.estado === "entregado").length}
          </strong>
        </div>

        <div className="panel-resumen-card">
          <span>Clientes registrados</span>
          <strong>{clientes.length}</strong>
        </div>
      </section>

      {/* NAVEGACIÓN DEL PANEL */}
      <nav className="panel-navegacion">
        <button
          className={seccion === "pedidos" ? "activo" : ""}
          onClick={() => setSeccion("pedidos")}
        >
          Pedidos
        </button>

        <button
          className={seccion === "clientes" ? "activo" : ""}
          onClick={() => {
            setSeccion("clientes");

            if (clientes.length === 0) {
              cargarClientes();
            }
          }}
        >
          Clientes
        </button>

        <button
          className={seccion === "productos" ? "activo" : ""}
          onClick={() => {
            setSeccion("productos");

            if (productos.length === 0) {
              cargarProductos();
            }

            if (categorias.length === 0) {
              cargarCategorias();
            }
          }}
        >
          Productos
        </button>
      </nav>

      {/* SECCIÓN PEDIDOS */}
      {seccion === "pedidos" && (
        <section className="panel-pedidos">
          <div className="panel-pedidos-titulo">
            <div>
              <p className="panel-etiqueta">VENTAS</p>
              <h2>Pedidos recibidos</h2>
            </div>

            <button
              className="panel-actualizar"
              onClick={cargarPedidos}
              disabled={cargando}
            >
              {cargando ? "Cargando..." : "Actualizar"}
            </button>
          </div>

          {error && <p className="panel-error">{error}</p>}

          {cargando ? (
            <p className="panel-mensaje">Cargando pedidos...</p>
          ) : pedidosAgrupados.length === 0 ? (
            <p className="panel-mensaje">
              Todavía no hay pedidos registrados.
            </p>
          ) : (
            <div className="panel-lista-pedidos">
              {pedidosAgrupados.map(pedido => (
                <article className="panel-pedido" key={pedido.id}>
                  <div className="panel-pedido-top">
                    <div>
                      <span className="panel-etiqueta">PEDIDO</span>
                      <h3>#{pedido.id}</h3>
                      <p>{fecha(pedido.fecha)}</p>
                    </div>

                    <strong className="panel-pedido-total">
                      {dinero(pedido.total)}
                    </strong>
                  </div>

                  <div className="panel-datos-cliente">
                    <h4>Datos de la clienta</h4>
                    <p>{pedido.cliente}</p>
                    <p>{pedido.email}</p>
                    <p>{pedido.direccion}</p>
                  </div>

                  <div className="panel-productos">
                    <h4>Productos</h4>

                    {pedido.productos.length === 0 ? (
                      <p>Sin detalles de productos.</p>
                    ) : (
                      pedido.productos.map((producto, indice) => (
                        <div
                          className="panel-producto"
                          key={`${pedido.id}-${indice}`}
                        >
                          <span>{producto.producto}</span>
                          <span>
                            {producto.color} · Talle {producto.talle}
                          </span>
                          <span>Cantidad: {producto.cantidad}</span>
                          <span>
                            {dinero(
                              Number(producto.precio_unitario) *
                              Number(producto.cantidad)
                            )}
                          </span>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="panel-cambiar-estado">
                    <label htmlFor={`estado-${pedido.id}`}>
                      Estado del pedido
                    </label>

                    <select
                      id={`estado-${pedido.id}`}
                      value={pedido.estado}
                      disabled={actualizando === pedido.id}
                      onChange={e =>
                        cambiarEstado(pedido.id, e.target.value)
                      }
                    >
                      <option value="pendiente">Pendiente</option>
                      <option value="pagado">Pagado</option>
                      <option value="preparando">Preparando</option>
                      <option value="enviado">Enviado</option>
                      <option value="entregado">Entregado</option>
                      <option value="cancelado">Cancelado</option>
                    </select>

                    {actualizando === pedido.id && (
                      <span>Actualizando...</span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* SECCIÓN CLIENTES */}
      {seccion === "clientes" && (
        <section className="panel-pedidos">
          <div className="panel-pedidos-titulo">
            <div>
              <p className="panel-etiqueta">COMUNIDAD NESSKA</p>
              <h2>Clientes registrados</h2>
            </div>

            <button
              className="panel-actualizar"
              onClick={cargarClientes}
              disabled={cargandoClientes}
            >
              {cargandoClientes ? "Cargando..." : "Actualizar"}
            </button>
          </div>

          {errorClientes && (
            <p className="panel-error">{errorClientes}</p>
          )}

          {cargandoClientes ? (
            <p className="panel-mensaje">Cargando clientes...</p>
          ) : clientes.length === 0 ? (
            <p className="panel-mensaje">
              Todavía no hay clientes registrados.
            </p>
          ) : (
            <div className="panel-lista-pedidos">
              {clientes.map(cliente => (
                <article className="panel-pedido" key={cliente.id}>
                  <div className="panel-pedido-top">
                    <div>
                      <span className="panel-etiqueta">
                        CLIENTE #{cliente.id}
                      </span>

                      <h3>
                        {cliente.nombre} {cliente.apellido}
                      </h3>

                      <p>Registrada el {fecha(cliente.created_at)}</p>
                    </div>
                  </div>

                  <div className="panel-datos-cliente">
                    <h4>Información de contacto</h4>
                    <p>Email: {cliente.email}</p>
                    <p>Teléfono: {cliente.telefono || "No registrado"}</p>
                  </div>

                  <div className="panel-productos">
                    <h4>Historial de compras</h4>
                    <p>
                      Pedidos realizados: {cliente.cantidad_pedidos}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* SECCIÓN PRODUCTOS */}
      {seccion === "productos" && (
        <section className="panel-productos-admin">
          <div className="panel-productos-admin-header">
            <div>
              <p className="panel-etiqueta">CATÁLOGO NESSKA</p>
              <h2>Administrar productos</h2>
            </div>

            <button
              className="panel-boton-principal"
              onClick={nuevoProducto}
            >
              + Agregar producto
            </button>
          </div>

          {errorProductos && (
            <p className="panel-error">{errorProductos}</p>
          )}

          <button
            className="panel-actualizar"
            onClick={cargarProductos}
            disabled={cargandoProductos}
          >
            {cargandoProductos ? "Cargando..." : "Actualizar productos"}
          </button>

          {/* FORMULARIO DE PRODUCTO */}
          {mostrarFormulario && (
            <form
              className="panel-formulario-producto"
              onSubmit={guardarProducto}
            >
              <h3>
                {productoEditando ? "Editar producto" : "Nuevo producto"}
              </h3>

              <div className="panel-formulario-grid">
                <div className="panel-campo">
                  <label>Nombre del producto</label>
                  <input
                    type="text"
                    value={formProducto.nombre}
                    onChange={e =>
                      setFormProducto({
                        ...formProducto,
                        nombre: e.target.value
                      })
                    }
                    required
                  />
                </div>

                <div className="panel-campo">
                  <label>Precio</label>
                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={formProducto.precio}
                    onChange={e =>
                      setFormProducto({
                        ...formProducto,
                        precio: e.target.value
                      })
                    }
                    required
                  />
                </div>

                <div className="panel-campo">
                  <label>Categoría</label>
                  <select
                    value={formProducto.categoria_id}
                    onChange={e =>
                      setFormProducto({
                        ...formProducto,
                        categoria_id: e.target.value
                      })
                    }
                    required
                  >
                    <option value="">Seleccionar categoría</option>

                    {categorias.map(categoria => (
                      <option key={categoria.id} value={categoria.id}>
                        {categoria.nombre}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="panel-campo">
                  <label>Subcategoría</label>
                  <input
                    type="text"
                    value={formProducto.subcategoria}
                    onChange={e =>
                      setFormProducto({
                        ...formProducto,
                        subcategoria: e.target.value
                      })
                    }
                    placeholder="Ej: Conjuntos, less..."
                  />
                </div>

                <div className="panel-campo">
                  <label>Imagen (URL)</label>
                  <input
                    type="text"
                    value={formProducto.imagen}
                    onChange={e =>
                      setFormProducto({
                        ...formProducto,
                        imagen: e.target.value
                      })
                    }
                    placeholder="https://..."
                  />
                </div>

                <div className="panel-campo">
                  <label>Descripción</label>
                  <textarea
                    value={formProducto.descripcion}
                    onChange={e =>
                      setFormProducto({
                        ...formProducto,
                        descripcion: e.target.value
                      })
                    }
                  />
                </div>
              </div>

              <div className="panel-formulario-acciones">
                <button
                  type="submit"
                  className="panel-boton-principal"
                  disabled={guardandoProducto}
                >
                  {guardandoProducto ? "Guardando..." : "Guardar producto"}
                </button>

                <button
                  type="button"
                  className="panel-boton-secundario"
                  onClick={() => setMostrarFormulario(false)}
                >
                  Cancelar
                </button>
              </div>
            </form>
          )}

          {/* LISTADO DE PRODUCTOS */}
          {cargandoProductos ? (
            <p className="panel-mensaje">Cargando productos...</p>
          ) : productos.length === 0 ? (
            <p className="panel-mensaje">
              Todavía no hay productos registrados.
            </p>
          ) : (
            <div className="panel-lista-productos">
              {productos.map(producto => (
                <article
                  className={`panel-producto-card ${
                    !producto.activo ? "panel-producto-inactivo" : ""
                  }`}
                  key={producto.id}
                >
                  <span className="panel-etiqueta">
                    PRODUCTO #{producto.id}
                  </span>

                  <h3>{producto.nombre}</h3>

                  <p>
                    Categoría: {producto.categoria || "Sin categoría"}
                  </p>

                  {producto.subcategoria && (
                    <p>Subcategoría: {producto.subcategoria}</p>
                  )}

                  <p>{producto.descripcion || "Sin descripción"}</p>

                  <strong className="panel-pedido-total">
                    {dinero(producto.precio)}
                  </strong>

                  <p>
                    Estado: {producto.activo ? "Activo" : "Inactivo"}
                  </p>

                  <div className="panel-producto-acciones">
                    <button onClick={() => editarProducto(producto)}>
                      Editar
                    </button>

                    <button onClick={() => cambiarActivo(producto)}>
                      {producto.activo ? "Desactivar" : "Activar"}
                    </button>

                    <button
  type="button"
  onClick={() => {
    console.log("CLICK EN TALLE Y STOCK");
    console.log("Producto:", producto);
    cargarVariantes(producto);
  }}
>
  Talles y stock
</button>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* GESTIÓN DE VARIANTES */}
          {productoVariantes && (
            <div className="panel-formulario-producto">
              <div className="panel-productos-admin-header">
                <div>
                  <p className="panel-etiqueta">INVENTARIO</p>
                  <h3>{productoVariantes.nombre}</h3>
                </div>

                <button
                  className="panel-boton-secundario"
                  onClick={() => {
                    setProductoVariantes(null);
                    setVariantes([]);
                  }}
                >
                  Cerrar
                </button>
              </div>

              <h4>Variantes disponibles</h4>

              {cargandoVariantes ? (
                <p className="panel-mensaje">Cargando variantes...</p>
              ) : variantes.length === 0 ? (
                <p className="panel-mensaje">
                  Este producto todavía no tiene variantes.
                </p>
              ) : (
                <div className="panel-variantes">
                  {variantes.map(variante => (
                    <div className="panel-variante-item" key={variante.id}>
                      <div>
                        <strong>
                          {variante.color} · Talle {variante.talle}
                        </strong>

                        <p>SKU: {variante.sku || "Sin SKU"}</p>
                      </div>

                      <div>
                        <label htmlFor={`stock-${variante.id}`}>
                          Stock:
                        </label>

                        <input
                          id={`stock-${variante.id}`}
                          type="number"
                          min="0"
                          value={stockEditado[variante.id] ?? variante.stock}
                          onChange={e =>
                            setStockEditado({
                              ...stockEditado,
                              [variante.id]: e.target.value
                            })
                          }
                          style={{
                            width: "75px",
                            padding: "8px",
                            marginLeft: "8px"
                          }}
                        />

                        <button
                          className="panel-boton-secundario"
                          onClick={() => actualizarStock(variante.id)}
                        >
                          Guardar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <h4>Agregar variante</h4>

              <form
                onSubmit={agregarVariante}
                className="panel-formulario-grid"
              >
                <div className="panel-campo">
                  <label>Talle</label>
                  <input
                    type="text"
                    value={formVariante.talle}
                    onChange={e =>
                      setFormVariante({
                        ...formVariante,
                        talle: e.target.value
                      })
                    }
                    placeholder="Ej: 85, 90, M, L..."
                    required
                  />
                </div>

                <div className="panel-campo">
                  <label>Color</label>
                  <select
                    value={formVariante.color}
                    onChange={e =>
                      setFormVariante({
                        ...formVariante,
                        color: e.target.value
                      })
                    }
                    required
                  >
                    <option value="">Seleccionar color</option>
                    <option value="Negro">Negro</option>
                    <option value="Blanco">Blanco</option>
                    <option value="Gris">Gris</option>
                    <option value="Rojo">Rojo</option>
                    <option value="Bordó">Bordó</option>
                    <option value="Beige">Beige</option>
                  </select>
                </div>

                <div className="panel-campo">
                  <label>SKU (opcional)</label>
                  <input
                    type="text"
                    value={formVariante.sku}
                    onChange={e =>
                      setFormVariante({
                        ...formVariante,
                        sku: e.target.value
                      })
                    }
                  />
                </div>

                <div className="panel-campo">
                  <label>Stock inicial</label>
                  <input
                    type="number"
                    min="0"
                    value={formVariante.stock}
                    onChange={e =>
                      setFormVariante({
                        ...formVariante,
                        stock: e.target.value
                      })
                    }
                    required
                  />
                </div>

                <div className="panel-formulario-acciones">
                  <button
                    type="submit"
                    className="panel-boton-principal"
                    disabled={guardandoVariante}
                  >
                    {guardandoVariante ? "Guardando..." : "Agregar variante"}
                  </button>
                </div>
              </form>
            </div>
          )}
        </section>
      )}
    </main>
  );
}

export default PanelDueno;
