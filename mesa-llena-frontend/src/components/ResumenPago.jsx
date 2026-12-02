/* ==========================================================================
   ResumenPago
   --------------------------------------------------------------------------
   El resumen de la compra al costado del pago: cada línea con su subtotal,
   el total y, si eligió cuotas, cuánto es cada una. El total lo calculó el
   backend: acá solo se muestra.
   ========================================================================== */

import LineasResumen from './LineasResumen';
import { precio } from '../formato';

function ResumenPago({ items, total, cuotas }) {
  return (
    <aside className="carrito-resumen panel">
      <h2>Tu compra</h2>

      <LineasResumen items={items} />

      <div className="resumen-total">
        <span>Total</span>
        <strong>{precio(total)}</strong>
      </div>

      {cuotas > 1 && (
        <p className="texto-chico texto-gris sin-margen" style={{ textAlign: 'right' }}>
          {cuotas} cuotas sin interés de {precio(total / cuotas)}
        </p>
      )}
    </aside>
  );
}

export default ResumenPago;
