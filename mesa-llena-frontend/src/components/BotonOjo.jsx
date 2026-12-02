/* ==========================================================================
   BotonOjo
   --------------------------------------------------------------------------
   El ojito de la tabla de productos: abierto si el producto se ve en el
   catálogo, tachado si está oculto. Al tocarlo avisa a quien lo usa con
   alAlternar; no sabe cómo se oculta ni cómo se muestra un producto.
   ========================================================================== */

import Icono from './Icono';

function BotonOjo({ visible, nombre, ocupado, alAlternar }) {
  return (
    <button
      type="button"
      className={`boton-ojo ${visible ? '' : 'boton-ojo-apagado'}`}
      onClick={alAlternar}
      disabled={ocupado}
      aria-pressed={visible}
      aria-label={visible ? `Ocultar ${nombre} del catálogo` : `Volver a mostrar ${nombre} en el catálogo`}
      title={visible ? 'Se ve en el catálogo. Tocá para ocultarlo.' : 'Oculto. Tocá para volver a mostrarlo.'}
    >
      <Icono nombre={visible ? 'ojo' : 'ojoTachado'} tamanio={20} />
    </button>
  );
}

export default BotonOjo;
