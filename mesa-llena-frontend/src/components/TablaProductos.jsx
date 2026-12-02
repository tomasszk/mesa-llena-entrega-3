/* ==========================================================================
   TablaProductos
   --------------------------------------------------------------------------
   La tabla de productos del panel de la tienda: el encabezado y una
   FilaProducto por cada producto, visible u oculto. Las acciones las pasa
   tal cual a cada fila; la tabla no hace nada por su cuenta.
   ========================================================================== */

import FilaProducto from './FilaProducto';

function TablaProductos({ productos, ...accionesDeFila }) {
  return (
    <div className="panel">
      <div className="tabla-scroll">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Producto</th>
              <th>Categoría</th>
              <th className="numero">Precio</th>
              <th className="numero">Descuento</th>
              <th className="numero">Precio final</th>
              <th className="numero">Stock</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {productos.map((producto) => (
              <FilaProducto key={producto.id} producto={producto} {...accionesDeFila} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TablaProductos;
