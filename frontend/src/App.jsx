import { useState, useEffect } from 'react'
import './App.css'
import logoNesska from './assets/logoNesska.png'
import mariposa from './assets/mariposa.png'
import AdminLogin from './pages/AdminLogin'
import PanelDueno from './PanelDueno'
import guiaTalles from './assets/guia-talles.png'

// FOTOGRAFÍAS DE BIKINIS
import bikiniTexturada1 from './assets/productos/bikinis/texturada/texturizada1.jpg'
import bikiniTexturada2 from './assets/productos/bikinis/texturada/texturizada2.jpg'
import bikiniTexturada3 from './assets/productos/bikinis/texturada/texturizada3.jpg'
import bikiniTexturada4 from './assets/productos/bikinis/texturada/texturizada4.jpg'
import bikiniTexturada5 from './assets/productos/bikinis/texturada/texturizada5.jpg'
import bikiniTexturada6 from './assets/productos/bikinis/texturada/texturizada6.jpg'

import bikiniLisa1 from './assets/productos/bikinis/lisa/lisa1.jpg'
import bikiniLisa2 from './assets/productos/bikinis/lisa/lisa2.jpg'
import bikiniLisa3 from './assets/productos/bikinis/lisa/lisa3.jpg'
import bikiniLisa4 from './assets/productos/bikinis/lisa/lisa4.jpg'
import bikiniLisa5 from './assets/productos/bikinis/lisa/lisa5.jpg'

import bikiniBicolor1 from './assets/productos/bikinis/bicolor/bicolor1.jpg'
import bikiniBicolor2 from './assets/productos/bikinis/bicolor/bicolor2.jpg'

import bikiniEstampada1 from './assets/productos/bikinis/estampada/estampada1.jpg'
import bikiniEstampada2 from './assets/productos/bikinis/estampada/estampada2.jpg'

// FOTOGRAFÍAS DE BOMBACHAS
import bombachaAlgodon1 from './assets/productos/bombachas/algodon/algodon1.webp'
import bombachaAlgodon2 from './assets/productos/bombachas/algodon/algodon2.webp'
import bombachaAlgodon3 from './assets/productos/bombachas/algodon/algodon3.PNG'
import bombachaAlgodon4 from './assets/productos/bombachas/algodon/algodon4.jpg'
import bombachaAlgodon5 from './assets/productos/bombachas/algodon/algodon5.jpg'
import bombachaAlgodon6 from './assets/productos/bombachas/algodon/algodon6.jpg'
import bombachaAlgodon7 from './assets/productos/bombachas/algodon/algodon7.jpg'
import bombachaAlgodon8 from './assets/productos/bombachas/algodon/algodon8.jpg'
import bombachaAlgodon9 from './assets/productos/bombachas/algodon/algodon9.jpg'

import bombachaEncaje1 from './assets/productos/bombachas/encaje/encaje1.webp'
import bombachaEncaje2 from './assets/productos/bombachas/encaje/encaje2.jpg'
import bombachaEncaje3 from './assets/productos/bombachas/encaje/encaje3.jpg'
import bombachaEncaje4 from './assets/productos/bombachas/encaje/encaje4.jpg'
import bombachaEncaje5 from './assets/productos/bombachas/encaje/encaje5.jpg'

import bombachaLycra1 from './assets/productos/bombachas/lycra/lycla1.jpg'
import bombachaLycra2 from './assets/productos/bombachas/lycra/lycra2.jpg'
import bombachaLycra3 from './assets/productos/bombachas/lycra/lycra3.jpg'
import bombachaLycra4 from './assets/productos/bombachas/lycra/lycra4.jpg'

import bombachaMorley1 from './assets/productos/bombachas/morley/morley1.webp'
import bombachaMorley2 from './assets/productos/bombachas/morley/morley2.webp'
import bombachaMorley3 from './assets/productos/bombachas/morley/morley3.webp'

// FOTOGRAFÍAS DE CONJUNTOS
import conjuntoEncaje1 from './assets/productos/conjuntos/encaje/encaje1.jpg'
import conjuntoEncaje2 from './assets/productos/conjuntos/encaje/encaje2.jpg'
import conjuntoEncaje3 from './assets/productos/conjuntos/encaje/encaje3.jpg'
import conjuntoEncaje4 from './assets/productos/conjuntos/encaje/encaje4.jpg'
import conjuntoEncaje5 from './assets/productos/conjuntos/encaje/encaje5.jpg'
import conjuntoEncaje6 from './assets/productos/conjuntos/encaje/encaje6.jpg'
import conjuntoEncaje7 from './assets/productos/conjuntos/encaje/encaje7.jpg'
import conjuntoEncaje8 from './assets/productos/conjuntos/encaje/encaje8.jpg'
import conjuntoEncaje9 from './assets/productos/conjuntos/encaje/encaje9.jpg'
import conjuntoEncaje10 from './assets/productos/conjuntos/encaje/encaje10.jpg'
import conjuntoEncaje11 from './assets/productos/conjuntos/encaje/encaje11.jpg'

import conjuntoAlgodon1 from './assets/productos/conjuntos/algodon/algodon1.jpg'
import conjuntoAlgodon2 from './assets/productos/conjuntos/algodon/algodon2.jpg'
import conjuntoAlgodon3 from './assets/productos/conjuntos/algodon/algodon3.jpg'
import conjuntoAlgodon4 from './assets/productos/conjuntos/algodon/algodon4.jpg'

import conjuntoLycra1 from './assets/productos/conjuntos/lycra/lycra1.jpg'
import conjuntoLycra2 from './assets/productos/conjuntos/lycra/lycra2.jpg'
import conjuntoLycra3 from './assets/productos/conjuntos/lycra/lycra3.jpg'

import conjuntoMorley1 from './assets/productos/conjuntos/morley/morley1.jpg'
import conjuntoMorley2 from './assets/productos/conjuntos/morley/morley2.jpg'

// FOTOGRAFÍAS DE BÓXERS
import boxerCalvinKlein from './assets/productos/boxer/Calvin Klein.jpg'
import boxerLacoste from './assets/productos/boxer/Lacoste.jpg'
import boxerTommy from './assets/productos/boxer/Tommy.jpg'

// FOTOGRAFÍAS DE MEDIAS
import medias1 from './assets/productos/medias/Medias1.jpg'
import medias2 from './assets/productos/medias/Medias2.jpg'
import soquetes1 from './assets/productos/medias/Soquetes1.jpg'
import soquetes2 from './assets/productos/medias/Soquetes2.jpg'

const categorias = [
  { nombre: 'Conjuntos', numero: '01', detalle: 'Elegancia en cada detalle' },
  { nombre: 'Bombachas', numero: '02', detalle: 'Comodidad para todos los días' },
  { nombre: 'Medias', numero: '03', detalle: 'Pequeños detalles' },
  { nombre: 'Bóxers', numero: '04', detalle: 'Comodidad masculina' },
  { nombre: 'Corpiños', numero: '05', detalle: 'Encontrá tu estilo' },
  { nombre: 'Bikinis', numero: '06', detalle: 'Tu estilo para cada momento' }
]

// IMÁGENES DE BIKINIS
const imagenesBikinis = {
  'Bikini Lisa 1': bikiniLisa1,
  'Bikini Lisa 2': bikiniLisa2,
  'Bikini Lisa 3': bikiniLisa3,
  'Bikini Lisa 4': bikiniLisa4,
  'Bikini Lisa 5': bikiniLisa5,
  'Bikini Texturada 1': bikiniTexturada1,
  'Bikini Texturada 2': bikiniTexturada2,
  'Bikini Texturada 3': bikiniTexturada3,
  'Bikini Texturada 4': bikiniTexturada4,
  'Bikini Texturada 5': bikiniTexturada5,
  'Bikini Texturada 6': bikiniTexturada6,
  'Bikini Bicolor 1': bikiniBicolor1,
  'Bikini Bicolor 2': bikiniBicolor2,
  'Bikini Estampada 1': bikiniEstampada1,
  'Bikini Estampada 2': bikiniEstampada2
}

