/* ==========================================================================
   Detalle del producto
   --------------------------------------------------------------------------
   Cubre el punto del enunciado: "Al seleccionar alguno de los productos,
   dirigirá al detalle del mismo donde se visualizará la imagen del producto
   junto a su descripción".

   Además de eso muestra la ficha del juego: para cuántos jugadores es, cuánto
   dura una partida, desde qué edad, y una explicación de cómo se juega. Todo
   eso son campos del producto y vienen del backend, igual que el precio: no
   hay ningún dato escrito a mano en el frontend.

   La pantalla se arma alrededor de la foto del juego: la misma imagen se usa
   dos veces, nítida adelante y desenfocada y oscurecida como fondo, y de ella
   sale también el color de los acentos (ver colorDeImagen.js).

   El id del producto sale de la URL con useParams: la ruta está declarada
   como /productos/:id, así que useParams() devuelve { id }.

   La vista coordina y los componentes dibujan. Esta vista pide el producto y
   los relacionados (thunks del productosSlice), calcula el color y decide
   qué hacer al agregar al carrito. Cada parte de la pantalla es un
   componente:

     GaleriaFotos         la foto grande y las miniaturas
     FichaJuego           jugadores, duración, edad y tipo
     CompraProducto       precio, cantidad y "Agregar al carrito"
     ComoSeJuega          la explicación de cómo se juega
     JuegosRelacionados   "Más de <categoría>", con una TarjetaChica por juego
   ========================================================================== */

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import Aviso from '../components/Aviso';
import Cargando from '../components/Cargando';
import ComoSeJuega from '../components/ComoSeJuega';
import CompraProducto from '../components/CompraProducto';
import FichaJuego from '../components/FichaJuego';
import GaleriaFotos from '../components/GaleriaFotos';
import JuegosRelacionados from '../components/JuegosRelacionados';
import { cargarProducto, cargarRelacionados } from '../store/productosSlice';
import useAgregarAlCarrito from '../hooks/useAgregarAlCarrito';
import { primeraImagen } from '../formato';
import { colorDominante, variablesDeTema } from '../colorDeImagen';

/** Cuántos juegos de la misma categoría mostramos abajo del detalle. */
const RELACIONADOS = 4;

