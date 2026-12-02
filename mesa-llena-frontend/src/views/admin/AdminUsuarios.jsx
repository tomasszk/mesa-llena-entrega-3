/* ==========================================================================
   Panel de la tienda: cuentas de usuario
   --------------------------------------------------------------------------
   Cubre el punto "Administración de cuentas de usuario, incluyendo la
   asignación de permisos".

   Un usuario puede ser COMPRADOR (USER) o TIENDA (ADMIN). Desde acá se cambia.

   Dos cosas a tener en cuenta:
   - El backend no deja que un admin se cambie el rol a sí mismo, para que la
     tienda no quede sin ningún administrador. Acá directamente no le mostramos
     el botón, así no intenta algo que va a fallar.
   - El listado nunca trae contraseñas: el UserResponse no las expone.
   ========================================================================== */

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Aviso from '../../components/Aviso';
import Cargando from '../../components/Cargando';
import Paginador from '../../components/Paginador';
import TablaUsuarios from '../../components/TablaUsuarios';
import { cambiarRol, cargarUsuarios } from '../../store/usuariosSlice';
import { avisar } from '../../store/avisosSlice';
import { confirmar } from '../../alertas';

const POR_PAGINA = 20;

function AdminUsuarios() {
  // La cuenta logueada (para no dejar que se cambie el rol a sí misma).
  const usuario = useSelector((state) => state.auth.usuario);
  const {
    lista: usuarios,
    totalPaginas,
    total,
    cargando,
    error: errorCarga,
    cambiandoId,
  } = useSelector((state) => state.usuarios);
  const dispatch = useDispatch();

  const [pagina, setPagina] = useState(0);
  const [errorCambio, setError] = useState('');
  const error = errorCambio || errorCarga;

  useEffect(() => {
    const pedido = dispatch(cargarUsuarios({ page: pagina, size: POR_PAGINA }));
    return () => pedido.abort();
  }, [dispatch, pagina]);

  /** Cambia el rol de una cuenta entre comprador y tienda. */
  async function cambiar(cuenta) {
    const rolNuevo = cuenta.role === 'ADMIN' ? 'USER' : 'ADMIN';

    // Cambiar permisos es delicado: preguntamos antes, con SweetAlert2.
    const confirmado = await confirmar(
      rolNuevo === 'ADMIN'
        ? {
            titulo: `¿Darle permisos de tienda a ${cuenta.username}?`,
            texto:
              'Va a poder publicar, editar y ocultar productos, ver las ventas y administrar ' +
              'las demás cuentas.',
            textoConfirmar: 'Sí, hacerla tienda',
          }
        : {
            titulo: `¿Quitarle los permisos de tienda a ${cuenta.username}?`,
            texto: 'Va a volver a ser una cuenta de comprador.',
            textoConfirmar: 'Sí, quitarlos',
            peligro: true,
          },
    );
    if (!confirmado) return;

    setError('');

    try {
      // El slice reemplaza la cuenta en la lista con la que devuelve el backend.
      const actualizada = await dispatch(cambiarRol({ id: cuenta.id, role: rolNuevo })).unwrap();
      dispatch(
        avisar(
          'exito',
          `${actualizada.username} ahora es ${actualizada.role === 'ADMIN' ? 'tienda' : 'comprador'}.`,
        ),
      );
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <div className="contenedor">
      <div className="encabezado-pagina">
        <div>
          <h1>Cuentas</h1>
          <p>
            {total} {total === 1 ? 'cuenta registrada' : 'cuentas registradas'} en Mesa Llena.
          </p>
        </div>
      </div>

      <Aviso tipo="error" alCerrar={() => setError('')}>
        {error}
      </Aviso>

      {cargando ? (
        <Cargando texto="Cargando las cuentas..." />
      ) : (
        <>
          <TablaUsuarios
            cuentas={usuarios}
            usernameActual={usuario.username}
            cambiandoId={cambiandoId}
            alCambiarRol={cambiar}
          />

          <Paginador pagina={pagina} totalPaginas={totalPaginas} alCambiarPagina={setPagina} />
        </>
      )}
    </div>
  );
}

export default AdminUsuarios;
