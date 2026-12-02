/* ==========================================================================
   FilaProducto
   --------------------------------------------------------------------------
   Un producto en la tabla de la tienda: la foto, el nombre, la categoría,
   los precios, el descuento y el stock (que se editan ahí mismo con
   CeldaEditable), y las acciones: Editar y el ojito (BotonOjo).

   Los productos ocultos siguen en la tabla, en gris, para poder volver a
   mostrarlos. Mientras están ocultos no se pueden editar: el backend solo
   modifica productos visibles.

   La fila no habla con el backend: avisa cada acción a la vista con las
   funciones que recibe por props.
   ========================================================================== */

import { Link } from 'react-router-dom';
import BotonOjo from './BotonOjo';
import CeldaEditable from './CeldaEditable';
import { precio, primeraImagen } from '../formato';

function FilaProducto({ producto, edicion, ocupado, alEmpezarEdicion, alCambiarEdicion, alGuardarEdicion, alCancelarEdicion, alAlternarVisibilidad }) {
  const imagen = primeraImagen(producto);
  const visible = producto.active;

  /** Las props que comparten las dos celdas editables (stock y descuento). */
  const celda = (campo) => ({
    editando: edicion?.id === producto.id && edicion.campo === campo,
    valor: edicion?.valor ?? '',
    habilitada: visible,
    ocupado,
    alEmpezar: () => alEmpezarEdicion(producto, campo),
    alCambiar: alCambiarEdicion,
    alGuardar: alGuardarEdicion,
    alCancelar: alCancelarEdicion,
  });

  return (
    <tr className={visible ? undefined : 'fila-oculta'}>
      <td>
        <div className="miniatura-tabla">
          {imagen ? (
            <img src={imagen} alt="" />
          ) : (
            <div className="imagen-faltante" aria-hidden="true">
              {'\u{1F3B2}'}
            </div>
          )}
        </div>
      </td>

      <td>
        {/* Oculto no tiene página pública: el detalle daría 404 */}
        {visible ? (
          <Link to={`/productos/${producto.id}`}>
            <strong>{producto.name}</strong>
          </Link>
        ) : (
          <strong>{producto.name}</strong>
        )}
        <br />
        <span className="texto-chico texto-gris">#{producto.id}</span>
        {!visible && <span className="etiqueta etiqueta-oculto">Oculto</span>}
      </td>

      <td>
        <span className="etiqueta etiqueta-categoria">{producto.categoryDescription}</span>
      </td>

      <td className="numero">{precio(producto.price)}</td>

      <CeldaEditable {...celda('discount')} maximo={100} titulo="Editar el descuento">
        {producto.discount > 0 ? `${producto.discount}%` : 'sin descuento'}
      </CeldaEditable>

      <td className="numero">
        <strong>{precio(producto.finalPrice)}</strong>
      </td>

      <CeldaEditable {...celda('stock')} titulo="Editar el stock">
        {producto.stock === 0 ? <span className="etiqueta etiqueta-agotado">Agotado</span> : producto.stock}
      </CeldaEditable>

      <td>
        <div className="celda-acciones acciones-producto">
          {visible ? (
            <Link to={`/admin/productos/${producto.id}/editar`} className="boton boton-borde boton-chico">
              Editar
            </Link>
          ) : (
            <button type="button" className="boton boton-borde boton-chico" disabled title="Mostralo para poder editarlo">
              Editar
            </button>
          )}

          <BotonOjo
            visible={visible}
            nombre={producto.name}
            ocupado={ocupado}
            alAlternar={() => alAlternarVisibilidad(producto)}
          />
        </div>
      </td>
    </tr>
  );
}

export default FilaProducto;
