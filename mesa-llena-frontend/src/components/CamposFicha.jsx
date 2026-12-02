/* ==========================================================================
   CamposFicha
   --------------------------------------------------------------------------
   La parte del formulario de productos con la ficha del juego: jugadores
   mínimo y máximo, duración, edad y cómo se juega. Es opcional: si queda
   vacía, el producto se publica igual y el detalle no muestra esos datos.

   Es un componente controlado: los valores, los errores y el cambio vienen
   de la vista FormularioProducto.
   ========================================================================== */

/** Los campos numéricos de la ficha, de a dos por fila. */
const FILAS = [
  [
    { nombre: 'minPlayers', etiqueta: 'Jugadores (mínimo)', minimo: 1 },
    { nombre: 'maxPlayers', etiqueta: 'Jugadores (máximo)', minimo: 1 },
  ],
  [
    { nombre: 'durationMinutes', etiqueta: 'Duración (minutos)', minimo: 1 },
    { nombre: 'minAge', etiqueta: 'Edad desde', minimo: 0 },
  ],
];

function CamposFicha({ datos, errores, alCambiar }) {
  return (
    <fieldset className="ficha-campos">
      <legend>
        Ficha del juego <span className="texto-gris">(opcional)</span>
      </legend>
      <p className="ayuda" style={{ marginTop: 0 }}>
        Es lo que se muestra en la página del juego: para cuántos es, cuánto dura y cómo se juega.
      </p>

      {FILAS.map((fila) => (
        <div className="fila-campos" key={fila[0].nombre}>
          {fila.map((campo) => (
            <div key={campo.nombre} className={`campo ${errores[campo.nombre] ? 'campo-invalido' : ''}`}>
              <label htmlFor={campo.nombre}>{campo.etiqueta}</label>
              <input
                id={campo.nombre}
                name={campo.nombre}
                type="number"
                min={campo.minimo}
                value={datos[campo.nombre]}
                onChange={alCambiar}
              />
              {errores[campo.nombre] && <p className="error-campo">{errores[campo.nombre]}</p>}
            </div>
          ))}
        </div>
      ))}

      <div className="campo">
        <label htmlFor="howToPlay">Cómo se juega</label>
        <textarea
          id="howToPlay"
          name="howToPlay"
          value={datos.howToPlay}
          onChange={alCambiar}
          placeholder="En tu turno... Gana el que..."
          style={{ minHeight: 140 }}
        />
        <p className="ayuda">Un par de párrafos explicando el turno y cómo se gana.</p>
      </div>
    </fieldset>
  );
}

export default CamposFicha;
