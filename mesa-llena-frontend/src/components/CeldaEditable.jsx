/* ==========================================================================
   CeldaEditable
   --------------------------------------------------------------------------
   Una celda de la tabla de productos que se edita ahí mismo (el stock y el
   descuento). Tiene dos modos:
   - mostrando: un botón con el valor; al tocarlo, avisa con alEmpezar;
   - editando:  un input con ✓ para guardar y ✕ para cancelar.

   No guarda nada por su cuenta: el valor que se está escribiendo y el
   guardado los maneja la vista, que es la que habla con el backend.
   ========================================================================== */

function CeldaEditable({
  editando,
  valor,
  maximo,
  habilitada,
  titulo,
  ocupado,
  alEmpezar,
  alCambiar,
  alGuardar,
  alCancelar,
  children,
}) {
  return (
    <td className="numero">
      {editando ? (
        <div className="edicion-celda">
          <input
            type="number"
            min="0"
            max={maximo}
            value={valor}
            onChange={(evento) => alCambiar(evento.target.value)}
            onFocus={(evento) => evento.target.select()}
            autoFocus
          />
          <button
            type="button"
            className="boton boton-secundario boton-chico"
            onClick={alGuardar}
            disabled={ocupado}
          >
            {'✓'}
          </button>
          <button
            type="button"
            className="boton boton-borde boton-chico"
            onClick={alCancelar}
            disabled={ocupado}
          >
            {'✕'}
          </button>
        </div>
      ) : (
        <button
          type="button"
          className="boton-texto"
          onClick={alEmpezar}
          disabled={!habilitada}
          title={habilitada ? titulo : 'Mostralo para poder editarlo'}
        >
          {children}
        </button>
      )}
    </td>
  );
}

export default CeldaEditable;
