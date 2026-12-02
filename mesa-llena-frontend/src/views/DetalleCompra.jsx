/* ==========================================================================
   Detalle de una compra
   --------------------------------------------------------------------------
   Sirve para dos cosas: es el comprobante que se ve apenas termina el
   checkout, y es el detalle al que se entra después desde "Mis compras".

   Los precios que se muestran acá son los que tenía el producto EN EL MOMENTO
   de la compra, no los de hoy. El backend los congela en el OrderItem cuando
   se hace el checkout, justamente para que una orden vieja no cambie de total
   si mañana cambiamos el precio del juego.

   La orden viene del ordenesSlice. Si venimos de pagar, ya está en el store
   (el thunk "pagar" la deja como orden actual) y el comprobante aparece al
   instante; igual se vuelve a pedir al backend para mostrar lo guardado.

   El cartel verde de "pago aprobado" aparece solo cuando venimos del pago.
   Eso lo sabemos por el state que nos manda la vista de Pago al navegar hasta
   acá: si alguien entra a esta dirección más tarde, no hay state y el cartel
   no se muestra.

   La vista coordina y los componentes dibujan:
     ComprobanteExito   el cartel de "¡Pago aprobado!"
     TablaOrden         los productos, con lo que se pagó, y el total
     DatosPago          cómo se pagó (tarjeta, cuotas y código)
   ========================================================================== */

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation, useParams } from 'react-router-dom';
import Aviso from '../components/Aviso';
import Cargando from '../components/Cargando';
import ComprobanteExito from '../components/ComprobanteExito';
import DatosPago from '../components/DatosPago';
import PasosCompra from '../components/PasosCompra';
import TablaOrden from '../components/TablaOrden';
import { fechaHora } from '../formato';
import { buscarOrden, cargarOrden } from '../store/ordenesSlice';

function DetalleCompra() {
  const { id } = useParams();
  const ubicacion = useLocation();

  const recienComprada = ubicacion.state?.recienComprada === true;

  const { cargandoActual, errorActual: error } = useSelector((state) => state.ordenes);
  const dispatch = useDispatch();

  // La orden de esta dirección, si el store ya la tiene: la que se acaba de
  // pagar o una de la página de "Mis compras". Puede haber otra orden en el
  // store (la que se miró antes): buscarOrden solo devuelve la de este id.
  const orden = useSelector((state) => buscarOrden(state.ordenes, id));

  // Si ya la tenemos, el condition de cargarOrden ni siquiera la pide.
  useEffect(() => {
    const pedido = dispatch(cargarOrden(id));
    return () => pedido.abort();
  }, [dispatch, id]);

  if (!orden && (cargandoActual || !error)) {
    return (
      <div className="contenedor">
        <Cargando texto="Buscando la compra..." />
      </div>
    );
  }

  if (!orden) {
    return (
      <div className="contenedor">
        {/* Si la orden es de otra persona el backend responde 404, no 403: así
            no le confirma a nadie que esa compra existe. */}
        <Aviso tipo="error">{error || 'No encontramos esta compra.'}</Aviso>
        <Link to="/mis-compras" className="boton">
          Volver a mis compras
        </Link>
      </div>
    );
  }

  // Cuántas unidades se compraron en total (no cuántas líneas).
  const unidades = orden.items.reduce((suma, item) => suma + item.quantity, 0);

  return (
    <div className="contenedor">
      <nav className="migas">
        <Link to="/mis-compras">Mis compras</Link>
        <span aria-hidden="true">/</span>
        <span className="texto-gris">Compra #{orden.id}</span>
      </nav>

      {recienComprada && (
        <>
          <PasosCompra actual={3} />
          <ComprobanteExito />
        </>
      )}

      <div className="encabezado-pagina">
        <div>
          <h1>Compra #{orden.id}</h1>
          <p>
            {fechaHora(orden.date)} &middot; {unidades}{' '}
            {unidades === 1 ? 'unidad' : 'unidades'}
          </p>
        </div>

        <Link to="/" className="boton boton-borde">
          Seguir comprando
        </Link>
      </div>

      <TablaOrden items={orden.items} total={orden.total} />

      <DatosPago orden={orden} />
    </div>
  );
}

export default DetalleCompra;
