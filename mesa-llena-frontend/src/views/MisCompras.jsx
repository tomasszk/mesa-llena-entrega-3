/* ==========================================================================
   Mis compras (historial de órdenes)
   --------------------------------------------------------------------------
   Es el listado de órdenes del usuario logueado. El backend lo trae ordenado
   de la más nueva a la más vieja y solo devuelve las del dueño del token:
   nadie puede ver las compras de otra persona.

   Las órdenes vienen del ordenesSlice. La página que se está mirando es solo
   de esta pantalla y queda en useState.
   ========================================================================== */

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Aviso from '../components/Aviso';
import Cargando from '../components/Cargando';
import Paginador from '../components/Paginador';
import Vacio from '../components/Vacio';
import TarjetaOrden from '../components/TarjetaOrden';
import { cargarMisOrdenes } from '../store/ordenesSlice';

const POR_PAGINA = 10;

function MisCompras() {
  const {
    lista: ordenes,
    totalPaginas,
    cargoLista,
    cargandoLista,
    errorLista: error,
  } = useSelector((state) => state.ordenes);
  const dispatch = useDispatch();

  const [pagina, setPagina] = useState(0);

  // Mientras no llegó la primera página mostramos la carga, no un "no
  // compraste nada" que todavía no sabemos si es cierto.
  const cargando = cargandoLista || (!cargoLista && !error);

  useEffect(() => {
    // Si el usuario cambia de página rápido, la limpieza cancela el pedido viejo.
    const pedido = dispatch(cargarMisOrdenes({ page: pagina, size: POR_PAGINA }));
    return () => pedido.abort();
  }, [dispatch, pagina]);

  if (cargando) {
    return (
      <div className="contenedor">
        <Cargando texto="Buscando tus compras..." />
      </div>
    );
  }

  return (
    <div className="contenedor">
      <div className="encabezado-pagina">
        <div>
          <h1>Mis compras</h1>
          <p>Todas las compras que hiciste en Mesa Llena.</p>
        </div>
      </div>

      <Aviso tipo="error">{error}</Aviso>

      {ordenes.length === 0 && !error ? (
        <Vacio
          icono={'\u{1F4E6}'}
          titulo="Todavía no compraste nada"
          accion={
            <Link to="/" className="boton">
              Ver el catálogo
            </Link>
          }
        >
          Cuando termines una compra te va a quedar registrada acá.
        </Vacio>
      ) : (
        <>
          <ul className="lista-ordenes">
            {ordenes.map((orden) => (
              <TarjetaOrden key={orden.id} orden={orden} />
            ))}
          </ul>

          <Paginador pagina={pagina} totalPaginas={totalPaginas} alCambiarPagina={setPagina} />
        </>
      )}
    </div>
  );
}

export default MisCompras;
