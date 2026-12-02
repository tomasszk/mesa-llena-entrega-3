/* ==========================================================================
   TablaUsuarios
   --------------------------------------------------------------------------
   La tabla de cuentas del panel de la tienda: el encabezado y una
   FilaUsuario por cada cuenta. Marca cuál es la cuenta con la que se está
   logueado, comparando por username (es lo que tiene el authSlice).
   ========================================================================== */

import FilaUsuario from './FilaUsuario';

function TablaUsuarios({ cuentas, usernameActual, cambiandoId, alCambiarRol }) {
  return (
    <div className="panel">
      <div className="tabla-scroll">
        <table>
          <thead>
            <tr>
              <th>Usuario</th>
              <th>Nombre y apellido</th>
              <th>Email</th>
              <th>Permisos</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {cuentas.map((cuenta) => (
              <FilaUsuario
                key={cuenta.id}
                cuenta={cuenta}
                esMiCuenta={cuenta.username === usernameActual}
                cambiando={cambiandoId === cuenta.id}
                alCambiarRol={alCambiarRol}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TablaUsuarios;
