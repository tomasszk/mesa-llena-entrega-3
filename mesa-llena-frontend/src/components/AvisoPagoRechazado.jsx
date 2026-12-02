/* ==========================================================================
   AvisoPagoRechazado
   --------------------------------------------------------------------------
   El cartel que aparece cuando la pasarela rechaza la tarjeta (el backend
   respondió 402). Va aparte del aviso de error común porque es otra cosa:
   los datos estaban bien, pero el "banco" no aprobó el cobro.
   ========================================================================== */

import Icono from './Icono';

function AvisoPagoRechazado({ mensaje }) {
  return (
    <div className="pago-rechazado" role="alert">
      <span className="pago-rechazado-icono" aria-hidden="true">
        <Icono nombre="cruz" tamanio={22} grosor={2.6} />
      </span>
      <div>
        <strong>No pudimos cobrar con esta tarjeta</strong>
        <p className="sin-margen">{mensaje}</p>
      </div>
    </div>
  );
}

export default AvisoPagoRechazado;
