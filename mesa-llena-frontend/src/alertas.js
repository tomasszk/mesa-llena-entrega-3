/* ==========================================================================
   Alertas de confirmación (SweetAlert2)
   --------------------------------------------------------------------------
   Antes usábamos window.confirm, que abre el cuadro nativo del navegador: no
   se puede adaptar al diseño de la tienda y frena toda la página. La
   profesora recomendó SweetAlert2 (https://sweetalert2.github.io), y estas
   confirmaciones siguen su ejemplo de "¿Estás seguro?": Swal.fire con
   showCancelButton, y el resultado dice si el usuario confirmó.

   Las vistas no llaman a Swal directamente: usan confirmar(), así todas las
   confirmaciones tienen el mismo aspecto y los colores de Mesa Llena.
   ========================================================================== */

import Swal from 'sweetalert2';

// Los colores de la paleta (los mismos de :root en index.css).
const PETROLEO = '#0E4F58';
const CORAL = '#E25C38';
const GRIS = '#6B7280';

/**
 * Pregunta antes de hacer algo y devuelve una promesa con true si el usuario
 * confirmó, o false si canceló o cerró el cuadro.
 *
 *   if (!(await confirmar({ titulo: '¿Vaciar el carrito?' }))) return;
 *
 * @param titulo         La pregunta.
 * @param texto          Lo que va a pasar, en una o dos frases.
 * @param textoConfirmar El texto del botón que confirma.
 * @param peligro        true si la acción saca algo (botón en coral).
 */
export async function confirmar({ titulo, texto = '', textoConfirmar = 'Sí, seguir', peligro = false }) {
  const resultado = await Swal.fire({
    title: titulo,
    text: texto,
    icon: peligro ? 'warning' : 'question',
    showCancelButton: true,
    confirmButtonText: textoConfirmar,
    cancelButtonText: 'Cancelar',
    confirmButtonColor: peligro ? CORAL : PETROLEO,
    cancelButtonColor: GRIS,
    // El foco arranca en "Cancelar": un Enter apurado no confirma nada.
    focusCancel: true,
    reverseButtons: true,
  });

  return resultado.isConfirmed;
}
