/* ==========================================================================
   SelectorCuotas
   --------------------------------------------------------------------------
   Las cuotas sin interés de la tarjeta de crédito: 1, 3, 6 o 12, las mismas
   que acepta el backend. Muestra cuánto sería cada cuota; el valor que queda
   en la orden lo calcula el backend.
   ========================================================================== */

import { precio } from '../formato';

const OPCIONES_CUOTAS = [1, 3, 6, 12];

function SelectorCuotas({ cuotas, total, alCambiar }) {
  return (
    <div className="campo">
      <label htmlFor="cuotas">Cuotas</label>
      <select id="cuotas" value={cuotas} onChange={(evento) => alCambiar(Number(evento.target.value))}>
        {OPCIONES_CUOTAS.map((n) => (
          <option key={n} value={n}>
            {n === 1 ? `1 pago de ${precio(total)}` : `${n} cuotas sin interés de ${precio(total / n)}`}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SelectorCuotas;
