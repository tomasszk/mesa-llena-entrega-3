/* ==========================================================================
   TarjetaOrden
   --------------------------------------------------------------------------
   Una compra en "Mis compras": el número, la fecha, cuántas unidades, con qué
   tarjeta se pagó, los primeros productos y el total. Toda la tarjeta es un
   link al detalle de esa compra.
   ========================================================================== */

import { Link } from 'react-router-dom';
import { fechaHora, precio } from '../formato';

function TarjetaOrden({ orden }) {
  // Cuántas unidades se llevó en total, que no es lo mismo que cuántos
  // productos distintos tiene la compra.
  const unidades = orden.items.reduce((suma, item) => suma + item.quantity, 0);

  return (
    <li>
      <Link to={`/mis-compras/${orden.id}`} className="orden panel">
        <div className="orden-datos">
          <div className="orden-encabezado">
            <h3 className="sin-margen">Compra #{orden.id}</h3>
            <span className="etiqueta etiqueta-confirmada">Confirmada</span>
          </div>

          <p className="texto-chico texto-gris sin-margen">
            {fechaHora(orden.date)} &middot; {unidades} {unidades === 1 ? 'unidad' : 'unidades'}
            {/* Las compras anteriores al pago no tienen tarjeta */}
            {orden.cardLast4 && (
              <>
                {' '}
                &middot; {orden.cardBrand === 'TARJETA' ? 'Tarjeta' : orden.cardBrand} terminada en{' '}
                {orden.cardLast4}
              </>
            )}
          </p>

          <ul className="orden-productos">
            {/* Los primeros tres nombres, como adelanto */}
            {orden.items.slice(0, 3).map((item) => (
              <li key={item.id}>
                {item.productName}
                {item.quantity > 1 && <span className="texto-gris"> x{item.quantity}</span>}
              </li>
            ))}
            {orden.items.length > 3 && <li className="texto-gris">y {orden.items.length - 3} más</li>}
          </ul>
        </div>

        <div className="orden-total">
          <span className="texto-chico texto-gris">Total</span>
          <strong>{precio(orden.total)}</strong>
          <span className="orden-ver">Ver detalle &rarr;</span>
        </div>
      </Link>
    </li>
  );
}

export default TarjetaOrden;
