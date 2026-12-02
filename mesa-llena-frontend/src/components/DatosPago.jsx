/* ==========================================================================
   DatosPago
   --------------------------------------------------------------------------
   Cómo se pagó una compra: medio, tarjeta (marca y últimos 4), cuotas y el
   código de operación. Es todo lo que el backend guarda de la tarjeta.

   Las compras que se hicieron antes de que existiera el pago simulado no
   tienen estos datos: en ese caso no se muestra nada.
   ========================================================================== */

import Icono from './Icono';
import { precio } from '../formato';

function DatosPago({ orden }) {
  if (!orden.cardLast4) return null;

  return (
    <div className="panel comprobante-pago">
      <h2 className="pago-titulo">
        <Icono nombre="tarjeta" />
        Pago
      </h2>

      <dl className="datos-pago">
        <div>
          <dt>Medio de pago</dt>
          <dd>{orden.paymentMethod === 'DEBIT_CARD' ? 'Tarjeta de débito' : 'Tarjeta de crédito'}</dd>
        </div>
        <div>
          <dt>Tarjeta</dt>
          <dd>
            {orden.cardBrand === 'TARJETA' ? 'Tarjeta' : orden.cardBrand} terminada en{' '}
            {orden.cardLast4}
          </dd>
        </div>
        <div>
          <dt>Cuotas</dt>
          <dd>
            {orden.installments > 1
              ? `${orden.installments} cuotas sin interés de ${precio(orden.installmentAmount)}`
              : `1 pago de ${precio(orden.total)}`}
          </dd>
        </div>
        <div>
          <dt>Código de operación</dt>
          <dd className="codigo-operacion">{orden.paymentCode}</dd>
        </div>
      </dl>

      <p className="pago-simulado sin-margen">
        <Icono nombre="candado" tamanio={16} />
        Pago simulado: no se realizó ningún cobro real.
      </p>
    </div>
  );
}

export default DatosPago;