// SUBCATEGORÍAS DE BIKINIS
const subcategoriasBikinis = [
  { nombre: 'Lisa', imagen: bikiniLisa1, detalle: 'Modelos lisos' },
  { nombre: 'Texturada', imagen: bikiniTexturada1, detalle: 'Diseños texturados' },
  { nombre: 'Bicolor', imagen: bikiniBicolor1, detalle: 'Combinación de colores' },
  { nombre: 'Estampada', imagen: bikiniEstampada1, detalle: 'Diseños estampados' }
]

// SUBCATEGORÍAS DE BOMBACHAS
const subcategoriasBombachas = [
  { nombre: 'Algodón', imagen: bombachaAlgodon1, detalle: 'Comodidad para todos los días' },
  { nombre: 'Encaje', imagen: bombachaEncaje1, detalle: 'Diseños delicados y femeninos' },
  { nombre: 'Lycra', imagen: bombachaLycra1, detalle: 'Suavidad y elasticidad' },
  { nombre: 'Morley', imagen: bombachaMorley1, detalle: 'Texturas suaves y cómodas' }
]


// SUBCATEGORÍAS DE CONJUNTOS
const subcategoriasConjuntos = [
  {
    nombre: 'Encaje',
    imagen: conjuntoEncaje1,
    detalle: 'Diseños delicados y femeninos'
  },
  {
    nombre: 'Algodón',
    imagen: conjuntoAlgodon1,
    detalle: 'Comodidad para todos los días'
  },
  {
    nombre: 'Lycra',
    imagen: conjuntoLycra1,
    detalle: 'Suavidad y elasticidad'
  },
  {
    nombre: 'Morley',
    imagen: conjuntoMorley1,
    detalle: 'Texturas suaves y cómodas'
  }
]


// IMÁGENES INDIVIDUALES DE BOMBACHAS
const imagenesBombachas = {
  'Algodón': [
    bombachaAlgodon1, bombachaAlgodon2, bombachaAlgodon3,
    bombachaAlgodon4, bombachaAlgodon5, bombachaAlgodon6,
    bombachaAlgodon7, bombachaAlgodon8, bombachaAlgodon9
  ],
  'Encaje': [
    bombachaEncaje1, bombachaEncaje2, bombachaEncaje3,
    bombachaEncaje4, bombachaEncaje5
  ],
  'Lycra': [
    bombachaLycra1, bombachaLycra2, bombachaLycra3, bombachaLycra4
  ],
  'Morley': [
    bombachaMorley1, bombachaMorley2, bombachaMorley3
  ]
}

// OBTENER LA FOTOGRAFÍA DE CADA PRODUCTO


