/* ==========================================================================
   CompraProducto
   --------------------------------------------------------------------------
   La caja de compra del detalle de un juego: el precio (con el descuento),
   la cantidad, el botón "Agregar al carrito" y el aviso de stock.

   La cantidad elegida es estado de este componente. Agregar al carrito no
   lo resuelve acá: avisa a la vista con alAgregar(cantidad), y la vista
   despacha la acción. La vista lo monta con key={producto.id}, así al pasar
   a otro juego la cantidad vuelve a 1.
   ========================================================================== */

import { useState } from 'react';
import { precio } from '../formato';

function CompraProducto({ producto, usuario, agregando, alAgregar }) {
  const [cantidad, setCantidad] = useState(1);

  const agotado = !producto.available;
  const tieneDescuento = producto.discount > 0;
  const puedeComprar = usuario?.role === 'USER';

  // Cuánto puede llevar como máximo: el stock, pero nunca menos de 1 para que
  // el <select> no quede vacío. Y hasta 10, para no armar una lista eterna.
  const maximo = Math.min(Math.max(producto.stock, 1), 10);

  let nota;
  if (agotado) nota = 'Por ahora no hay unidades. Volvé a mirar en unos días.';
  else if (producto.stock <= 5)
    nota = `Últimas ${producto.stock} ${producto.stock === 1 ? 'unidad' : 'unidades'}`;
  else nota = `${producto.stock} unidades disponibles`;

  return (
    <div className="juego-compra">
      <div className="juego-precio">
        <strong>{precio(producto.finalPrice)}</strong>
        {tieneDescuento && (
          <span className="juego-precio-viejo">
            <span className="precio-tachado">{precio(producto.price)}</span>
            <span className="juego-ahorro">
              Ahorras {precio(Number(producto.price) - Number(producto.finalPrice))}
            </span>
          </span>
        )}
      </div>

      <div className="juego-acciones">
        <div className="campo" style={{ marginBottom: 0 }}>
          <label htmlFor="cantidad">Cantidad</label>
          <select
            id="cantidad"
            value={cantidad}
            onChange={(evento) => setCantidad(Number(evento.target.value))}
            disabled={agotado}
          >
            {Array.from({ length: maximo }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          className="boton boton-comprar"
          onClick={() => alAgregar(cantidad)}
          disabled={agotado || agregando}
        >
          {agotado ? 'Sin stock' : agregando ? 'Agregando...' : 'Agregar al carrito'}
        </button>
      </div>

      <p className="juego-nota">
        {nota}
        {!puedeComprar &&
          !agotado &&
          (usuario ? ' · la cuenta de la tienda no compra' : ' · vas a necesitar una cuenta')}
      </p>
    </div>
  );
}

export default CompraProducto;
