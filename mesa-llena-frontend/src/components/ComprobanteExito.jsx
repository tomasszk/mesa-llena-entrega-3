/* ==========================================================================
   ComprobanteExito
   --------------------------------------------------------------------------
   El cartel verde de "¡Pago aprobado!" del comprobante. La vista lo muestra
   solo cuando se llega desde el pago (no cuando se entra desde Mis compras).
   ========================================================================== */

function ComprobanteExito() {
  return (
    <div className="comprobante-exito">
      <div className="comprobante-icono" aria-hidden="true">
        {'✓'}
      </div>
      <div>
        <h2 className="sin-margen">¡Pago aprobado! Tu compra está confirmada</h2>
        <p className="sin-margen">
          Ya descontamos el stock de cada juego y te guardamos la compra en tu historial.
        </p>
      </div>
    </div>
  );
}

export default ComprobanteExito;
