/* ==========================================================================
   Panel de la tienda: productos
   --------------------------------------------------------------------------
   Cubre los puntos de "Gestión de Productos" del enunciado:
   - alta de la publicación con una o más fotos (en FormularioProducto),
   - modificación de la publicación,
   - manejo del stock,
   - gestión de descuentos sobre productos individuales,
   - baja del producto: el ojito lo oculta del catálogo y lo vuelve a mostrar.

   La tabla pide GET /products/all (thunk cargarProductosTienda), que trae
   también los productos ocultos, cada uno con "active". Así un producto
   oculto no desaparece: queda en gris con el ojo tachado, y con un clic
   vuelve al catálogo.

   El stock y el descuento se editan desde la misma tabla porque son las dos
   cosas que la tienda cambia más seguido, y el backend tiene un endpoint
   dedicado para cada una (PATCH /products/{id}/stock y /discount). No hace
   falta abrir el formulario completo para tocar un número.

   Con Redux: la lista sale del productosSlice, y cambiar stock, descuento,
   ocultar y mostrar son thunks. Cuando el backend responde, el slice
   actualiza el producto en la lista, así que no hace falta volver a pedirla.

   La vista coordina y los componentes dibujan. Esta vista pide la lista,
   valida y despacha cada acción. La tabla es TablaProductos, que dibuja una
   FilaProducto por producto; cada fila usa CeldaEditable para el stock y el
   descuento, y BotonOjo para ocultar y mostrar.
   ========================================================================== */

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Aviso from '../../components/Aviso';
import Cargando from '../../components/Cargando';
import Paginador from '../../components/Paginador';
import TablaProductos from '../../components/TablaProductos';
import Vacio from '../../components/Vacio';
import {
  cambiarDescuento,
  cambiarStock,
  cargarProductosTienda,
  darDeBaja,
  reactivar,
} from '../../store/productosSlice';
import { avisar } from '../../store/avisosSlice';
import { confirmar } from '../../alertas';

const POR_PAGINA = 15;

function AdminProductos() {
  const {
    lista: productos,
    totalPaginas,
    totalElementos,
    cargando,
    error: errorCarga,
    ocupado,
  } = useSelector((state) => state.productos);
  const dispatch = useDispatch();

  const [pagina, setPagina] = useState(0);
  const totalProductos = totalElementos ?? 0;

  // Errores de validación o de una operación, propios de esta pantalla.
  const [errorOperacion, setError] = useState('');
  const error = errorOperacion || errorCarga;

  /**
   * Qué celda se está editando: { id, campo, valor }.
   * Dejamos editar una sola a la vez para que no queden tres inputs abiertos
   * y el usuario pierda de vista cuál guardó y cuál no.
   */
  const [edicion, setEdicion] = useState(null);

  useEffect(() => {
    const pedido = dispatch(cargarProductosTienda({ page: pagina, size: POR_PAGINA }));
    return () => pedido.abort();
  }, [dispatch, pagina]);

  function empezarEdicion(producto, campo) {
    setEdicion({
      id: producto.id,
      campo,
      valor: campo === 'stock' ? producto.stock : producto.discount,
    });
  }

  /** Guarda la celda que se estaba editando. */
  async function guardarEdicion() {
    const { id, campo, valor } = edicion;

    // Validamos los mismos límites que valida el backend, para avisarle al
    // usuario antes de mandar una request que ya sabemos que va a fallar.
    const numero = Number(valor);

    if (valor === '' || Number.isNaN(numero) || numero < 0) {
      setError(
        campo === 'stock'
          ? 'El stock tiene que ser un número de 0 o más.'
          : 'El descuento tiene que ser un número entre 0 y 100.',
      );
      return;
    }

    if (campo === 'discount' && numero > 100) {
      setError('El descuento no puede superar el 100%.');
      return;
    }

    setError('');

    try {
      // El slice reemplaza el producto en la lista con el que devuelve el backend.
      await dispatch(
        campo === 'stock'
          ? cambiarStock({ id, stock: numero })
          : cambiarDescuento({ id, discount: numero }),
      ).unwrap();

      setEdicion(null);
      dispatch(avisar('exito', campo === 'stock' ? 'Stock actualizado.' : 'Descuento actualizado.'));
    } catch (e) {
      setError(e.message);
    }
  }

  /**
   * El ojito: oculta el producto del catálogo o lo vuelve a mostrar.
   *
   * Ocultar es la baja lógica del backend (thunk darDeBaja, DELETE): deja de
   * verse en el catálogo y se saca de los carritos, pero sigue en la base.
   * Por eso se puede volver a mostrar (thunk reactivar, PATCH /activate) con
   * las mismas fotos, precio y stock. En los dos casos el slice actualiza solo
   * esa fila: no hace falta volver a pedir la tabla.
   */
  async function alternarVisibilidad(producto) {
    // Ocultar saca el producto del catálogo y de los carritos: preguntamos
    // antes, con un cuadro de SweetAlert2. Volver a mostrarlo no rompe nada,
    // así que eso no necesita confirmación.
    if (producto.active) {
      const confirmado = await confirmar({
        titulo: `¿Ocultar "${producto.name}"?`,
        texto:
          'Deja de verse en el catálogo y se saca de los carritos. Las compras ya hechas no ' +
          'se tocan, y lo podés volver a mostrar con el mismo ojito.',
        textoConfirmar: 'Sí, ocultarlo',
        peligro: true,
      });
      if (!confirmado) return;
    }

    setError('');

    try {
      if (producto.active) {
        await dispatch(darDeBaja(producto.id)).unwrap();
        dispatch(avisar('info', `${producto.name} quedó oculto: ya no se ve en el catálogo.`));
      } else {
        await dispatch(reactivar(producto.id)).unwrap();
        dispatch(avisar('exito', `${producto.name} se ve de nuevo en el catálogo.`));
      }

      if (edicion?.id === producto.id) setEdicion(null);
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <div className="contenedor">
      <div className="encabezado-pagina">
        <div>
          <h1>Productos</h1>
          <p>
            {totalProductos} {totalProductos === 1 ? 'producto' : 'productos'} en Mesa Llena. Con el
            ojito elegís cuáles se ven en el catálogo.
          </p>
        </div>

        <Link to="/admin/productos/nuevo" className="boton">
          + Publicar producto
        </Link>
      </div>

      <Aviso tipo="error" alCerrar={() => setError('')}>
        {error}
      </Aviso>

      {cargando ? (
        <Cargando texto="Cargando los productos..." />
      ) : productos.length === 0 ? (
        <Vacio
          icono={'\u{1F3B2}'}
          titulo="Todavía no hay productos publicados"
          accion={
            <Link to="/admin/productos/nuevo" className="boton">
              Publicar el primero
            </Link>
          }
        >
          Cargá un juego con su foto, su precio y su categoría para que aparezca en el catálogo.
        </Vacio>
      ) : (
        <>
          <TablaProductos
            productos={productos}
            edicion={edicion}
            ocupado={ocupado}
            alEmpezarEdicion={empezarEdicion}
            alCambiarEdicion={(valor) => setEdicion({ ...edicion, valor })}
            alGuardarEdicion={guardarEdicion}
            alCancelarEdicion={() => setEdicion(null)}
            alAlternarVisibilidad={alternarVisibilidad}
          />

          <Paginador pagina={pagina} totalPaginas={totalPaginas} alCambiarPagina={setPagina} />
        </>
      )}
    </div>
  );
}

export default AdminProductos;
