/* ==========================================================================
   TarjetaVenta
   --------------------------------------------------------------------------
   Una venta en el panel de la tienda: número de pedido, fecha, con qué se
   pagó, quién compró, el total y el detalle de productos con los precios del
   momento de la compra.
   ========================================================================== */

import { fechaHora, precio } from '../formato';

function TarjetaVenta({ venta }) {
  // Cuántas unidades se llevó en total, que no es lo mismo que cuántos
  // productos distintos tiene la compra.
  const unidades = venta.items.reduce((suma, item) => suma + item.quantity, 0);

  return (
    <li className="venta panel">
      <div className="venta-encabezado">
        <div>
          <div className="orden-encabezado">
            <h3 className="sin-margen">Pedido #{venta.id}</h3>
            <span className="etiqueta etiqueta-confirmada">Pagado</span>
          </div>

          <p className="texto-chico texto-gris sin-margen">
            {fechaHora(venta.date)} &middot; {unidades} {unidades === 1 ? 'unidad' : 'unidades'}
            {/* Las compras anteriores al pago no tienen tarjeta */}
            {venta.cardLast4 && (
              <>
                {' '}
                &middot; {venta.cardBrand === 'TARJETA' ? 'Tarjeta' : venta.cardBrand} terminada en{' '}
                {venta.cardLast4}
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
              // La orden guarda el precio de lista y el descuento aparte: lo
              // que se pagó por unidad sale del subtotal que calculó el backend.
              const pagadoPorUnidad = Number(item.subtotal) / item.quantity;

              return (
                <tr key={item.id}>
                  {/* Sin link: el producto puede estar oculto. El nombre quedó
                      guardado en la orden. */}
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
}

export default TarjetaVenta;
