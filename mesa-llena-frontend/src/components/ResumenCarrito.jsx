/* ==========================================================================
   ResumenCarrito
   --------------------------------------------------------------------------
   El resumen al costado del carrito: las líneas, el total y el botón
   "Continuar al pago". El total viene calculado del backend.

   El checkout se hace en el paso siguiente, después de elegir cómo pagar:
   este botón solo avisa a la vista con alContinuar.
   ========================================================================== */

import Aviso from './Aviso';
import Icono from './Icono';
import LineasResumen from './LineasResumen';
import { precio } from '../formato';

function ResumenCarrito({ items, total, hayProblemaDeStock, ocupado, alContinuar }) {
  return (
    <aside className="carrito-resumen panel">
      <h2>Resumen</h2>

      <LineasResumen items={items} />

      <div className="resumen-total">
        <span>Total</span>
        <strong>{precio(total)}</strong>
      </div>

      {hayProblemaDeStock && (
        <Aviso tipo="error">
          Hay productos con más unidades de las que quedan en stock. Ajustá las cantidades para
          poder comprar.
        </Aviso>
      )}

      <button
        type="button"
        className="boton boton-coral boton-ancho"
        onClick={alContinuar}
        disabled={ocupado || hayProblemaDeStock}
      >
        Continuar al pago
        <Icono nombre="flecha" />
      </button>

      <p className="texto-chico texto-gris centrado" style={{ marginTop: '.75rem' }}>
        En el próximo paso elegís si pagás con crédito o débito, y en cuántas cuotas.
      </p>
    </aside>
  );
}

export default ResumenCarrito;
