/* ==========================================================================
   ListaCategorias
   --------------------------------------------------------------------------
   Las categorías que ya existen, con su id. Mientras cargan muestra la
   carga, y si no hay ninguna, un aviso.
   ========================================================================== */

import Cargando from './Cargando';
import Vacio from './Vacio';

function ListaCategorias({ categorias, cargando }) {
  return (
    <div className="panel">
      <h2>
        Categorías existentes <span className="texto-gris texto-chico">({categorias.length})</span>
      </h2>

      {cargando ? (
        <Cargando texto="Cargando categorías..." />
      ) : categorias.length === 0 ? (
        <Vacio icono={'\u{1F3F7}'} titulo="Todavía no hay categorías">
          Creá la primera con el formulario de al lado.
        </Vacio>
      ) : (
        <ul className="lista-categorias">
          {categorias.map((categoria) => (
            <li key={categoria.id}>
              <span className="etiqueta etiqueta-categoria">{categoria.description}</span>
              <span className="texto-chico texto-gris">#{categoria.id}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ListaCategorias;
