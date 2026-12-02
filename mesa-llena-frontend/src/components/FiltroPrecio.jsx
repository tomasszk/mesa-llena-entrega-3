/* ==========================================================================
   FiltroPrecio
   --------------------------------------------------------------------------
   El filtro por rango de precio: "desde" y "hasta". Los dos son opcionales;
   el backend ignora el que llega vacío.
   ========================================================================== */

import Icono from './Icono';

function FiltroPrecio({ minimo, maximo, alCambiar }) {
  return (
    <fieldset className="filtros-bloque filtros-precio">
      <legend className="filtros-titulo">
        <Icono nombre="precio" />
        Precio
      </legend>
      <div className="filtros-precio-campos">
        <label className="campo-flotante">
          <span>Desde</span>
          <input
            name="minPrice"
            type="number"
            min="0"
            step="0.01"
            placeholder="$ 0"
            value={minimo}
            onChange={alCambiar}
          />
        </label>
        <label className="campo-flotante">
          <span>Hasta</span>
          <input
            name="maxPrice"
            type="number"
            min="0"
            step="0.01"
            placeholder="Sin límite"
            value={maximo}
            onChange={alCambiar}
          />
        </label>
      </div>
    </fieldset>
  );
}

export default FiltroPrecio;
