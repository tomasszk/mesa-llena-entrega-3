/* ==========================================================================
   Administración de cuentas  ->  /users
   --------------------------------------------------------------------------
   Todo este módulo es exclusivo del ADMIN: listar las cuentas de usuario y
   cambiarles el rol, que es lo que define sus permisos.
   ========================================================================== */

import { get, patch } from './cliente';

/** Listado de cuentas. Nunca devuelve contraseñas. */
export function obtenerUsuarios({ page = 0, size = 20 } = {}, senal) {
  return get(`/users?page=${page}&size=${size}`, true, senal);
}

/** Detalle de una cuenta. */
export function obtenerUsuario(id) {
  return get(`/users/${id}`, true);
}

/**
 * Asignación de permisos: cambia el rol de una cuenta entre USER y ADMIN.
 * El backend no deja que un admin se cambie el rol a sí mismo, para que no
 * quede la tienda sin ningún administrador.
 */
export function cambiarRol(id, role) {
  return patch(`/users/${id}/role`, { role }, true);
}
