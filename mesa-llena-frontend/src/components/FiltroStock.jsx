/* ==========================================================================
   FiltroStock
   --------------------------------------------------------------------------
   El filtro de disponibilidad: "Solo con stock". Es un checkbox común con
   aspecto de interruptor: sigue siendo un input controlado por el estado, no
   lo dibujamos tocando el DOM.
   ========================================================================== */

import Icono from './Icono';

function FiltroStock({ activo, alCambiar }) {
  return (
    <label className="interruptor">
      <Icono nombre="caja" />
      Solo con stock
      <input
        name="onlyAvailable"
        type="checkbox"
        role="switch"
        checked={activo}
        onChange={alCambiar}
      />
      <span className="interruptor-pista" aria-hidden="true" />
    </label>
  );
}

export default FiltroStock;
