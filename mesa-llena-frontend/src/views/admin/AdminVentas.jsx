/* ==========================================================================
   Panel de la tienda: ventas
   --------------------------------------------------------------------------
   Todas las compras que hicieron los compradores en Mesa Llena, de la más
   nueva a la más vieja: número de pedido, fecha, quién compró, con qué pagó,
   el total y el detalle de productos.

   Sale de GET /orders, que es solo del ADMIN (el comprador ve únicamente las
   suyas, en "Mis compras"). Las ventas viven en el ordenesSlice, igual que el
   historial del comprador; la página que se está mirando es solo de esta
   pantalla y queda en useState.

   Los montos vienen del backend tal cual: el frontend no suma precios.
   ========================================================================== */

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Aviso from '../../components/Aviso';
import Cargando from '../../components/Cargando';
import Paginador from '../../components/Paginador';
import Vacio from '../../components/Vacio';
import { fechaHora, precio } from '../../formato';
import { cargarVentas } from '../../store/ordenesSlice';

const POR_PAGINA = 10;

function AdminVentas() {
  const {
    ventas,
    totalPaginasVentas: totalPaginas,
    totalVentas,
    cargaronVentas,
    cargandoVentas,
    errorVentas: error,
  } = useSelector((state) => state.ordenes);
  const dispatch = useDispatch();

  const [pagina, setPagina] = useState(0);

  // Mientras no llegó la primera página mostramos la carga, no un "todavía no
  // hay ventas" que todavía no sabemos si es cierto.
  const cargando = cargandoVentas || (!cargaronVentas && !error);

  useEffect(() => {
    // Si se cambia de página rápido o se cierra la pantalla, la limpieza
    // cancela el pedido viejo.
    const pedido = dispatch(cargarVentas({ page: pagina, size: POR_PAGINA }));
    return () => pedido.abort();
  }, [dispatch, pagina]);

  function cambiarPagina(paginaNueva) {
    setPagina(paginaNueva);
    // Subimos la pantalla, si no queda mirando el medio de la lista nueva.
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="contenedor">
      <div className="encabezado-pagina">
        <div>
          <h1>Ventas</h1>
          <p>
            {cargaronVentas
              ? `${totalVentas} ${totalVentas === 1 ? 'compra hecha' : 'compras hechas'} en Mesa Llena, de la más nueva a la más vieja.`
              : 'Las compras que hicieron los compradores en Mesa Llena.'}
          </p>
        </div>
      </div>

      <Aviso tipo="error">{error}</Aviso>

      {cargando ? (
        <Cargando texto="Buscando las ventas..." />
      ) : ventas.length === 0 ? (
        !error && (
          <Vacio
            icono={'\u{1F9FE}'}
            titulo="Todavía no hay ventas"
            accion={
              <Link to="/admin/productos" className="boton">
                Ver los productos
              </Link>
            }
          >
            Cuando un comprador termine una compra, va a aparecer acá.
          </Vacio>
        )
      ) : (
        <>
          <ul className="lista-ventas">
            {ventas.map((venta) => {
              // Cuántas unidades se llevó en total, que no es lo mismo que
              // cuántos productos distintos tiene la compra.
              const unidades = venta.items.reduce((suma, item) => suma + item.quantity, 0);

              return (
                <li key={venta.id} className="venta panel">
                  <div className="venta-encabezado">
                    <div>
                      <div className="orden-encabezado">
                        <h3 className="sin-margen">Pedido #{venta.id}</h3>
                        <span className="etiqueta etiqueta-confirmada">Pagado</span>
                      </div>

                      <p className="texto-chico texto-gris sin-margen">
                        {fechaHora(venta.date)} &middot; {unidades}{' '}
                        {unidades === 1 ? 'unidad' : 'unidades'}
                        {/* Las compras anteriores al pago no tienen tarjeta */}
                        {venta.cardLast4 && (
                          <>
                            {' '}
                            &middot; {venta.cardBrand === 'TARJETA' ? 'Tarjeta' : venta.cardBrand}{' '}
                            terminada en {venta.cardLast4}
                            {venta.installments > 1 && ` en ${venta.installments} cuotas`}
                          </>
                        )}
                      </p>
                    </div>

                    <div className="venta-comprador">
                      <span className="texto-chico texto-gris">Comprador</span>
                      <strong>{venta.buyerName}</strong>
                      <span className="texto-chico">{venta.buyerEmail}</span>
                    </div>

                    <div className="orden-total">
                      <span className="texto-chico texto-gris">Total</span>
                      <strong>{precio(venta.total)}</strong>
                    </div>
                  </div>

                  {/* El detalle de productos, con los precios del momento de la compra */}
                  <div className="tabla-scroll">
                    <table className="venta-detalle">
                      <thead>
                        <tr>
                          <th>Producto</th>
                          <th className="numero">Precio unitario</th>
                          <th className="numero">Cantidad</th>
                          <th className="numero">Subtotal</th>
                        </tr>
                      </thead>
                      <tbody>
                        {venta.items.map((item) => {
                          // La orden guarda el precio de lista y el descuento
                          // aparte: lo que se pagó por unidad sale del subtotal
                          // que calculó el backend (igual que en el comprobante).
                          const pagadoPorUnidad = Number(item.subtotal) / item.quantity;

                          return (
                            <tr key={item.id}>
                              {/* Sin link: el producto puede estar dado de baja.
                                  El nombre quedó guardado en la orden. */}
                              <td>{item.productName}</td>
                              <td className="numero">
                                {precio(pagadoPorUnidad)}
                                {item.discount > 0 && (
                                  <>
                                    {' '}
                                    <span className="precio-tachado">{precio(item.unitPrice)}</span>
                                  </>
                                )}
                              </td>
                              <td className="numero">{item.quantity}</td>
                              <td className="numero">
                                <strong>{precio(item.subtotal)}</strong>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </li>
              );
            })}
          </ul>

          <Paginador pagina={pagina} totalPaginas={totalPaginas} alCambiarPagina={cambiarPagina} />
        </>
      )}
    </div>
  );
}

export default AdminVentas;
