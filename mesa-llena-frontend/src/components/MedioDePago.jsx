/* ==========================================================================
   MedioDePago
   --------------------------------------------------------------------------
   Elegir cómo pagar: tarjeta de crédito (hasta 12 cuotas sin interés) o de
   débito (un solo pago). Es un componente controlado: recibe cuál está
   elegido y avisa a la vista cuando cambia.
   ========================================================================== */

import Icono from './Icono';

const MEDIOS = [
  { valor: 'CREDIT_CARD', texto: 'Tarjeta de crédito', detalle: 'Hasta 12 cuotas sin interés' },
  { valor: 'DEBIT_CARD', texto: 'Tarjeta de débito', detalle: 'En un solo pago' },
];

function MedioDePago({ medio, alElegir }) {
  return (
    <fieldset className="pago-medios">
      <legend className="pago-titulo">Medio de pago</legend>

      {MEDIOS.map((opcion) => (
        <label key={opcion.valor} className={`pago-medio ${medio === opcion.valor ? 'elegido' : ''}`}>
          <input
            type="radio"
            name="medio"
            value={opcion.valor}
            checked={medio === opcion.valor}
            onChange={() => alElegir(opcion.valor)}
          />
          <Icono nombre="tarjeta" tamanio={24} />
          <span>
            <strong>{opcion.texto}</strong>
            <span className="texto-chico texto-gris">{opcion.detalle}</span>
          </span>
        </label>
      ))}
    </fieldset>
  );
}

export default MedioDePago;
