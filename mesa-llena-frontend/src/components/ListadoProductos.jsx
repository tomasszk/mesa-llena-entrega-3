/* ==========================================================================
   ListadoProductos
   --------------------------------------------------------------------------
   El listado de juegos del catálogo. Tiene tres estados:
   - cargando:    tarjetas "fantasma" (TarjetaEsqueleto) mientras llega la
                  respuesta, así no aparece un "no hay resultados" falso;
   - vacío:       el aviso de que no hay juegos con esos filtros;
   - con juegos:  una TarjetaProducto por cada juego.

   El listado no sabe cómo se agrega al carrito: recibe alAgregar por props y
   se lo pasa a cada tarjeta. Cada TarjetaProducto representa UN producto.
   ========================================================================== */

import TarjetaEsqueleto from './TarjetaEsqueleto';
import TarjetaProducto from './TarjetaProducto';
import Vacio from './Vacio';

/** Cuántas tarjetas "fantasma" mostramos mientras carga. */
const ESQUELETOS = 8;

function ListadoProductos({ productos, cargando, vista, alAgregar, agregandoId, motivoNoPuedeComprar }) {
  const clase = `grilla-productos ${vista === 'lista' ? 'en-lista' : ''}`;

  if (cargando) {
    return (
      <div className={clase} aria-busy="true">
        <span className="solo-lector">Buscando juegos...</span>
        {Array.from({ length: ESQUELETOS }, (_, i) => (
          <TarjetaEsqueleto key={i} />
        ))}
      </div>
    );
  }

  if (productos.length === 0) {
    return (
      <Vacio icono={'\u{1F50D}'} titulo="No encontramos juegos con esos filtros">
        Probá con otra categoría, ampliá el rango de precios o limpiá la búsqueda.
      </Vacio>
    );
  }

  return (
    <div className={clase}>
      {productos.map((producto, indice) => (
        <TarjetaProducto
          key={producto.id}
          indice={indice}
          producto={producto}
          alAgregar={alAgregar}
          motivoNoPuedeComprar={motivoNoPuedeComprar}
          agregando={agregandoId === producto.id}
        />
      ))}
    </div>
  );
}

export default ListadoProductos;
