/* ==========================================================================
   CamposProducto
   --------------------------------------------------------------------------
   Los datos principales del formulario de productos: nombre, descripción,
   categoría, precio de lista, stock y descuento. Debajo del descuento
   muestra a cuánto se publicaría, para que la tienda lo vea sin guardar.

   Es un componente controlado: los valores, los errores, las categorías y
   el cambio vienen de la vista FormularioProducto, que es la que valida y
   guarda.
   ========================================================================== */

import { precio } from '../formato';

function CamposProducto({ datos, errores, categorias, alCambiar }) {
  const claseCampo = (campo) => `campo ${errores[campo] ? 'campo-invalido' : ''}`;

  // Cuánto saldría con el descuento puesto. Es la misma cuenta que hace
  // getFinalPrice() en el backend.
  const precioFinal =
    datos.price !== '' && Number(datos.price) > 0
      ? (Number(datos.price) * (100 - Number(datos.discount || 0))) / 100
      : null;

  return (
    <>
      <div className={claseCampo('name')}>
        <label htmlFor="name">Nombre del juego</label>
        <input id="name" name="name" type="text" value={datos.name} onChange={alCambiar} placeholder="Catan" />
        {errores.name && <p className="error-campo">{errores.name}</p>}
      </div>

      <div className={claseCampo('description')}>
        <label htmlFor="description">Descripción</label>
        <textarea
          id="description"
          name="description"
          value={datos.description}
          onChange={alCambiar}
          placeholder="De qué se trata, para cuántos jugadores, cuánto dura una partida..."
        />
        {errores.description && <p className="error-campo">{errores.description}</p>}
      </div>

      <div className={claseCampo('categoryId')}>
        <label htmlFor="categoryId">Categoría</label>
        <select id="categoryId" name="categoryId" value={datos.categoryId} onChange={alCambiar}>
          <option value="">Elegí una categoría</option>
          {categorias.map((categoria) => (
            <option key={categoria.id} value={categoria.id}>
              {categoria.description}
            </option>
          ))}
        </select>
        {errores.categoryId && <p className="error-campo">{errores.categoryId}</p>}
      </div>

      <div className="fila-campos">
        <div className={claseCampo('price')}>
          <label htmlFor="price">Precio de lista</label>
          <input
            id="price"
            name="price"
            type="number"
            min="0.01"
            step="0.01"
            value={datos.price}
            onChange={alCambiar}
            placeholder="0.00"
          />
          {errores.price && <p className="error-campo">{errores.price}</p>}
        </div>

        <div className={claseCampo('stock')}>
          <label htmlFor="stock">Stock</label>
          <input
            id="stock"
            name="stock"
            type="number"
            min="0"
            step="1"
            value={datos.stock}
            onChange={alCambiar}
            placeholder="0"
          />
          {errores.stock ? (
            <p className="error-campo">{errores.stock}</p>
          ) : (
            <p className="ayuda">Con stock 0 el juego aparece como agotado</p>
          )}
        </div>
      </div>

      <div className={claseCampo('discount')}>
        <label htmlFor="discount">Descuento (%)</label>
        <input
          id="discount"
          name="discount"
          type="number"
          min="0"
          max="100"
          step="1"
          value={datos.discount}
          onChange={alCambiar}
        />
        {errores.discount ? (
          <p className="error-campo">{errores.discount}</p>
        ) : (
          precioFinal != null && (
            <p className="ayuda">
              Se publica a <strong>{precio(precioFinal)}</strong>
              {Number(datos.discount) > 0 && ` (${datos.discount}% menos)`}
            </p>
          )
        )}
      </div>
    </>
  );
}

export default CamposProducto;
