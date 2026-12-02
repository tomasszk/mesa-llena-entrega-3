/* ==========================================================================
   JuegosRelacionados
   --------------------------------------------------------------------------
   "Más de <categoría>": otros juegos de la misma categoría, al final del
   detalle, cada uno con una TarjetaChica. Si no hay otros, no se muestra.
   ========================================================================== */

import TarjetaChica from './TarjetaChica';

function JuegosRelacionados({ categoria, juegos }) {
  if (juegos.length === 0) return null;

  return (
    <section className="relacionados">
      <h2>Más de {categoria}</h2>

      <div className="grilla-chica">
        {juegos.map((juego) => (
          <TarjetaChica key={juego.id} producto={juego} />
        ))}
      </div>
    </section>
  );
}

export default JuegosRelacionados;
