/* ==========================================================================
   LineasResumen
   --------------------------------------------------------------------------
   La lista corta "producto x cantidad ... subtotal" de los resúmenes. La usan
   el resumen del carrito y el del pago, así no está escrita dos veces.
   ========================================================================== */

import { precio } from '../formato';

function LineasResumen({ items }) {
  return (
    <ul className="resumen-lineas">
      {items.map((item) => (
        <li key={item.id}>
          <span className="texto-chico">
            {item.productName}
            <span className="texto-gris"> x{item.quantity}</span>
          </span>
          <span className="texto-chico numero">{precio(item.subtotal)}</span>
        </li>
      ))}
    </ul>
  );
}

export default LineasResumen;
