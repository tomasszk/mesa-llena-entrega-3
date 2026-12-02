/* ==========================================================================
   EncabezadoResultados
   --------------------------------------------------------------------------
   La fila que va arriba de los juegos: cuántos se encontraron (y en qué
   categoría), el "Ordenar por" y el selector de grilla o lista.
   ========================================================================== */

import OrdenarPor from './OrdenarPor';
import SelectorVista from './SelectorVista';

function EncabezadoResultados({ total, cargando, categoria, orden, alOrdenar, vista, alCambiarVista }) {
  let titulo;
  if (cargando || total == null) titulo = 'Juegos';
  else if (total === 0) titulo = 'Ningún juego coincide con la búsqueda';
  else titulo = `${total} ${total === 1 ? 'juego encontrado' : 'juegos encontrados'}`;

  return (
    <div className="resultados-encabezado" id="resultados">
      <h2 className="resultados-titulo">
        {titulo}
        {categoria && <span className="resultados-categoria"> en {categoria}</span>}
      </h2>

      <div className="resultados-controles">
        <OrdenarPor orden={orden} alCambiar={alOrdenar} />
        <SelectorVista vista={vista} alCambiar={alCambiarVista} />
      </div>
    </div>
  );
}

export default EncabezadoResultados;
