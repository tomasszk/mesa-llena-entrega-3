/* ==========================================================================
   GaleriaFotos
   --------------------------------------------------------------------------
   Las fotos del detalle de un juego: la grande, las etiquetas de oferta o
   agotado, y las miniaturas para cambiar de foto (solo si hay más de una).

   Cuál foto se está mirando es estado de este componente: nadie más lo
   necesita. La vista lo monta con key={producto.id}, así al pasar a otro
   juego arranca de nuevo en la primera foto.
   ========================================================================== */

import { useState } from 'react';
import { imagenBase64 } from '../formato';

function GaleriaFotos({ producto }) {
  const [activa, setActiva] = useState(0);

  const fotos = producto.images ?? [];
  const agotado = !producto.available;

  return (
    <div className="juego-fotos">
      <div className="juego-foto-grande">
        {fotos.length > 0 ? (
          <img src={imagenBase64(fotos[activa])} alt={producto.name} />
        ) : (
          <div className="imagen-faltante grande" aria-hidden="true">
            {'\u{1F3B2}'}
          </div>
        )}

        {producto.discount > 0 && !agotado && (
          <span className="etiqueta etiqueta-oferta juego-etiqueta">{producto.discount}% off</span>
        )}
        {agotado && <span className="etiqueta etiqueta-agotado juego-etiqueta">Agotado</span>}
      </div>

      {/* Las miniaturas solo tienen sentido si hay más de una foto */}
      {fotos.length > 1 && (
        <div className="juego-miniaturas">
          {fotos.map((foto, indice) => (
            <button
              key={indice}
              type="button"
              className={`miniatura ${indice === activa ? 'activa' : ''}`}
              onClick={() => setActiva(indice)}
              aria-label={`Ver foto ${indice + 1} de ${fotos.length}`}
            >
              <img src={imagenBase64(foto)} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default GaleriaFotos;