function DetalleProducto() {
  const { id } = useParams();

  const usuario = useSelector((state) => state.auth.usuario);
  const {
    detalle,
    cargandoDetalle,
    errorDetalle: error,
    relacionados,
  } = useSelector((state) => state.productos);
  const dispatch = useDispatch();
  const agregarAlCarrito = useAgregarAlCarrito();

  // El store puede tener todavía el producto que se miró antes. Mientras no
  // llegue el de este id, lo tratamos como "cargando" para no mostrar el
  // juego equivocado ni por un instante.
  const producto = detalle && String(detalle.id) === String(id) ? detalle : null;
  const cargando = cargandoDetalle || (!producto && !error);

  const [agregando, setAgregando] = useState(false);

  // Los colores sacados de la caja del juego.
  const [tema, setTema] = useState(null);

  /* ------------------------------------------------------------------
     Se pide el producto cada vez que cambia el id de la URL. Es importante
     que el id esté en las dependencias: si el usuario pasa de un producto a
     otro desde un link, el componente no se desmonta, solo cambia el id, y
     sin esto seguiría mostrando el producto anterior.
     ------------------------------------------------------------------ */
  useEffect(() => {
    setTema(null);

    // La limpieza cancela el pedido si el usuario pasa a otro producto antes
    // de que llegue la respuesta.
    const pedido = dispatch(cargarProducto(id));
    return () => pedido.abort();
  }, [dispatch, id]);

  /* ------------------------------------------------------------------
     Cuando ya tenemos la foto, le sacamos el color dominante. Es una
     operación asincrónica (el navegador tiene que decodificar la imagen),
     así que va en su propio efecto y no bloquea el renderizado: la página se
     ve igual mientras tanto, solo que todavía sin teñir.
     ------------------------------------------------------------------ */
  const portada = producto ? primeraImagen(producto) : null;

  useEffect(() => {
    let cancelado = false;

    colorDominante(portada).then((color) => {
      if (!cancelado) setTema(variablesDeTema(color));
    });

    return () => {
      cancelado = true;
    };
  }, [portada]);

  /* ------------------------------------------------------------------
     Una vez que sabemos de qué categoría es el producto, pedimos otros de la
     misma. Este efecto depende SOLO de la categoría: si el usuario pasa a un
     juego relacionado (que es de la misma categoría), la lista que ya está
     en el store sirve igual y no se vuelve a pedir. Lo único que cambia es
     cuál se descarta por ser el que está mirando, y eso se calcula abajo.

     Sale de "detalle" y no de "producto": mientras llega el juego nuevo,
     "producto" queda en null, pero "detalle" sigue siendo el anterior. Si la
     categoría saliera de "producto", pasaría de X a nada y de nada a X, y el
     efecto se ejecutaría otra vez aunque la categoría sea la misma.
     ------------------------------------------------------------------ */
  const categoriaId = detalle?.categoryId;

  useEffect(() => {
    if (!categoriaId) return;

    // Es contenido secundario: si falla, simplemente no se muestra la sección.
    const pedido = dispatch(
      cargarRelacionados({ categoryId: categoriaId, cantidad: RELACIONADOS }),
    );
    return () => pedido.abort();
  }, [dispatch, categoriaId]);

  // Los de la misma categoría, sin el que se está mirando.
  const otrosJuegos = relacionados
    .filter((otro) => String(otro.id) !== String(id))
    .slice(0, RELACIONADOS);

  /** CompraProducto nos avisa la cantidad elegida; el hook despacha la acción. */
  async function agregar(cantidad) {
    setAgregando(true);
    await agregarAlCarrito(producto, cantidad);
    setAgregando(false);
  }

  if (cargando) {
    return (
      <div className="contenedor">
        <Cargando texto="Buscando el juego..." />
      </div>
    );
  }

  if (error || !producto) {
    return (
      <div className="contenedor">
        <Aviso tipo="error">{error || 'No encontramos este producto.'}</Aviso>
        <Link to="/" className="boton">
          Volver al catálogo
        </Link>
      </div>
    );
  }

  // El style lleva las variables del tema. De ahí para abajo, el CSS las usa.
  return (
    <div className="juego" style={tema}>
      {/* ================= Portada inmersiva ================= */}
      <section className="juego-hero">
        {/*
          La misma foto, de fondo, desenfocada y oscurecida. aria-hidden porque
          no aporta información: es la misma imagen que ya está al lado,
          nítida y con su alt.
        */}
        <div className="juego-hero-fondo" aria-hidden="true">
          {portada && <img src={portada} alt="" />}
        </div>

        <div className="contenedor juego-hero-contenido">
          <nav className="migas migas-claras">
            <Link to="/">Catálogo</Link>
            <span aria-hidden="true">/</span>
            <Link to={`/?categoria=${producto.categoryId}`}>{producto.categoryDescription}</Link>
            <span aria-hidden="true">/</span>
            <span>{producto.name}</span>
          </nav>

          <div className="juego-grilla">
            {/* key: al pasar a otro juego, vuelve a la primera foto */}
            <GaleriaFotos key={producto.id} producto={producto} />

            <div className="juego-info">
              <span className="juego-categoria">{producto.categoryDescription}</span>
              <h1>{producto.name}</h1>
              <p className="juego-bajada">{producto.description}</p>

              <FichaJuego producto={producto} />

              {/* key: al pasar a otro juego, la cantidad vuelve a 1 */}
              <CompraProducto
                key={producto.id}
                producto={producto}
                usuario={usuario}
                agregando={agregando}
                alAgregar={agregar}
              />
            </div>
          </div>
        </div>
      </section>

      <div className="contenedor">
        <ComoSeJuega texto={producto.howToPlay} />
        <JuegosRelacionados categoria={producto.categoryDescription} juegos={otrosJuegos} />
      </div>
    </div>
  );
}

export default DetalleProducto;
