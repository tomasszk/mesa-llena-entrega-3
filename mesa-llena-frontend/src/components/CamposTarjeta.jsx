/* ==========================================================================
   CamposTarjeta
   --------------------------------------------------------------------------
   Los cuatro campos de la tarjeta: número, titular, vencimiento y código de
   seguridad, cada uno con su mensaje de error.

   Este componente se ocupa de que lo que se escribe tenga el formato
   correcto mientras se tipea (solo dígitos, el número agrupado de a 4, el
   vencimiento como MM/AA, el código con el largo de la marca). Los datos no
   los guarda él: avisa a la vista con alCambiar(campo, valor), y la vista es
   la que valida y paga. Las reglas de la tarjeta están en tarjeta.js.
   ========================================================================== */

import { agruparNumero, detectarMarca, formatearVencimiento, largoCodigo, soloDigitos } from '../tarjeta';

function CamposTarjeta({ tarjeta, marca, errores, alCambiar, alMostrarDorso }) {
  function cambiarNumero(evento) {
    const digitos = soloDigitos(evento.target.value);
    // American Express tiene 15 dígitos; el resto, 16.
    const largoMaximo = detectarMarca(digitos) === 'AMEX' ? 15 : 16;
    alCambiar('numero', digitos.slice(0, largoMaximo));
  }

  function cambiarTitular(evento) {
    // Solo letras (con tildes y ñ), espacios, puntos y apóstrofos.
    alCambiar('titular', evento.target.value.replace(/[^a-zA-ZÀ-ÿ\s.']/g, ''));
  }

  function cambiarVencimiento(evento) {
    alCambiar('vencimiento', formatearVencimiento(evento.target.value));
  }

  function cambiarCodigo(evento) {
    alCambiar('codigo', soloDigitos(evento.target.value).slice(0, largoCodigo(marca)));
  }

  /** La clase del campo: en rojo si tiene un error. */
  const claseCampo = (campo) => `campo ${errores[campo] ? 'campo-invalido' : ''}`;

  return (
    <>
      <div className={claseCampo('numero')}>
        <label htmlFor="numero">Número de tarjeta</label>
        <input
          id="numero"
          inputMode="numeric"
          autoComplete="cc-number"
          placeholder="1234 5678 9012 3456"
          value={agruparNumero(tarjeta.numero)}
          onChange={cambiarNumero}
        />
        {errores.numero && <p className="error-campo">{errores.numero}</p>}
      </div>

      <div className={claseCampo('titular')}>
        <label htmlFor="titular">Nombre del titular</label>
        <input
          id="titular"
          autoComplete="cc-name"
          placeholder="Como figura en la tarjeta"
          value={tarjeta.titular}
          onChange={cambiarTitular}
          maxLength={60}
        />
        {errores.titular && <p className="error-campo">{errores.titular}</p>}
      </div>

      <div className="fila-campos">
        <div className={claseCampo('vencimiento')}>
          <label htmlFor="vencimiento">Vencimiento</label>
          <input
            id="vencimiento"
            inputMode="numeric"
            autoComplete="cc-exp"
            placeholder="MM/AA"
            value={tarjeta.vencimiento}
            onChange={cambiarVencimiento}
          />
          {errores.vencimiento && <p className="error-campo">{errores.vencimiento}</p>}
        </div>

        <div className={claseCampo('codigo')}>
          <label htmlFor="codigo">Código de seguridad</label>
          <input
            id="codigo"
            type="password"
            inputMode="numeric"
            autoComplete="cc-csc"
            placeholder={marca === 'AMEX' ? '4 dígitos' : '3 dígitos'}
            value={tarjeta.codigo}
            onChange={cambiarCodigo}
            // Mientras se escribe el código, el dibujo muestra el dorso.
            onFocus={() => alMostrarDorso(true)}
            onBlur={() => alMostrarDorso(false)}
          />
          {errores.codigo && <p className="error-campo">{errores.codigo}</p>}
        </div>
      </div>
    </>
  );
}

export default CamposTarjeta;
