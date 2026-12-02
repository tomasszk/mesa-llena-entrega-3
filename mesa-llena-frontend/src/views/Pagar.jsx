/* ==========================================================================
   Pago (segundo paso de la compra)
   --------------------------------------------------------------------------
   Cubre del enunciado:
   - "Realizar el checkout del carrito con el correspondiente cálculo
     automático del total de la compra".
   - "Una vez realizado el checkout (sin procesamiento de pago), se descontará
     el stock de dicho producto. Se deberá validar si cuenta con el stock".

   El enunciado dice "sin procesamiento de pago", así que el pago es SIMULADO:
   no se cobra nada. Pero funciona de punta a punta como uno real:
   - el comprador elige crédito o débito, carga la tarjeta y las cuotas;
   - el frontend valida lo que puede para avisarle rápido si se equivocó;
   - el backend vuelve a validar todo (es la validación que cuenta), "cobra"
     con una pasarela simulada y recién ahí crea la orden y descuenta stock;
   - si la tarjeta se rechaza, no se crea la orden ni se toca el stock.

   De la tarjeta, el backend guarda solo la marca y los últimos 4 números. El
   número completo y el código de seguridad no se guardan en ningún lado: ni
   en la base de datos, ni en el localStorage, ni en el store de Redux (los
   datos de la tarjeta son estado local de esta vista y se borran después de
   pagar).

   Con Redux: el carrito sale del carritoSlice y el pago es el thunk "pagar"
   del ordenesSlice, que guarda si está procesando, el error y si la tarjeta
   fue rechazada. Cuando el pago sale bien, el carritoSlice se vacía solo
   (escucha la acción pagar.fulfilled).

   La vista coordina y los componentes dibujan. Esta vista guarda lo que se
   carga, valida y manda el pago. Cada parte de la pantalla es un componente:

     PasosCompra          la barrita Carrito → Pago → Comprobante
     AvisoPagoRechazado   el cartel cuando la tarjeta se rechaza (402)
     MedioDePago          crédito o débito
     TarjetaVisual        el dibujo de la tarjeta
     CamposTarjeta        número, titular, vencimiento y código
     SelectorCuotas       las cuotas sin interés (solo con crédito)
     ResumenPago          el resumen de la compra al costado
   ========================================================================== */

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import Aviso from '../components/Aviso';
import AvisoPagoRechazado from '../components/AvisoPagoRechazado';
import CamposTarjeta from '../components/CamposTarjeta';
import Cargando from '../components/Cargando';
import Icono from '../components/Icono';
import MedioDePago from '../components/MedioDePago';
import PasosCompra from '../components/PasosCompra';
import ResumenPago from '../components/ResumenPago';
import SelectorCuotas from '../components/SelectorCuotas';
import TarjetaVisual from '../components/TarjetaVisual';
import Vacio from '../components/Vacio';
import { precio } from '../formato';
import { cargarCarrito } from '../store/carritoSlice';
import { limpiarErrorPago, pagar as pagarThunk } from '../store/ordenesSlice';
import { detectarMarca, estaVencida, largoCodigo, leerVencimiento, pasaLuhn } from '../tarjeta';

const TARJETA_VACIA = {
  numero: '', // solo dígitos; los espacios se agregan al mostrarlo
  titular: '',
  vencimiento: '', // "MM/AA"
  codigo: '',
};

