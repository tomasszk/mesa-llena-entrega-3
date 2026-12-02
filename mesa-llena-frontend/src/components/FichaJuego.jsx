/* ==========================================================================
   FichaJuego
   --------------------------------------------------------------------------
   Los datos del juego: para cuántos jugadores es, cuánto dura, desde qué
   edad y de qué tipo es. Cada dato se muestra solo si el producto lo tiene
   cargado, así un producto sin ficha no deja huecos raros en la pantalla.
   ========================================================================== */

function FichaJuego({ producto }) {
  const ficha = [];

  if (producto.minPlayers && producto.maxPlayers) {
    ficha.push({
      icono: '\u{1F465}',
      titulo: 'Jugadores',
      valor:
        producto.minPlayers === producto.maxPlayers
          ? `${producto.minPlayers}`
          : `${producto.minPlayers} a ${producto.maxPlayers}`,
    });
  }

  if (producto.durationMinutes) {
    ficha.push({ icono: '\u{23F1}', titulo: 'Dura', valor: `${producto.durationMinutes} min` });
  }

  if (producto.minAge) {
    ficha.push({ icono: '\u{1F382}', titulo: 'Desde', valor: `${producto.minAge} años` });
  }

  ficha.push({ icono: '\u{1F3F2}', titulo: 'Tipo', valor: producto.categoryDescription });

  return (
    <ul className="juego-ficha">
      {ficha.map((dato) => (
        <li key={dato.titulo}>
          <span className="juego-ficha-icono" aria-hidden="true">
            {dato.icono}
          </span>
          <span className="juego-ficha-texto">
            <small>{dato.titulo}</small>
            <strong>{dato.valor}</strong>
          </span>
        </li>
      ))}
    </ul>
  );
}

export default FichaJuego;
