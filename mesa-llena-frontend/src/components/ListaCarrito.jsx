/* ==========================================================================
   ListaCarrito
   --------------------------------------------------------------------------
   La lista de productos del carrito: una LineaCarrito por cada ítem. Cambiar
   la cantidad o quitar no lo resuelve acá: se lo pasa a cada línea, que le
   avisa a la vista.
   ========================================================================== */

import LineaCarrito from './LineaCarrito';

function ListaCarrito({ items, ocupado, alCambiarCantidad, alQuitar }) {
  return (
    <ul className="carrito-lista panel">
      {items.map((item) => (
        <LineaCarrito
          key={item.id}
          item={item}
          alCambiarCantidad={alCambiarCantidad}
          alQuitar={alQuitar}
          ocupado={ocupado}
        />
      ))}
    </ul>
  );
}

export default ListaCarrito;
