/* ==========================================================================
   FiltroBusqueda
   --------------------------------------------------------------------------
   El filtro por texto: busca en el nombre y la descripción de los juegos.
   Es un input controlado: el valor y el cambio vienen de Filtros, que junta
   todos los filtros antes de mandarlos.
   ========================================================================== */

import Icono from './Icono';

function FiltroBusqueda({ valor, alCambiar }) {
  return (
    <div className="filtros-bloque filtro-busqueda">
      <label htmlFor="search" className="filtros-titulo">
        <Icono nombre="buscar" />
        Buscá tu juego
      </label>
      <div className="campo-con-icono">
        <Icono nombre="buscar" tamanio={17} />
        <input
          id="search"
          name="search"
          type="search"
          placeholder="Nombre o descripción (ej. Catan, cartas, estrategia...)"
          value={valor}
          onChange={alCambiar}
        />
      </div>
    </div>
  );
}

export default FiltroBusqueda;
