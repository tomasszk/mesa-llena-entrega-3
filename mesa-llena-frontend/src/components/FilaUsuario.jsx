/* ==========================================================================
   FilaUsuario
   --------------------------------------------------------------------------
   Una cuenta en la tabla de administración: usuario, nombre, email, si es
   comprador o tienda, y el botón para cambiarle los permisos. La propia
   cuenta no se puede cambiar (así la tienda no se queda sin administrador).
   El cambio no lo hace la fila: avisa a la vista con alCambiarRol.
   ========================================================================== */

function FilaUsuario({ cuenta, esMiCuenta, cambiando, alCambiarRol }) {
  const esAdmin = cuenta.role === 'ADMIN';

  let textoBoton = esAdmin ? 'Quitar permisos de tienda' : 'Dar permisos de tienda';
  if (cambiando) textoBoton = 'Cambiando...';

  return (
    <tr>
      <td>
        <strong>{cuenta.username}</strong>
        {esMiCuenta && <span className="texto-chico texto-gris"> (vos)</span>}
      </td>
      <td>
        {cuenta.name} {cuenta.surname}
      </td>
      <td className="texto-chico">{cuenta.email}</td>
      <td>
        <span className={`etiqueta ${esAdmin ? 'etiqueta-admin' : 'etiqueta-user'}`}>
          {esAdmin ? 'Tienda' : 'Comprador'}
        </span>
      </td>
      <td>
        <div className="celda-acciones">
          {esMiCuenta ? (
            <span className="texto-chico texto-gris">No podés cambiar tu propio rol</span>
          ) : (
            <button
              type="button"
              className={`boton boton-chico ${esAdmin ? 'boton-peligro' : 'boton-borde'}`}
              onClick={() => alCambiarRol(cuenta)}
              disabled={cambiando}
            >
              {textoBoton}
            </button>
          )}
        </div>
      </td>
    </tr>
  );
}

export default FilaUsuario;
