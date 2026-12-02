/* ==========================================================================
   TablaOrden
   --------------------------------------------------------------------------
   El detalle de una compra: una fila por producto, con lo que se pagó por
   unidad, el descuento, la cantidad y el subtotal, y abajo el total.

   Cuidado con el precio que se muestra: la orden guarda unitPrice como el
   precio DE LISTA y el descuento aparte, así que mostrar unitPrice tal cual
   no cierra con el subtotal (54.999 x 2 no da 93.498,30). Lo que se pagó por
   unidad sale de dividir el subtotal por la cantidad, que además lo calculó
   el backend. El precio de lista queda tachado al lado.
   ========================================================================== */

import { Link } from 'react-router-dom';
import { precio } from '../formato';

function TablaOrden({ items, total }) {
  return (
    <div className="panel">
      <div className="tabla-scroll">
        <table>
          <thead>
            <tr>
              <th>Producto</th>
              <th className="numero">Precio unitario</th>
              <th className="numero">Descuento</th>
              <th className="numero">Cantidad</th>
              <th className="numero">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => {
              const pagadoPorUnidad = Number(item.subtotal) / item.quantity;

              return (
                <tr key={item.id}>
                  <td>
                    {/* El producto puede haber sido ocultado después de la
                        compra. El nombre quedó guardado en la orden, así que
                        la compra se sigue viendo bien igual. */}
                    <Link to={`/productos/${item.productId}`}>{item.productName}</Link>
                  </td>
                  <td className="numero">
                    {precio(pagadoPorUnidad)}
                    {item.discount > 0 && (
                      <>
                        <br />
                        <span className="precio-tachado">{precio(item.unitPrice)}</span>
                      </>
                    )}
                  </td>
                  <td className="numero">
                    {item.discount > 0 ? (
                      <span className="etiqueta etiqueta-oferta">-{item.discount}%</span>
                    ) : (
                      <span className="texto-gris">&mdash;</span>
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

      <div className="resumen-total" style={{ marginTop: '1rem' }}>
        <span>Total de la compra</span>
        <strong>{precio(total)}</strong>
      </div>
    </div>
  );
}

export default TablaOrden;
