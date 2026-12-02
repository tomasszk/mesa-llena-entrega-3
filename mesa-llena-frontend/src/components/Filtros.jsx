/* ==========================================================================
   Filtros (la barra de filtros del catálogo)
   --------------------------------------------------------------------------
   Junto con FiltroCategorias cubre el punto "Búsqueda y filtrado de
   productos por categoría, precio, etc." del enunciado.

   Esta barra no dibuja cada filtro: los arma con un componente por filtro,
   cada uno con una sola responsabilidad:
   - FiltroBusqueda: el texto a buscar.
   - FiltroPrecio:   el rango de precios.
   - FiltroStock:    "solo con stock".
   Lo que hace la barra es juntar lo que se va escribiendo (el borrador) y,
   recién cuando el usuario aprieta "Buscar", avisarle a la vista. Así no
   mandamos una request por cada letra.

   El filtrado lo hace el BACKEND, no el frontend: la vista manda estos
   valores a GET /products, que los traduce a la consulta de JPA.
   ========================================================================== */

import { useState } from 'react';
import FiltroBusqueda from './FiltroBusqueda';
import FiltroPrecio from './FiltroPrecio';
import FiltroStock from './FiltroStock';
import Icono from './Icono';

const FILTROS_VACIOS = {
  search: '',
  minPrice: '',
  maxPrice: '',
  onlyAvailable: false,
};

function Filtros({ alAplicar, cargando }) {
  const [borrador, setBorrador] = useState(FILTROS_VACIOS);

  /**
   * Un solo handler para todos los filtros: usa el atributo name del input
   * para saber qué parte del borrador tiene que cambiar. Se lo pasamos por
   * props a cada filtro.
   */
  function alCambiar(evento) {
    const { name, value, type, checked } = evento.target;
    setBorrador({ ...borrador, [name]: type === 'checkbox' ? checked : value });
  }

  function buscar(evento) {
    // Sin esto el navegador recarga la página entera al mandar el formulario
    // y perdemos todo el estado de React.
    evento.preventDefault();

    // Si el usuario puso un mínimo mayor que el máximo, los damos vuelta en
    // lugar de devolverle una lista vacía sin explicación.
    const { minPrice: min, maxPrice: max } = borrador;
    const alReves = min !== '' && max !== '' && Number(min) > Number(max);

    alAplicar(alReves ? { ...borrador, minPrice: max, maxPrice: min } : borrador);
  }

  function limpiar() {
    setBorrador(FILTROS_VACIOS);
    alAplicar(FILTROS_VACIOS);
  }

  const hayFiltros =
    borrador.search !== '' ||
    borrador.minPrice !== '' ||
    borrador.maxPrice !== '' ||
    borrador.onlyAvailable;

  return (
    <form className="filtros panel" onSubmit={buscar}>
      <FiltroBusqueda valor={borrador.search} alCambiar={alCambiar} />

      <FiltroPrecio minimo={borrador.minPrice} maximo={borrador.maxPrice} alCambiar={alCambiar} />

      <div className="filtros-bloque filtros-acciones">
        <FiltroStock activo={borrador.onlyAvailable} alCambiar={alCambiar} />

        <div className="filtros-botones">
          {hayFiltros && (
            <button type="button" className="boton boton-borde" onClick={limpiar}>
              Limpiar
            </button>
          )}
          <button type="submit" className="boton boton-grande" disabled={cargando}>
            <Icono nombre="buscar" />
            {cargando ? 'Buscando...' : 'Buscar'}
          </button>
        </div>
      </div>
    </form>
  );
}

export default Filtros;
