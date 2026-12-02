/* ==========================================================================
   SelectorVista
   --------------------------------------------------------------------------
   Los dos botones para ver los juegos en grilla o en lista. Es solo de la
   pantalla: no cambia lo que se le pide al backend.
   ========================================================================== */

import Icono from './Icono';

function SelectorVista({ vista, alCambiar }) {
  return (
    <div className="selector-vista" role="group" aria-label="Cómo ver los juegos">
      <button
        type="button"
        className={vista === 'grilla' ? 'activo' : ''}
        onClick={() => alCambiar('grilla')}
        aria-pressed={vista === 'grilla'}
        aria-label="Ver en grilla"
      >
        <Icono nombre="grilla" />
      </button>
      <button
        type="button"
        className={vista === 'lista' ? 'activo' : ''}
        onClick={() => alCambiar('lista')}
        aria-pressed={vista === 'lista'}
        aria-label="Ver en lista"
      >
        <Icono nombre="lista" />
      </button>
    </div>
  );
}

export default SelectorVista;
