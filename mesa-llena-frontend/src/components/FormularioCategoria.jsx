/* ==========================================================================
   FormularioCategoria
   --------------------------------------------------------------------------
   El formulario para crear una categoría nueva: un solo campo, el nombre.
   Es controlado: el texto y el envío los maneja la vista AdminCategorias,
   que es la que valida y despacha la creación.
   ========================================================================== */

function FormularioCategoria({ descripcion, enviando, alCambiar, alCrear }) {
  return (
    <form className="panel" onSubmit={alCrear} noValidate>
      <h2>Nueva categoría</h2>

      <div className="campo">
        <label htmlFor="descripcion">Nombre</label>
        <input
          id="descripcion"
          type="text"
          value={descripcion}
          onChange={(evento) => alCambiar(evento.target.value)}
          placeholder="Estrategia, Familiares, Party..."
        />
      </div>

      <button type="submit" className="boton boton-ancho" disabled={enviando || descripcion.trim() === ''}>
        {enviando ? 'Creando...' : 'Crear categoría'}
      </button>
    </form>
  );
}

export default FormularioCategoria;