const normalizarTexto = texto =>
  String(texto || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()

// IMÁGENES DE CONJUNTOS
const imagenesConjuntos = {
  encaje: [
    conjuntoEncaje1, conjuntoEncaje2, conjuntoEncaje3,
    conjuntoEncaje4, conjuntoEncaje5, conjuntoEncaje6,
    conjuntoEncaje7, conjuntoEncaje8, conjuntoEncaje9,
    conjuntoEncaje10, conjuntoEncaje11
  ],
  algodon: [
    conjuntoAlgodon1, conjuntoAlgodon2,
    conjuntoAlgodon3, conjuntoAlgodon4
  ],
  lycra: [
    conjuntoLycra1, conjuntoLycra2, conjuntoLycra3
  ],
  morley: [
    conjuntoMorley1, conjuntoMorley2
  ]
}

// IMÁGENES DE BÓXERS
const imagenesBoxers = {
  'calvin klein': boxerCalvinKlein,
  'lacoste': boxerLacoste,
  'tommy': boxerTommy
}

// IMÁGENES DE MEDIAS Y SOQUETES
const imagenesMedias = {
  medias: [medias1, medias2],
  soquetes: [soquetes1, soquetes2]
}

const obtenerImagenProducto = producto => {
  const categoria = normalizarTexto(producto.categoria)
  const nombre = normalizarTexto(producto.nombre)
  const subcategoria = normalizarTexto(producto.subcategoria)

  // BIKINIS
  if (categoria.includes('bikini')) {
    return imagenesBikinis[producto.nombre] || mariposa
  }

  // BOMBACHAS
  if (categoria.includes('bombacha')) {
    const tipo = Object.keys(imagenesBombachas).find(
      clave => normalizarTexto(clave) === subcategoria
    )

    const numero = Number(nombre.match(/(\d+)$/)?.[1] || 1)

    return imagenesBombachas[tipo]?.[numero - 1] || mariposa
  }

  // CONJUNTOS
  if (categoria.includes('conjunto')) {
    const numero = Number(nombre.match(/(\d+)$/)?.[1] || 1)

    return imagenesConjuntos[subcategoria]?.[numero - 1] || mariposa
  }

  // BÓXERS
  if (categoria.includes('boxer')) {
    const marca = Object.keys(imagenesBoxers).find(
      marca => nombre.includes(marca)
    )

    return imagenesBoxers[marca] || mariposa
  }

  // MEDIAS Y SOQUETES
  if (categoria.includes('media')) {
    const numero = Number(nombre.match(/(\d+)$/)?.[1] || 1)

    if (nombre.includes('soquete') || subcategoria.includes('soquete')) {
      return imagenesMedias.soquetes[numero - 1] || mariposa
    }

    return imagenesMedias.medias[numero - 1] || mariposa
  }

  return mariposa
}


function App() {
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(null)
  const [subcategoriaSeleccionada, setSubcategoriaSeleccionada] = useState(null)
  const [subcategoriaBombachas, setSubcategoriaBombachas] = useState('')
  const [subcategoriaConjuntos, setSubcategoriaConjuntos] = useState('')
  const [productos, setProductos] = useState([])
  const [productoSeleccionado, setProductoSeleccionado] = useState(null)
  const [variantes, setVariantes] = useState([])
  const [talleSeleccionado, setTalleSeleccionado] = useState('')
  const [colorSeleccionado, setColorSeleccionado] = useState('')
  const [cargando, setCargando] = useState(true)
  const [cargandoVariantes, setCargandoVariantes] = useState(false)
  const [error, setError] = useState('')
  const [cantidadSeleccionada, setCantidadSeleccionada] = useState(1)
  const [vistaAdmin, setVistaAdmin] = useState('tienda')

const [adminToken, setAdminToken] = useState(
  () => localStorage.getItem('nesskaAdminToken') || ''
)
  const [carrito, setCarrito] = useState([])
  const [carritoAbierto, setCarritoAbierto] = useState(false)
  const [menuCategoriasAbierto, setMenuCategoriasAbierto] = useState(false)

  // FAVORITOS
const [favoritos, setFavoritos] = useState(() => {
  try {
    return JSON.parse(localStorage.getItem('nesskaFavoritos') || '[]')
  } catch {
    return []
  }
})

  // MIS PEDIDOS
  const [pedidos, setPedidos] = useState([])
  const [cargandoPedidos, setCargandoPedidos] = useState(false)
  const [errorPedidos, setErrorPedidos] = useState('')

  // CUENTA DEL CLIENTE
  const [modoAuth, setModoAuth] = useState('login')
  const [authAbierto, setAuthAbierto] = useState(false)
  const [usuario, setUsuario] = useState(
    () => JSON.parse(localStorage.getItem('nesskaUsuario') || 'null')
  )
  const [datosAuth, setDatosAuth] = useState({
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    password: ''
  })
  const [mensajeAuth, setMensajeAuth] = useState('')
  const [cargandoAuth, setCargandoAuth] = useState(false)
  const [procesandoCompra, setProcesandoCompra] = useState(false)
  const [mensajeCompra, setMensajeCompra] = useState('')

  // DIRECCIONES
  const [direcciones, setDirecciones] = useState([])
  const [direccionSeleccionada, setDireccionSeleccionada] = useState('')
  const [cargandoDirecciones, setCargandoDirecciones] = useState(false)
  const [mensajeDireccion, setMensajeDireccion] = useState('')
  const [guardandoDireccion, setGuardandoDireccion] = useState(false)

  const [datosDireccion, setDatosDireccion] = useState({
    calle: '',
    numero: '',
    ciudad: '',
    provincia: '',
    codigo_postal: ''
  })

  const ingresarAdmin = datos => {
  localStorage.setItem('nesskaAdminToken', datos.token)
  setAdminToken(datos.token)
  setVistaAdmin('panel')
}

const cerrarAdmin = () => {
  localStorage.removeItem('nesskaAdminToken')
  setAdminToken('')
  setVistaAdmin('tienda')
}


  // VERIFICAR SESIÓN DEL USUARIO
  useEffect(() => {
    const token = localStorage.getItem('nesskaToken')

    if (!token) {
      setUsuario(null)
      localStorage.removeItem('nesskaUsuario')
      return
    }

    fetch('http://localhost:3001/api/auth/perfil', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(respuesta => {
        if (!respuesta.ok) throw new Error('Sesión inválida')
        return respuesta.json()
      })
      .then(datos => {
        setUsuario(datos.usuario)
        localStorage.setItem('nesskaUsuario', JSON.stringify(datos.usuario))
      })
      .catch(() => {
        localStorage.removeItem('nesskaToken')
        localStorage.removeItem('nesskaUsuario')
        setUsuario(null)
      })
  }, [])

  // OBTENER LOS PEDIDOS DEL CLIENTE
  useEffect(() => {
    if (!authAbierto || !usuario) return

    const token = localStorage.getItem('nesskaToken')
    if (!token) return

    setCargandoPedidos(true)
    setErrorPedidos('')

    fetch('http://localhost:3001/api/pedidos', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(respuesta => {
        if (!respuesta.ok) throw new Error('No se pudieron cargar tus pedidos')
        return respuesta.json()
      })
      .then(datos => setPedidos(datos))
      .catch(error => setErrorPedidos(error.message))
      .finally(() => setCargandoPedidos(false))
  }, [authAbierto, usuario])

  // OBTENER LAS DIRECCIONES DEL CLIENTE
  useEffect(() => {
    if (!authAbierto || !usuario) return

    const token = localStorage.getItem('nesskaToken')
    if (!token) return

    setCargandoDirecciones(true)

    fetch('http://localhost:3001/api/direcciones', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(respuesta => {
        if (!respuesta.ok) throw new Error('No se pudieron cargar las direcciones')
        return respuesta.json()
      })
      .then(datos => setDirecciones(datos))
      .catch(error => setMensajeDireccion(error.message))
      .finally(() => setCargandoDirecciones(false))
  }, [authAbierto, usuario])

  // CARGAR DIRECCIONES AL ABRIR EL CARRITO
  useEffect(() => {
    if (!carritoAbierto || !usuario) return

    const token = localStorage.getItem('nesskaToken')
    if (!token) return

    fetch('http://localhost:3001/api/direcciones', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(respuesta => {
        if (!respuesta.ok) throw new Error('No se pudieron cargar las direcciones')
        return respuesta.json()
      })
      .then(datos => {
        setDirecciones(datos)
        setDireccionSeleccionada(datos.length > 0 ? String(datos[0].id) : '')
      })
      .catch(error => setMensajeCompra(error.message))
  }, [carritoAbierto, usuario])

  // OBTENER PRODUCTOS DESDE MYSQL
  useEffect(() => {
    fetch('http://localhost:3001/api/productos')
      .then(respuesta => {
        if (!respuesta.ok) throw new Error('No se pudieron cargar los productos')
        return respuesta.json()
      })
      .then(datos => {
        setProductos(datos)
        setCargando(false)
      })
      .catch(() => {
        setError('No pudimos conectar con el servidor.')
        setCargando(false)
      })
  }, [])

  // GUARDAR FAVORITOS
useEffect(() => {
  localStorage.setItem('nesskaFavoritos', JSON.stringify(favoritos))
}, [favoritos])

  // OBTENER VARIANTES DEL PRODUCTO SELECCIONADO
  useEffect(() => {
    if (!productoSeleccionado) {
      setVariantes([])
      return
    }

    setVariantes([])
    setTalleSeleccionado('')
    setColorSeleccionado('')
    setCargandoVariantes(true)

    fetch(`http://localhost:3001/api/productos/${productoSeleccionado.id}/variantes`)
      .then(respuesta => {
        if (!respuesta.ok) throw new Error('Error al cargar variantes')
        return respuesta.json()
      })
      .then(datos => setVariantes(datos))
      .catch(() => setVariantes([]))
      .finally(() => setCargandoVariantes(false))
  }, [productoSeleccionado])

  // CERRAR VENTANAS CON ESCAPE
  useEffect(() => {
    const cerrarConEscape = evento => {
      if (evento.key === 'Escape') {
        setProductoSeleccionado(null)
        setCarritoAbierto(false)
        setAuthAbierto(false)
      }
    }

    window.addEventListener('keydown', cerrarConEscape)
    return () => window.removeEventListener('keydown', cerrarConEscape)
  }, [])

  // FILTRAR PRODUCTOS
  
// FILTRAR PRODUCTOS
const productosFiltrados = productos.filter(producto => {
  if (producto.categoria !== categoriaSeleccionada) return false

  if (categoriaSeleccionada === 'Bikinis') {
    return producto.subcategoria === subcategoriaSeleccionada
  }

  if (categoriaSeleccionada === 'Bombachas') {
    return producto.subcategoria === subcategoriaBombachas
  }

  if (categoriaSeleccionada === 'Conjuntos') {
    return (
      producto.subcategoria === subcategoriaConjuntos &&
      /\d+$/.test(producto.nombre)
    )
  }

  return true
})


  const coloresDisponibles = [...new Set(variantes.map(v => v.color))]

  const tallesDisponibles = [
    ...new Set(
      variantes
        .filter(v => !colorSeleccionado || v.color === colorSeleccionado)
        .map(v => v.talle)
    )
  ]

  const varianteSeleccionada = variantes.find(
    variante =>
      variante.color === colorSeleccionado &&
      variante.talle === talleSeleccionado
  )

  const cantidadTotal = carrito.reduce(
    (total, item) => total + item.cantidad,
    0
  )

  const subtotal = carrito.reduce(
    (total, item) => total + Number(item.producto.precio) * item.cantidad,
    0
  )

  // AGREGAR AL CARRITO
  const agregarAlCarrito = () => {
    if (!varianteSeleccionada) return

    const existente = carrito.find(
      item => item.variante.id === varianteSeleccionada.id
    )

    const cantidadActual = existente ? existente.cantidad : 0

    if (cantidadActual + cantidadSeleccionada > varianteSeleccionada.stock) {
      alert('No hay suficiente stock disponible.')
      return
    }

    if (existente) {
      setCarrito(carrito.map(item =>
        item.variante.id === varianteSeleccionada.id
          ? { ...item, cantidad: item.cantidad + cantidadSeleccionada }
          : item
      ))
    } else {
      setCarrito([
        ...carrito,
        {
          producto: productoSeleccionado,
          variante: varianteSeleccionada,
          cantidad: cantidadSeleccionada
        }
      ])
    }

    setProductoSeleccionado(null)
    setCantidadSeleccionada(1)
    setCarritoAbierto(true)
  }

  // AGREGAR O QUITAR FAVORITOS
const alternarFavorito = producto => {
  setFavoritos(actuales => {
    const yaExiste = actuales.some(
      favorito => favorito.id === producto.id
    )

    if (yaExiste) {
      return actuales.filter(
        favorito => favorito.id !== producto.id
      )
    }

    return [...actuales, producto]
  })
}

  // CAMBIAR CANTIDAD DEL CARRITO
  const cambiarCantidad = (id, cambio) => {
    setCarrito(carrito.map(item => {
      if (item.variante.id !== id) return item

      const nuevaCantidad = item.cantidad + cambio

      if (nuevaCantidad < 1 || nuevaCantidad > item.variante.stock) {
        return item
      }

      return { ...item, cantidad: nuevaCantidad }
    }))
  }

  // ELIMINAR DEL CARRITO
  const eliminarDelCarrito = id => {
    setCarrito(carrito.filter(item => item.variante.id !== id))
  }

  // INICIAR SESIÓN O REGISTRARSE
  const enviarAuth = async evento => {
    evento.preventDefault()
    setMensajeAuth('')
    setCargandoAuth(true)

    try {
      const respuesta = await fetch(
        `http://localhost:3001/api/auth/${modoAuth === 'registro' ? 'registro' : 'login'}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(datosAuth)
        }
      )

      const resultado = await respuesta.json()

      if (!respuesta.ok) {
        throw new Error(resultado.mensaje || 'Ocurrió un error')
      }

      if (modoAuth === 'registro') {
        setMensajeAuth('¡Cuenta creada! Ahora podés iniciar sesión.')
        setModoAuth('login')
        setDatosAuth({
          nombre: '',
          apellido: '',
          email: datosAuth.email,
          telefono: '',
          password: ''
        })
      } else {
        localStorage.setItem('nesskaToken', resultado.token)
        localStorage.setItem('nesskaUsuario', JSON.stringify(resultado.usuario))
        setUsuario(resultado.usuario)
        setAuthAbierto(false)
        setDatosAuth({
          nombre: '',
          apellido: '',
          email: '',
          telefono: '',
          password: ''
        })
        setMensajeAuth('')
      }
    } catch (error) {
      setMensajeAuth(error.message)
    } finally {
      setCargandoAuth(false)
    }
  }

  // CERRAR SESIÓN
  const cerrarSesion = () => {
    localStorage.removeItem('nesskaToken')
    localStorage.removeItem('nesskaUsuario')
    setUsuario(null)
  }

  // GUARDAR UNA DIRECCIÓN
  const guardarDireccion = async evento => {
    evento.preventDefault()
    setMensajeDireccion('')
    setGuardandoDireccion(true)

    try {
      const token = localStorage.getItem('nesskaToken')

      const respuesta = await fetch('http://localhost:3001/api/direcciones', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(datosDireccion)
      })

      const resultado = await respuesta.json()

      if (!respuesta.ok) {
        throw new Error(resultado.mensaje || 'No se pudo guardar la dirección')
      }

      setMensajeDireccion('¡Dirección guardada correctamente!')

      setDatosDireccion({
        calle: '',
        numero: '',
        ciudad: '',
        provincia: '',
        codigo_postal: ''
      })

      const consulta = await fetch('http://localhost:3001/api/direcciones', {
        headers: { Authorization: `Bearer ${token}` }
      })

      if (consulta.ok) {
        const datos = await consulta.json()
        setDirecciones(datos)
      }
    } catch (error) {
      setMensajeDireccion(error.message)
    } finally {
      setGuardandoDireccion(false)
    }
  }

  // CONFIRMAR COMPRA
  const confirmarCompra = async () => {
    if (!usuario) {
      setCarritoAbierto(false)
      setModoAuth('login')
      setMensajeAuth('Iniciá sesión para confirmar tu compra.')
      setAuthAbierto(true)
      return
    }

    if (carrito.length === 0) {
      setMensajeCompra('Tu carrito está vacío.')
      return
    }

    if (!direccionSeleccionada) {
      setMensajeCompra('Seleccioná una dirección de entrega.')
      return
    }

    const token = localStorage.getItem('nesskaToken')
    setProcesandoCompra(true)
    setMensajeCompra('')

    try {
      const respuesta = await fetch('http://localhost:3001/api/pedidos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          direccion_id: Number(direccionSeleccionada),
          items: carrito.map(item => ({
            variante_id: item.variante.id,
            cantidad: item.cantidad
          }))
        })
      })

      const resultado = await respuesta.json()

      if (!resultado.checkout_url) {
  throw new Error("No se recibió el enlace de pago.");
}

// Redirigir a Mercado Pago
window.location.href = resultado.checkout_url;
return;

      setCarrito([])
      setCarritoAbierto(false)
      setMensajeCompra(`¡Tu pedido #${resultado.pedido_id} se registró correctamente!`)
      setAuthAbierto(true)

      const consultaPedidos = await fetch('http://localhost:3001/api/pedidos', {
        headers: { Authorization: `Bearer ${token}` }
      })

      if (consultaPedidos.ok) {
        const datosPedidos = await consultaPedidos.json()
        setPedidos(datosPedidos)
      }
    } catch (error) {
      setMensajeCompra(error.message)
    } finally {
      setProcesandoCompra(false)
    }
  }

  // ABRIR PRODUCTO
  const abrirProducto = producto => {
    setCantidadSeleccionada(1)
    setProductoSeleccionado(producto)
    setTalleSeleccionado('')
    setColorSeleccionado('')
  }

  if (vistaAdmin === 'login') {
  return (
    <AdminLogin
      alVolver={() => setVistaAdmin('tienda')}
      alIngresar={ingresarAdmin}
    />
  )
}

if (vistaAdmin === 'panel') {
  return (
    <PanelDueno
      token={adminToken}
      alCerrar={cerrarAdmin}
    />
  )
}

  // LA PARTE 2 CONTINÚA AQUÍ: return (...)
    return (
    <div className="pagina">

      {/* ENCABEZADO */}
      <header className="encabezado">
        <a href="#inicio" className="logo">
          <img src={logoNesska} alt="NESSKA" className="logo-imagen" />
        </a>

        <nav className="menu">
          <a href="#inicio">Inicio</a>

          <div className="menu-desplegable">
            <button
              className="menu-categorias-boton"
              type="button"
              aria-expanded={menuCategoriasAbierto}
              onClick={() => setMenuCategoriasAbierto(!menuCategoriasAbierto)}
            >
              Categorías
            </button>

            <div className="submenu-categorias">
              {categorias.map(categoria => (
                <a
                  key={categoria.nombre}
                  href="#categorias"
                  onClick={() => {
                    setCategoriaSeleccionada(categoria.nombre)
                    setSubcategoriaSeleccionada(null)
                    setSubcategoriaBombachas('')
                    setSubcategoriaConjuntos('')
                    setProductoSeleccionado(null)
                    setMenuCategoriasAbierto(false)
                  }}
                >
                  {categoria.nombre}
                </a>
              ))}
            </div>
          </div>

          <a href="#nosotros">Nosotros</a>
          <a href="#contacto">Contacto</a>
          <a href="#guia-talles">Guía de talles</a>
        </nav>

        <div className="acciones-encabezado">
        
            

          <a href="#categorias" className="boton-menu">
            Ver colección
          </a>

          <button
  className="boton-cuenta"
  onClick={() => {
    document.getElementById('mis-favoritos')?.scrollIntoView({
      behavior: 'smooth'
    })
  }}
>
  ♡ Favoritos ({favoritos.length})
</button>

          <button
  className="boton-cuenta"
  onClick={() => {
    setModoAuth('login')
    setMensajeAuth('')
    setAuthAbierto(true)
  }}
>
  Mi cuenta
</button>

          <button
            className="boton-carrito"
            onClick={() => setCarritoAbierto(true)}
            aria-label={`Abrir carrito. ${cantidadTotal} productos`}
            title="Mi carrito"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>

            <span className="carrito-contador">{cantidadTotal}</span>
          </button>
        </div>
        <button
  className="boton-administracion"
  onClick={() => setVistaAdmin('login')}
>
  Administración
</button>
      </header>

      <main>

        {/* PORTADA */}
        <section className="portada" id="inicio">
          <div className="portada-contenido">
            <span className="portada-etiqueta">
              NESSKA · LINGERIE COLLECTION
            </span>

            <h1>
              Sentite bien.
              <br />
              Sentite <span>NESSKA.</span>
            </h1>

            <p className="descripcion">
              Lencería pensada para acompañarte,
              resaltar tu esencia y hacerte sentir única.
            </p>

            <a href="#categorias" className="boton-principal">
              DESCUBRIR COLECCIÓN
              <span>→</span>
            </a>

            <div className="portada-firma">
              <img src={mariposa} alt="" />
              <span>Tu estilo, tu esencia.</span>
            </div>
          </div>

          <div className="portada-decoracion">
            <div className="portada-marco">
              <img src={mariposa} alt="Mariposa de NESSKA" />
              <span>ESSENCE OF BEAUTY</span>
            </div>
            <p>01 — COLECCIÓN NESSKA</p>
          </div>
        </section>

        {/* MIS FAVORITOS */}
<section className="mis-favoritos" id="mis-favoritos">
  <div className="titulo-seccion">
    <p className="subtitulo">TU SELECCIÓN</p>
    <h2>Mis favoritos</h2>
    <p>Los productos que guardaste para más tarde.</p>
  </div>

  {favoritos.length === 0 ? (
    <p className="favoritos-vacios">
      Todavía no guardaste ningún producto en favoritos.
    </p>
  ) : (
    <div className="productos-grid">
      {favoritos.map(producto => (
        <article className="producto-card" key={producto.id}>
          <div className="producto-imagen">
            <img
              src={obtenerImagenProducto(producto)}
              alt={producto.nombre}
            />
            <span>COLECCIÓN NESSKA</span>

            <button
              className="boton-favorito activo"
              onClick={() => alternarFavorito(producto)}
              aria-label="Quitar de favoritos"
            >
              ♥
            </button>
          </div>

          <div className="producto-informacion">
            <p className="producto-etiqueta">NESSKA COLLECTION</p>
            <h3>{producto.nombre}</h3>

            <p className="producto-descripcion">
              {producto.descripcion || 'Descubrí este producto de nuestra colección.'}
            </p>

            <div className="producto-pie">
              <strong>
                ${Number(producto.precio).toLocaleString('es-AR')}
              </strong>

              <button onClick={() => abrirProducto(producto)}>
                Ver producto
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  )}
</section>

        {/* CATEGORÍAS */}
        <section className="categorias" id="categorias">
          <div className="titulo-seccion">
            <p className="subtitulo">DESCUBRÍ NESSKA</p>
            <h2>Nuestras categorías</h2>
            <p>Encontrá lo que estás buscando.</p>
          </div>

          <div className="categorias-grid">
            {categorias.map(categoria => (
              <button
                className="categoria-card"
                key={categoria.nombre}
                onClick={() => {
                  setCategoriaSeleccionada(categoria.nombre)
                  setSubcategoriaSeleccionada(null)
                  setSubcategoriaBombachas('')
                  setSubcategoriaConjuntos('')
                  setProductoSeleccionado(null)
                }}
              >
                <span className="categoria-numero">{categoria.numero}</span>
                <h3>{categoria.nombre}</h3>
                <p>{categoria.detalle}</p>
              </button>
            ))}
          </div>

          {categoriaSeleccionada && (
            <div className="categoria-seleccionada">
              <p className="subtitulo">EXPLORÁ NESSKA</p>

              <h2>
                {categoriaSeleccionada === 'Bikinis' && subcategoriaSeleccionada
                  ? `Bikinis ${subcategoriaSeleccionada}`
                  : categoriaSeleccionada === 'Bombachas' && subcategoriaBombachas
                    ? `Bombachas ${subcategoriaBombachas}`
                    : categoriaSeleccionada === 'Conjuntos' && subcategoriaConjuntos
                      ? `Conjuntos ${subcategoriaConjuntos}`
                      : categoriaSeleccionada}
              </h2>

              {cargando && <p>Cargando productos...</p>}
              {error && <p>{error}</p>}

              {/* SUBCATEGORÍAS DE BIKINIS */}
              {!cargando &&
                !error &&
                categoriaSeleccionada === 'Bikinis' &&
                !subcategoriaSeleccionada && (
                  <div className="productos-grid">
                    {subcategoriasBikinis.map(subcategoria => (
                      <article
                        className="producto-card"
                        key={subcategoria.nombre}
                      >
                        <div className="producto-imagen">
  <img
    src={obtenerImagenProducto(producto)}
    alt={producto.nombre}
  />

  <span>COLECCIÓN NESSKA</span>

  <button
    className={`boton-favorito ${
      favoritos.some(f => f.id === producto.id) ? 'activo' : ''
    }`}
    onClick={() => alternarFavorito(producto)}
    aria-label="Agregar o quitar de favoritos"
  >
    {favoritos.some(f => f.id === producto.id) ? '♥' : '♡'}
  </button>
</div>

                        <div className="producto-informacion">
                          <p className="producto-etiqueta">BIKINIS NESSKA</p>
                          <h3>{subcategoria.nombre}</h3>

                          <p className="producto-descripcion">
                            {subcategoria.detalle}
                          </p>

                          <div className="producto-pie">
                            <button
                              onClick={() =>
                                setSubcategoriaSeleccionada(subcategoria.nombre)
                              }
                            >
                              Ver modelos
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}

              {/* SUBCATEGORÍAS DE BOMBACHAS */}
              {!cargando &&
                !error &&
                categoriaSeleccionada === 'Bombachas' &&
                !subcategoriaBombachas && (
                  <div className="productos-grid">
                    {subcategoriasBombachas.map(subcategoria => (
                      <article
                        className="producto-card"
                        key={subcategoria.nombre}
                      >
                        <div className="producto-imagen">
                          <img
                            src={subcategoria.imagen}
                            alt={`Bombachas ${subcategoria.nombre}`}
                          />
                          <span>COLECCIÓN NESSKA</span>
                        </div>

                        <div className="producto-informacion">
                          <p className="producto-etiqueta">BOMBACHAS NESSKA</p>
                          <h3>{subcategoria.nombre}</h3>

                          <p className="producto-descripcion">
                            {subcategoria.detalle}
                          </p>

                          <div className="producto-pie">
                            <button
                              onClick={() =>
                                setSubcategoriaBombachas(subcategoria.nombre)
                              }
                            >
                              Ver modelos
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}

              {/* SUBCATEGORÍAS DE CONJUNTOS */}
              {!cargando &&
                !error &&
                categoriaSeleccionada === 'Conjuntos' &&
                !subcategoriaConjuntos && (
                  <div className="productos-grid">
                    {subcategoriasConjuntos.map(subcategoria => (
                      <article
                        className="producto-card"
                        key={subcategoria.nombre}
                      >
                        <div className="producto-imagen">
                          <img
                            src={subcategoria.imagen}
                            alt={`Conjuntos ${subcategoria.nombre}`}
                          />
                          <span>COLECCIÓN NESSKA</span>
                        </div>

                        <div className="producto-informacion">
                          <p className="producto-etiqueta">CONJUNTOS NESSKA</p>
                          <h3>{subcategoria.nombre}</h3>

                          <p className="producto-descripcion">
                            {subcategoria.detalle}
                          </p>

                          <div className="producto-pie">
                            <button
                              onClick={() =>
                                setSubcategoriaConjuntos(subcategoria.nombre)
                              }
                            >
                              Ver modelos
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}

              {/* PRODUCTOS DE LA CATEGORÍA */}
              {!cargando &&
                !error &&
                (
                  (categoriaSeleccionada !== 'Bikinis' ||
                    subcategoriaSeleccionada) &&
                  (categoriaSeleccionada !== 'Bombachas' ||
                    subcategoriaBombachas) &&
                  (categoriaSeleccionada !== 'Conjuntos' ||
                    subcategoriaConjuntos)
                ) && (
                  <>
                    {productosFiltrados.length === 0 ? (
                      <p>No hay productos disponibles en esta categoría.</p>
                    ) : (
                      <div className="productos-grid">
                       {productosFiltrados.map(producto => (
  <article
    className="producto-card"
    key={producto.id}
  >
    <div className="producto-imagen">
      <img
        src={obtenerImagenProducto(producto)}
        alt={producto.nombre}
      />

      <button
        className={`boton-favorito ${
          favoritos.some(f => f.id === producto.id) ? 'activo' : ''
        }`}
        onClick={() => alternarFavorito(producto)}
        aria-label="Agregar o quitar de favoritos"
        type="button"
      >
        {favoritos.some(f => f.id === producto.id) ? '♥' : '♡'}
      </button>

      <span>COLECCIÓN NESSKA</span>
    </div>

    <div className="producto-informacion">
      <p className="producto-etiqueta">
        NESSKA COLLECTION
      </p>

      <h3>{producto.nombre}</h3>

      <p className="producto-descripcion">
        {producto.descripcion ||
          'Descubrí este producto de nuestra colección.'}
      </p>

      <div className="producto-pie">
        <strong>
          ${Number(producto.precio).toLocaleString('es-AR')}
        </strong>

        <button onClick={() => abrirProducto(producto)}>
          Ver producto
        </button>
      </div>
    </div>
  </article>
))}
                      </div>
                    )}
                  </>
                )}

              {/* BOTONES PARA VOLVER */}
              <div className="acciones-catalogo">
                {categoriaSeleccionada === 'Bikinis' &&
                  subcategoriaSeleccionada && (
                    <button
                      className="boton-principal boton-volver"
                      onClick={() => setSubcategoriaSeleccionada(null)}
                    >
                      Volver a bikinis
                    </button>
                  )}

                {categoriaSeleccionada === 'Bombachas' &&
                  subcategoriaBombachas && (
                    <button
                      className="boton-principal boton-volver"
                      onClick={() => setSubcategoriaBombachas('')}
                    >
                      Volver a bombachas
                    </button>
                  )}

                {categoriaSeleccionada === 'Conjuntos' &&
                  subcategoriaConjuntos && (
                    <button
                      className="boton-principal boton-volver"
                      onClick={() => setSubcategoriaConjuntos('')}
                    >
                      Volver a conjuntos
                    </button>
                  )}

                <button
                  className="boton-principal boton-volver"
                  onClick={() => {
                    setCategoriaSeleccionada(null)
                    setSubcategoriaSeleccionada(null)
                    setSubcategoriaBombachas('')
                    setSubcategoriaConjuntos('')
                  }}
                >
                  Volver a categorías
                </button>
              </div>
            </div>
          )}
        </section>

        {/* PRODUCTOS DESTACADOS */}
        <section className="destacados">
          <p className="subtitulo">NUESTRA SELECCIÓN</p>
          <h2>Un espacio para descubrir</h2>
          <p>
            Explorá nuestras categorías y encontrá tus productos favoritos.
          </p>
        </section>

        {/* GUÍA DE TALLES */}
<section className="guia-talles" id="guia-talles">
  <div className="titulo-seccion">
    <p className="subtitulo">ENCONTRÁ TU TALLE</p>
    <h2>Guía de talles</h2>
    <p>
      Te ayudamos a elegir el talle ideal para vos.
    </p>
  </div>

  <div className="guia-talles-imagen">
    <img
      src={guiaTalles}
      alt="Guía de talles de NESSKA"
    />
  </div>
</section>

        {/* NOSOTROS */}
        <section className="nosotros" id="nosotros">
          <div className="nosotros-simbolo">
            <div className="mariposa">
              <img src={mariposa} alt="Mariposa NESSKA" />
            </div>
          </div>

          <div>
            <p className="subtitulo">CONOCÉ NUESTRA MARCA</p>
            <h2>NESSKA, detalles que hacen la diferencia.</h2>
            <p>
              Somos una marca que busca acompañarte con prendas
              pensadas para combinar estilo, comodidad y personalidad.
            </p>
          </div>
        </section>
      </main>

      {/* VENTANA EMERGENTE DEL PRODUCTO */}
      {productoSeleccionado && (
        <div
          className="modal-fondo"
          onClick={() => setProductoSeleccionado(null)}
        >
          <div
            className="modal-producto"
            role="dialog"
            aria-modal="true"
            aria-label={`Detalle de ${productoSeleccionado.nombre}`}
            onClick={evento => evento.stopPropagation()}
          >
            <button
              className="modal-cerrar"
              onClick={() => setProductoSeleccionado(null)}
              aria-label="Cerrar ventana"
            >
              ×
            </button>

           
<div className="modal-imagen">
  <img
    src={obtenerImagenProducto(productoSeleccionado)}
    alt={productoSeleccionado.nombre}
  />
</div>


            <div className="modal-informacion">
              <p className="subtitulo">COLECCIÓN NESSKA</p>
              <h2>{productoSeleccionado.nombre}</h2>

              <p className="modal-descripcion">
                {productoSeleccionado.descripcion ||
                  'Descubrí este producto de nuestra colección.'}
              </p>

              <h3 className="modal-precio">
                ${Number(productoSeleccionado.precio).toLocaleString('es-AR')}
              </h3>

              {/* SELECTOR DE COLOR */}
              <div className="selector-opcion">
                <h4>Color</h4>

                {cargandoVariantes ? (
                  <p>Cargando colores...</p>
                ) : coloresDisponibles.length > 0 ? (
                  <div className="opciones-colores">
                    {coloresDisponibles.map(color => (
                      <button
                        key={color}
                        className={`opcion-color ${
                          colorSeleccionado === color ? 'seleccionado' : ''
                        }`}
                        onClick={() => {
                          setColorSeleccionado(color)
                          setTalleSeleccionado('')
                        }}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                ) : (
                  !cargandoVariantes && <p>No hay colores disponibles.</p>
                )}
              </div>

              {/* SELECTOR DE TALLE */}
              <div className="selector-opcion">
                <h4>Talle</h4>

                <div className="opciones-talles">
                  {tallesDisponibles.map(talle => (
                    <button
                      key={talle}
                      className={`opcion-talle ${
                        talleSeleccionado === talle ? 'seleccionado' : ''
                      }`}
                      onClick={() => setTalleSeleccionado(talle)}
                      disabled={!colorSeleccionado}
                    >
                      {talle === 'Único' ? 'Único' : talle}
                    </button>
                  ))}
                </div>

                {!colorSeleccionado && (
                  <small>Primero seleccioná un color.</small>
                )}
              </div>

              {/* SELECTOR DE CANTIDAD */}
              <div className="selector-opcion">
                <h4>Cantidad</h4>

                <div className="selector-cantidad">
                  <button
                    onClick={() =>
                      setCantidadSeleccionada(
                        Math.max(1, cantidadSeleccionada - 1)
                      )
                    }
                    disabled={!varianteSeleccionada || cantidadSeleccionada <= 1}
                  >
                    −
                  </button>

                  <span>{cantidadSeleccionada}</span>

                  <button
                    onClick={() =>
                      setCantidadSeleccionada(
                        Math.min(
                          varianteSeleccionada?.stock || 1,
                          cantidadSeleccionada + 1
                        )
                      )
                    }
                    disabled={
                      !varianteSeleccionada ||
                      cantidadSeleccionada >= varianteSeleccionada.stock
                    }
                  >
                    +
                  </button>
                </div>
              </div>

              {/* DISPONIBILIDAD */}
              <div className="disponibilidad">
                {cargandoVariantes ? (
                  <p>Consultando disponibilidad...</p>
                ) : varianteSeleccionada ? (
                  <p>
                    <span className="stock-punto"></span>
                    {varianteSeleccionada.stock > 0
                      ? `${varianteSeleccionada.stock} unidades disponibles`
                      : 'Sin stock'}
                  </p>
                ) : (
                  <p>
                    Seleccioná un color y un talle para consultar el stock.
                  </p>
                )}
              </div>

              <button
                className="boton-principal boton-agregar"
                disabled={
                  !varianteSeleccionada ||
                  varianteSeleccionada.stock <= 0
                }
                onClick={agregarAlCarrito}
              >
                Agregar al carrito
              </button>

              <p className="modal-nota">
                Elegí tus opciones antes de continuar con tu compra.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* LA PARTE 3 CONTINÚA AQUÍ: carrito, cuenta y pie de página */}
            {/* VENTANA DEL CARRITO */}
      {carritoAbierto && (
        <div
          className="modal-fondo"
          onClick={() => setCarritoAbierto(false)}
        >
          <div
            className="modal-carrito"
            role="dialog"
            aria-modal="true"
            aria-label="Mi carrito"
            onClick={evento => evento.stopPropagation()}
          >
            <button
              className="modal-cerrar"
              onClick={() => setCarritoAbierto(false)}
            >
              ×
            </button>

            <p className="subtitulo">NESSKA</p>
            <h2>Mi carrito</h2>

            {carrito.length === 0 ? (
              <div className="carrito-vacio">
                <p>Tu carrito está vacío.</p>
                <button
                  className="boton-principal"
                  onClick={() => setCarritoAbierto(false)}
                >
                  Seguir comprando
                </button>
              </div>
            ) : (
              <>
                <div className="carrito-lista">
                  {carrito.map(item => (
                    <article
                      className="carrito-item"
                      key={item.variante.id}
                    >
                      <div className="carrito-item-imagen">
                        <img
                          src={obtenerImagenProducto(item.producto)}
                          alt={item.producto.nombre}
                        />
                      </div>

                      <div className="carrito-item-info">
                        <h3>{item.producto.nombre}</h3>
                        <p>Color: {item.variante.color}</p>
                        <p>Talle: {item.variante.talle}</p>

                        <strong>
                          ${(Number(item.producto.precio) * item.cantidad)
                            .toLocaleString('es-AR')}
                        </strong>

                        <div className="carrito-cantidad">
                          <button
                            onClick={() =>
                              cambiarCantidad(item.variante.id, -1)
                            }
                          >
                            −
                          </button>

                          <span>{item.cantidad}</span>

                          <button
                            onClick={() =>
                              cambiarCantidad(item.variante.id, 1)
                            }
                            disabled={item.cantidad >= item.variante.stock}
                          >
                            +
                          </button>

                          <button
                            className="carrito-eliminar"
                            onClick={() =>
                              eliminarDelCarrito(item.variante.id)
                            }
                          >
                            Eliminar
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                <div className="carrito-resumen">
                  <div className="carrito-total">
                    <span>Subtotal</span>
                    <strong>${subtotal.toLocaleString('es-AR')}</strong>
                  </div>

                  <div className="checkout-direccion">
                    <h3>Dirección de entrega</h3>

                    {direcciones.length > 0 ? (
                      <>
                        <p>¿Dónde querés recibir tu pedido?</p>

                        <select
                          value={direccionSeleccionada}
                          onChange={e =>
                            setDireccionSeleccionada(e.target.value)
                          }
                        >
                          <option value="">Seleccioná una dirección</option>

                          {direcciones.map(direccion => (
                            <option
                              key={direccion.id}
                              value={direccion.id}
                            >
                              {direccion.calle} {direccion.numero} - {direccion.ciudad}
                            </option>
                          ))}
                        </select>
                      </>
                    ) : (
                      <>
                        <p>Todavía no tenés direcciones guardadas.</p>

                        <button
                          className="carrito-seguir"
                          onClick={() => {
                            setCarritoAbierto(false)
                            setMensajeAuth('')
                            setAuthAbierto(true)
                          }}
                        >
                          Agregar una dirección desde Mi cuenta
                        </button>
                      </>
                    )}
                  </div>

                  <div className="carrito-total">
                    <span>Total</span>
                    <strong>${subtotal.toLocaleString('es-AR')}</strong>
                  </div>

                  <button
                    className="boton-principal boton-agregar"
                    onClick={confirmarCompra}
                    disabled={procesandoCompra}
                  >
                    {procesandoCompra
                      ? 'Procesando pedido...'
                      : 'Confirmar compra'}
                  </button>

                  {mensajeCompra && (
                    <p className="mensaje-auth">{mensajeCompra}</p>
                  )}

                  <button
                    className="carrito-seguir"
                    onClick={() => setCarritoAbierto(false)}
                  >
                    Seguir comprando
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* VENTANA DE MI CUENTA */}
      {authAbierto && (
        <div
          className="modal-fondo"
          onClick={() => setAuthAbierto(false)}
        >
          <div
            className="modal-auth"
            role="dialog"
            aria-modal="true"
            aria-label="Mi cuenta NESSKA"
            onClick={evento => evento.stopPropagation()}
          >
            <button
              className="modal-cerrar"
              onClick={() => setAuthAbierto(false)}
            >
              ×
            </button>

            <p className="subtitulo">BIENVENIDA A NESSKA</p>

            <h2>
              {usuario
                ? `¡Hola, ${usuario.nombre}!`
                : modoAuth === 'registro'
                  ? 'Crear mi cuenta'
                  : 'Iniciar sesión'}
            </h2>

            {usuario ? (
              <div className="cuenta-informacion">
                <p>
                  <strong>Nombre:</strong> {usuario.nombre} {usuario.apellido}
                </p>

                <p>
                  <strong>Correo:</strong> {usuario.email}
                </p>

                <p>
                  <strong>Teléfono:</strong> {usuario.telefono || 'No registrado'}
                </p>

                {/* MIS DIRECCIONES */}
                <div className="mis-direcciones">
                  <h3>Mis direcciones</h3>

                  {cargandoDirecciones ? (
                    <p>Cargando direcciones...</p>
                  ) : direcciones.length === 0 ? (
                    <p>Todavía no tenés direcciones guardadas.</p>
                  ) : (
                    <div className="direcciones-lista">
                      {direcciones.map(direccion => (
                        <article
                          className="pedido-card"
                          key={direccion.id}
                        >
                          <strong>Dirección #{direccion.id}</strong>

                          <p>
                            {direccion.calle} {direccion.numero}
                          </p>

                          <p>
                            {direccion.ciudad}, {direccion.provincia}
                          </p>

                          <p>
                            Código postal: {direccion.codigo_postal || 'No registrado'}
                          </p>
                        </article>
                      ))}
                    </div>
                  )}

                  <h4>Agregar una dirección</h4>

                  <form
                    className="formulario-auth"
                    onSubmit={guardarDireccion}
                  >
                    <input
                      type="text"
                      placeholder="Calle"
                      required
                      value={datosDireccion.calle}
                      onChange={e =>
                        setDatosDireccion({
                          ...datosDireccion,
                          calle: e.target.value
                        })
                      }
                    />

                    <input
                      type="text"
                      placeholder="Número"
                      required
                      value={datosDireccion.numero}
                      onChange={e =>
                        setDatosDireccion({
                          ...datosDireccion,
                          numero: e.target.value
                        })
                      }
                    />

                    <input
                      type="text"
                      placeholder="Ciudad o localidad"
                      required
                      value={datosDireccion.ciudad}
                      onChange={e =>
                        setDatosDireccion({
                          ...datosDireccion,
                          ciudad: e.target.value
                        })
                      }
                    />

                    <input
                      type="text"
                      placeholder="Provincia"
                      required
                      value={datosDireccion.provincia}
                      onChange={e =>
                        setDatosDireccion({
                          ...datosDireccion,
                          provincia: e.target.value
                        })
                      }
                    />

                    <input
                      type="text"
                      placeholder="Código postal"
                      value={datosDireccion.codigo_postal}
                      onChange={e =>
                        setDatosDireccion({
                          ...datosDireccion,
                          codigo_postal: e.target.value
                        })
                      }
                    />

                    {mensajeDireccion && (
                      <p className="mensaje-auth">{mensajeDireccion}</p>
                    )}

                    <button
                      type="submit"
                      className="boton-principal"
                      disabled={guardandoDireccion}
                    >
                      {guardandoDireccion
                        ? 'Guardando...'
                        : 'Guardar dirección'}
                    </button>
                  </form>
                </div>

                {/* MIS PEDIDOS */}
                <div className="mis-pedidos">
                  <h3>Mis pedidos</h3>

                  {cargandoPedidos ? (
                    <p>Cargando tus pedidos...</p>
                  ) : errorPedidos ? (
                    <p>{errorPedidos}</p>
                  ) : pedidos.length === 0 ? (
                    <p>Todavía no realizaste ninguna compra.</p>
                  ) : (
                    <div className="pedidos-lista">
                      {Object.values(
                        pedidos.reduce((grupos, item) => {
                          if (!grupos[item.pedido_id]) {
                            grupos[item.pedido_id] = {
                              id: item.pedido_id,
                              fecha: item.created_at,
                              total: item.total,
                              estado: item.estado,
                              productos: []
                            }
                          }

                          grupos[item.pedido_id].productos.push(item)
                          return grupos
                        }, {})
                      ).map(pedido => (
                        <article
                          className="pedido-card"
                          key={pedido.id}
                        >
                          <div className="pedido-encabezado">
                            <strong>Pedido #{pedido.id}</strong>

                            <span className={`pedido-estado ${pedido.estado}`}>
                              {pedido.estado}
                            </span>
                          </div>

                          <p>
                            <strong>Fecha:</strong>{' '}
                            {new Date(pedido.fecha).toLocaleDateString('es-AR')}
                          </p>

                          <div className="pedido-productos">
                            {pedido.productos.map((producto, indice) => (
                              <div key={`${producto.pedido_id}-${indice}`}>
                                <p><strong>{producto.producto}</strong></p>
                                <p>Color: {producto.color}</p>
                                <p>Talle: {producto.talle}</p>
                                <p>Cantidad: {producto.cantidad}</p>
                                <p>
                                  Precio: ${Number(producto.precio_unitario)
                                    .toLocaleString('es-AR')}
                                </p>
                              </div>
                            ))}
                          </div>

                          <div className="pedido-total">
                            <strong>
                              Total: ${Number(pedido.total).toLocaleString('es-AR')}
                            </strong>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  className="boton-principal"
                  onClick={() => {
                    cerrarSesion()
                    setPedidos([])
                    setAuthAbierto(false)
                  }}
                >
                  Cerrar sesión
                </button>
              </div>
            ) : (
              <>
                <div className="auth-pestanas">
                  <button
                    className={modoAuth === 'login' ? 'activa' : ''}
                    onClick={() => {
                      setModoAuth('login')
                      setMensajeAuth('')
                    }}
                  >
                    Iniciar sesión
                  </button>

                  <button
                    className={modoAuth === 'registro' ? 'activa' : ''}
                    onClick={() => {
                      setModoAuth('registro')
                      setMensajeAuth('')
                    }}
                  >
                    Crear cuenta
                  </button>
                </div>

                <form
                  className="formulario-auth"
                  onSubmit={enviarAuth}
                >
                  {modoAuth === 'registro' && (
                    <>
                      <input
                        type="text"
                        placeholder="Nombre"
                        required
                        value={datosAuth.nombre}
                        onChange={e =>
                          setDatosAuth({
                            ...datosAuth,
                            nombre: e.target.value
                          })
                        }
                      />

                      <input
                        type="text"
                        placeholder="Apellido"
                        required
                        value={datosAuth.apellido}
                        onChange={e =>
                          setDatosAuth({
                            ...datosAuth,
                            apellido: e.target.value
                          })
                        }
                      />

                      <input
                        type="tel"
                        placeholder="Teléfono"
                        value={datosAuth.telefono}
                        onChange={e =>
                          setDatosAuth({
                            ...datosAuth,
                            telefono: e.target.value
                          })
                        }
                      />
                    </>
                  )}

                  <input
                    type="email"
                    placeholder="Correo electrónico"
                    required
                    value={datosAuth.email}
                    onChange={e =>
                      setDatosAuth({
                        ...datosAuth,
                        email: e.target.value
                      })
                    }
                  />

                  <input
                    type="password"
                    placeholder="Contraseña (mínimo 8 caracteres)"
                    required
                    minLength={8}
                    value={datosAuth.password}
                    onChange={e =>
                      setDatosAuth({
                        ...datosAuth,
                        password: e.target.value
                      })
                    }
                  />

                  {mensajeAuth && (
                    <p className="mensaje-auth">{mensajeAuth}</p>
                  )}

                  <button
                    type="submit"
                    className="boton-principal"
                    disabled={cargandoAuth}
                  >
                    {cargandoAuth
                      ? 'Procesando...'
                      : modoAuth === 'registro'
                        ? 'Crear cuenta'
                        : 'Ingresar'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* PIE DE PÁGINA */}
      <footer id="contacto">
        <a href="#inicio" className="logo logo-footer">
          <img
            src={logoNesska}
            alt="NESSKA"
            className="logo-imagen"
          />
        </a>

        <p>Tu estilo, tu esencia.</p>

        <div className="footer-links">
          <a href="#inicio">Inicio</a>
          <a href="#categorias">Categorías</a>
          <a href="#nosotros">Nosotros</a>
        </div>

        <small>© 2026 NESSKA. Todos los derechos reservados.</small>
      </footer>
    </div>
  )
}

export default App


