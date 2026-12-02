/* ==========================================================================
   ComoSeJuega
   --------------------------------------------------------------------------
   La explicación de cómo se juega, abajo del detalle. Si el producto no la
   tiene cargada, no se muestra nada.
   ========================================================================== */

function ComoSeJuega({ texto }) {
  if (!texto) return null;

  return (
    <section className="como-se-juega">
      <div className="como-se-juega-marca" aria-hidden="true">
        {'⚄'}
      </div>
      <div>
        <h2>Cómo se juega</h2>
        <p>{texto}</p>
      </div>
    </section>
  );
}

export default ComoSeJuega;