function Pagar() {
  const { datos: carrito, cargando, error: errorCarrito } = useSelector((state) => state.carrito);
  const {
    pagando: procesando,
    errorPago: error,
    pagoRechazado: rechazado,
  } = useSelector((state) => state.ordenes);
  const dispatch = useDispatch();
  const navegar = useNavigate();

  // Al entrar, borramos el resultado de un intento de pago anterior.
  useEffect(() => {
    dispatch(limpiarErrorPago());
  }, [dispatch]);

  // --- Lo que carga el comprador ---
  const [medio, setMedio] = useState('CREDIT_CARD');
  const [tarjeta, setTarjeta] = useState(TARJETA_VACIA);
  const [cuotas, setCuotas] = useState(1);

  // Con el foco en el código de seguridad, el dibujo muestra el dorso.
  const [mostrarDorso, setMostrarDorso] = useState(false);

  // Un mensaje por campo, de la validación del formulario.
  const [errores, setErrores] = useState({});

  const marca = detectarMarca(tarjeta.numero);

  /** CamposTarjeta nos avisa cada campo ya con el formato correcto. */
  function cambiar(campo, valor) {
    setTarjeta({ ...tarjeta, [campo]: valor });
    // Al corregir un campo le sacamos el error, así no queda en rojo.
    if (errores[campo]) setErrores({ ...errores, [campo]: '' });
  }

  function elegirMedio(medioNuevo) {
    setMedio(medioNuevo);
    // Con débito se paga en una sola cuota.
    if (medioNuevo === 'DEBIT_CARD') setCuotas(1);
  }

  /** Devuelve un objeto con un mensaje por cada campo que está mal. */
  function validar() {
    const nuevos = {};

    if (!tarjeta.numero) nuevos.numero = 'Ingresá el número de la tarjeta.';
    else if (tarjeta.numero.length < 13 || !pasaLuhn(tarjeta.numero))
      nuevos.numero = 'El número de tarjeta no es válido. Revisá que esté bien escrito.';

    if (tarjeta.titular.trim().length < 3)
      nuevos.titular = 'Escribí el nombre como figura en la tarjeta.';

    const vencimiento = leerVencimiento(tarjeta.vencimiento);
    if (!vencimiento || vencimiento.mes < 1 || vencimiento.mes > 12)
      nuevos.vencimiento = 'Usá el formato MM/AA, por ejemplo 08/29.';
    else if (estaVencida(vencimiento)) nuevos.vencimiento = 'La tarjeta está vencida.';

    const largo = largoCodigo(marca);
    if (tarjeta.codigo.length !== largo)
      nuevos.codigo = `El código de seguridad tiene ${largo} dígitos.`;

    return nuevos;
  }

  /* ------------------------------------------------------------------
     El pago. Si sale bien, el backend ya creó la orden, descontó el stock
     y vació el carrito: lo reflejamos acá y vamos al comprobante.
     ------------------------------------------------------------------ */
  async function pagar(evento) {
    // Sin esto el navegador recargaría la página al mandar el formulario.
    evento.preventDefault();

    const encontrados = validar();
    setErrores(encontrados);
    if (Object.values(encontrados).some(Boolean)) return;

    const { mes, anio } = leerVencimiento(tarjeta.vencimiento);

    // Es el body de la CheckoutRequest del backend.
    const accion = await dispatch(
      pagarThunk({
        paymentMethod: medio,
        cardHolder: tarjeta.titular.trim(),
        cardNumber: tarjeta.numero,
        expiryMonth: mes,
        expiryYear: anio,
        cvv: tarjeta.codigo,
        installments: cuotas,
      }),
    );

    // pagarThunk.fulfilled.match(accion) dice si el thunk terminó bien.
    if (pagarThunk.fulfilled.match(accion)) {
      // Borramos los datos de la tarjeta de la memoria apenas se usan.
      setTarjeta(TARJETA_VACIA);

      // Al comprobante. El state le avisa que venimos de pagar, para que
      // muestre el cartel de "pago aprobado".
      navegar(`/mis-compras/${accion.payload.id}`, { state: { recienComprada: true } });
      return;
    }

    // Falló: subimos la pantalla para que se vea el cartel del error, que
    // está arriba de todo (el botón de pagar queda abajo).
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (accion.payload?.status === 402) {
      // La pasarela rechazó la tarjeta: el carrito sigue igual, que pruebe
      // con otra. Borramos el código de seguridad, como hace cualquier tienda.
      setTarjeta({ ...tarjeta, codigo: '' });
    } else {
      // Puede ser un problema de stock (alguien se llevó las últimas
      // unidades mientras pagaba): recargamos el carrito para que el
      // resumen muestre lo que hay de verdad.
      dispatch(cargarCarrito());
    }
  }

  /* ---------------------------------------------------------------- */

  // Si todavía no llegó el carrito (por ejemplo, después de un F5), esperamos.
  if (cargando || (!carrito && !errorCarrito)) {
    return (
      <div className="contenedor">
        <Cargando texto="Preparando el pago..." />
      </div>
    );
  }

  const items = carrito?.items ?? [];

  if (items.length === 0) {
    return (
      <div className="contenedor">
        <Vacio
          icono={'\u{1F6D2}'}
          titulo="No hay nada para pagar"
          accion={
            <Link to="/" className="boton">
              Ver el catálogo
            </Link>
          }
        >
          Tu carrito está vacío. Agregá algún juego y volvé.
        </Vacio>
      </div>
    );
  }

  const hayProblemaDeStock = items.some((item) => item.quantity > item.stock);
  // El total lo calcula el backend, no el frontend.
  const total = Number(carrito.total);

  return (
    <div className="contenedor">
      <PasosCompra actual={2} />

      <div className="encabezado-pagina">
        <div>
          <h1>Pago</h1>
          <p>Elegí cómo querés pagar y cargá los datos de tu tarjeta.</p>
        </div>
        <Link to="/carrito" className="boton boton-borde">
          Volver al carrito
        </Link>
      </div>

      {/* Pago rechazado: lo mostramos aparte y bien visible */}
      {rechazado ? (
        <AvisoPagoRechazado mensaje={error} />
      ) : (
        <Aviso tipo="error" alCerrar={() => dispatch(limpiarErrorPago())}>
          {error}
        </Aviso>
      )}

      {hayProblemaDeStock && (
        <Aviso tipo="error">
          Hay productos con más unidades de las que quedan en stock.{' '}
          <Link to="/carrito">Volvé al carrito</Link> para ajustar las cantidades.
        </Aviso>
      )}

      <div className="pago">
        <form className="pago-formulario panel" onSubmit={pagar} noValidate>
          <MedioDePago medio={medio} alElegir={elegirMedio} />

          <div className="pago-tarjeta">
            <TarjetaVisual
              numero={tarjeta.numero}
              titular={tarjeta.titular}
              vencimiento={tarjeta.vencimiento}
              codigo={tarjeta.codigo}
              marca={marca}
              mostrarDorso={mostrarDorso}
            />

            <div className="pago-campos">
              <CamposTarjeta
                tarjeta={tarjeta}
                marca={marca}
                errores={errores}
                alCambiar={cambiar}
                alMostrarDorso={setMostrarDorso}
              />

              {medio === 'CREDIT_CARD' && (
                <SelectorCuotas cuotas={cuotas} total={total} alCambiar={setCuotas} />
              )}
            </div>
          </div>

          <button
            type="submit"
            className="boton boton-coral boton-ancho boton-grande"
            disabled={procesando || hayProblemaDeStock}
          >
            <Icono nombre="candado" />
            {procesando ? 'Procesando el pago...' : `Pagar ${precio(total)}`}
          </button>

          <p className="pago-simulado">
            <Icono nombre="candado" tamanio={16} />
            Pago simulado: no se hace ningún cobro real. De la tarjeta solo guardamos la marca y
            los últimos 4 números.
          </p>
        </form>

        <ResumenPago items={items} total={total} cuotas={cuotas} />
      </div>
    </div>
  );
}

export default Pagar;
