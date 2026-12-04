# Mesa Llena — frontend

Interfaz de usuario del e-commerce de juegos de mesa. **Tercera entrega** del TPO
de Aplicaciones Interactivas (UADE, 2º cuatrimestre 2026): el estado global pasó
a **Redux Toolkit** y las requests a **axios**.

> Este repositorio es la **tercera entrega**. La segunda (useState, props y fetch)
> está en https://github.com/tomasszk/mesa-llena-entrega-2.

Todo lo que se ve acá está conectado al backend real. No hay datos mockeados:
cada pantalla pide la información a la API y muestra lo que el backend responde.

El backend está en la carpeta [`tpo-backend/`](../tpo-backend) de este mismo
repositorio. Son dos proyectos que se levantan a la par.

## Cómo levantarlo

Hacen falta **tres cosas corriendo a la vez**:

**1. MySQL** (servicio de Windows, suele arrancar solo).

**2. El backend**, que está en la carpeta `tpo-backend/` de este repositorio.
Seguí su README para configurar `application.properties`. Después, desde
`tpo-backend/`:

**Windows PowerShell:**

```powershell
.\mvnw.cmd spring-boot:run
```

**macOS/Linux:**

```bash
./mvnw spring-boot:run
```

Queda escuchando en `http://localhost:4002`.

**3. El frontend**, desde la carpeta `mesa-llena-frontend/`:

```bash
npm install
```

```bash
npm run dev
```

Abre en `http://localhost:5173`.

> El puerto 5173 no es opcional: es el único (junto con el 3000) que el backend
> tiene habilitado en el CORS, en `WebConfig.java`.

La URL del backend sale de la variable `VITE_API_URL` del archivo `.env`. Si
alguien levanta el backend en otro puerto, se cambia ahí y nada más.

## Qué hay adentro

```
src/
├── main.jsx          Monta React; envuelve todo en el Provider de Redux y el BrowserRouter
├── App.jsx           Las rutas y los efectos de toda la app (carrito, sesión vencida, avisos)
├── index.css         La paleta de Mesa Llena y los estilos base
├── App.css           Los estilos de cada componente
├── formato.js        Precios, fechas e imágenes en Base64
├── tarjeta.js        Validaciones del formulario de pago (Luhn, vencimiento, marca)
├── alertas.js        Las confirmaciones con SweetAlert2 (confirmar)
├── assets/           La foto de la portada del catálogo
│
├── store/            Redux Toolkit: el store y un slice por entidad
│   ├── store.js          configureStore con todos los reducers
│   ├── authSlice.js      La sesión (User)
│   ├── usuariosSlice.js  La administración de cuentas (User, vista ADMIN)
│   ├── productosSlice.js Catálogo, detalle y gestión, con el ojito (Product)
│   ├── categoriasSlice.js Las categorías (Category)
│   ├── carritoSlice.js   El carrito (Cart)
│   ├── ordenesSlice.js   Historial, detalle y pago (Order)
│   └── avisosSlice.js    El cartelito flotante (estado de la interfaz)
│
├── hooks/
│   └── useAgregarAlCarrito.js  La lógica del botón "Agregar", compartida
│
├── api/              Las requests al backend (las llaman los thunks)
│   ├── cliente.js        Instancia de axios con interceptores (token y errores)
│   ├── autenticacion.js  /api/v1/auth  (registro y login)
│   ├── productos.js      /products     (catálogo y gestión)
│   ├── categorias.js     /categories
│   ├── carrito.js        /carts
│   ├── ordenes.js        /orders       (checkout, historial y ventas)
│   └── usuarios.js       /users        (administración de cuentas)
│
├── components/       Las partes de cada pantalla, una responsabilidad cada una
└── views/            Una por pantalla: coordinan y arman la pantalla con componentes
    └── admin/        Las del panel de la tienda (productos, ventas, categorías...)
```

## Vistas y componentes

La regla que seguimos: **la vista coordina y los componentes dibujan.** La vista es
la pantalla de una ruta: lee el store, despacha las acciones y decide qué hacer en
cada caso. Cada parte de la pantalla es un componente con **una sola
responsabilidad**, que recibe los datos por props y avisa con funciones (`alAgregar`,
`alCambiar`...). Si un componente hacía más de una cosa, lo dividimos.

| Vista | Componentes que la arman |
|---|---|
| `Catalogo` | `PortadaCatalogo`, `FiltroCategorias`, `Filtros` (con `FiltroBusqueda`, `FiltroPrecio` y `FiltroStock`), `EncabezadoResultados` (con `OrdenarPor` y `SelectorVista`), `ListadoProductos` (una `TarjetaProducto` por juego), `Paginador` |
| `DetalleProducto` | `GaleriaFotos`, `FichaJuego`, `CompraProducto`, `ComoSeJuega`, `JuegosRelacionados` (una `TarjetaChica` por juego) |
| `Carrito` | `PasosCompra`, `ListaCarrito` (una `LineaCarrito` por ítem), `ResumenCarrito` (con `LineasResumen`) |
| `Pagar` | `PasosCompra`, `AvisoPagoRechazado`, `MedioDePago`, `TarjetaVisual`, `CamposTarjeta`, `SelectorCuotas`, `ResumenPago` (con `LineasResumen`) |
| `DetalleCompra` | `PasosCompra`, `ComprobanteExito`, `TablaOrden`, `DatosPago` |
| `MisCompras` | una `TarjetaOrden` por compra, `Paginador` |
| `AdminProductos` | `TablaProductos` (una `FilaProducto` por producto, con `CeldaEditable` y `BotonOjo`), `Paginador` |
| `FormularioProducto` | `CamposProducto`, `CamposFicha`, `SelectorFotos` |
| `AdminVentas` | una `TarjetaVenta` por venta, `Paginador` |
| `AdminUsuarios` | `TablaUsuarios` (una `FilaUsuario` por cuenta), `Paginador` |
| `AdminCategorias` | `FormularioCategoria`, `ListaCategorias` |
| Todas | `Navbar` y `Pie`, desde `App` |

### Cómo recorrer el código

Para encontrar algo, la pregunta es qué es:

- **¿Es una pantalla entera?** Está en `views/`.
- **¿Es una parte de la pantalla?** Está en `components/`.
- **¿Es un dato compartido o una acción?** Está en `store/` (el slice de esa entidad).
- **¿Es un pedido al backend?** Está en `api/`.
- **¿Es una regla de negocio o de seguridad?** Está en el backend.

Por ejemplo, el camino de **"Agregar al carrito"**:

```
TarjetaProducto (botón)  →  ListadoProductos  →  vista Catalogo (agregar)
  →  hook useAgregarAlCarrito  →  thunk agregarAlCarrito (carritoSlice)
  →  api/carrito.js (POST /carts/items)  →  backend: CartServiceImpl.addItem
  →  el slice guarda el carrito  →  el Navbar actualiza el contador
```

Y el de **"Pagar"**:

```
CamposTarjeta / MedioDePago / SelectorCuotas  →  vista Pagar (valida y paga)
  →  thunk pagar (ordenesSlice)  →  api/ordenes.js (POST /orders/checkout)
  →  backend: OrderServiceImpl.checkout + PaymentServiceImpl.charge
  →  vista DetalleCompra: ComprobanteExito, TablaOrden, DatosPago
```

## Las vistas

| Ruta | Quién entra | Qué hace |
|---|---|---|
| `/` | cualquiera | Catálogo con búsqueda, filtros y paginado |
| `/productos/:id` | cualquiera | Detalle del juego con sus fotos |
| `/ingresar` | cualquiera | Login |
| `/registro` | cualquiera | Alta de cuenta de comprador |
| `/carrito` | comprador | Paso 1 de la compra: el carrito |
| `/pagar` | comprador | Paso 2: pago simulado con tarjeta y checkout |
| `/mis-compras` | comprador | Historial de compras |
| `/mis-compras/:id` | comprador | Paso 3: comprobante con el detalle y el pago |
| `/admin/productos` | tienda | Listado (con los ocultos), stock, descuentos y el ojito para ocultar o mostrar |
| `/admin/ventas` | tienda | Todas las compras: pedido, fecha, comprador, total y productos |
| `/admin/productos/nuevo` | tienda | Publicar un producto con sus fotos |
| `/admin/productos/:id/editar` | tienda | Modificar la publicación |
| `/admin/categorias` | tienda | Ver y crear categorías |
| `/admin/usuarios` | tienda | Cuentas y asignación de permisos |

Los dos roles están separados a propósito: en el backend `/carts` y `/orders`
piden el rol `USER`, porque la tienda vende pero no compra. Por eso la cuenta de
administrador no ve el carrito.

`RutaProtegida` controla esto en el frontend, pero es solo para la experiencia de
uso: la seguridad real está en el backend. Aunque alguien escriba
`/admin/productos` a mano en la barra de direcciones, los endpoints le van a
responder 403 porque su token dice `USER`.

## Decisiones

**React 18 + Vite + react-router-dom + Redux Toolkit + axios.** Es el stack de la
cátedra para la tercera entrega.

**Redux Toolkit para el estado global.** El store (`store/store.js`) se arma con
`configureStore` y tiene **un slice por entidad de la base de datos**: sesión,
cuentas, productos, categorías, carrito y órdenes (más uno chico para los avisos).
Cada slice:

- define su estado inicial y sus reducers con `createSlice`;
- hace los pedidos al backend con `createAsyncThunk`, que genera las tres
  acciones del ciclo de la promesa: **pending** (cargando), **fulfilled** (llegaron
  los datos) y **rejected** (error);
- maneja esas tres acciones en `extraReducers`, así la interfaz siempre sabe si
  está cargando, si hubo error y qué datos mostrar.

Los componentes leen el estado con **`useSelector`** y disparan acciones con
**`useDispatch`**. El `<Provider store={store}>` está en `main.jsx`, así que ya no
hace falta pasar el usuario o el carrito por props: el navbar y la vista del
carrito leen el mismo dato del store y siempre coinciden.

**Qué queda en `useState`.** Lo que es de una sola pantalla: lo que se escribe en
un formulario, los filtros del catálogo, la página que se está mirando, el menú
abierto. A Redux va lo que comparten varias partes de la app o viene del backend.

**axios en vez de fetch.** Todas las requests pasan por `api/cliente.js`, una
instancia de axios con dos **interceptores**: el de request agrega el token y el
de response traduce los errores del backend a un mensaje en castellano. Como en
la segunda entrega los `fetch` ya estaban concentrados en ese archivo, el cambio
se hizo ahí y el resto de `api/` quedó igual.

**Sin librería de estilos.** La profesora pidió elegir una sola y no mezclarlas.
Elegimos no usar ninguna: CSS propio con variables, así el frontend queda liviano.
Toda la paleta está en `:root` dentro de `index.css`.

**Confirmaciones con SweetAlert2.** Antes de ocultar un producto, vaciar el carrito
o cambiar los permisos de una cuenta se pide confirmación. Antes usábamos
`window.confirm`, el cuadro nativo del navegador; la profesora recomendó
[SweetAlert2](https://sweetalert2.github.io), así que ahora es un `Swal.fire` como en
sus ejemplos, con los colores de la tienda. Está en `alertas.js`: `confirmar` para
preguntar y `alertar` para avisar un dato mal cargado. Todos los formularios llevan
`noValidate`, así el navegador tampoco muestra sus globitos de validación: los errores
los muestra la app. Los avisos que dibuja Chrome por su cuenta (por ejemplo, que una
contraseña de prueba como `123456` apareció en una filtración) no son de la página y
no se pueden reemplazar.

**Sin manipulación del DOM.** Nada de `document.getElementById` ni `innerHTML`
para cambiar la pantalla. Todo pasa por estado de React.

**El token en el store de Redux, no en localStorage.** En la segunda entrega el
JWT se guardaba en `localStorage`; la profesora indicó que en la tercera eso está
prohibido. Ahora vive solo en el `authSlice` y el interceptor de axios lo lee de
ahí para mandarlo en el header `Authorization: Bearer ...`. La consecuencia es
que al recargar la página (F5) hay que volver a iniciar sesión.

**Cada dato se pide una sola vez.** Revisamos todas las requests para no pedir dos
veces lo mismo:

- Las categorías las usan el catálogo, el pie y el panel de la tienda. El thunk
  `cargarCategorias` tiene un `condition`: si el store ya las tiene (o las está
  pidiendo), no sale ningún pedido.
- Cuando una acción del backend ya devuelve el dato actualizado, el slice lo usa en
  vez de volver a pedirlo: el carrito después de agregar, el producto después de
  cambiar stock o descuento, la orden después de pagar, y la fila del producto
  después de ocultarlo o mostrarlo con el ojito.
- El comprobante busca la orden en el store (`buscarOrden`): la que se acaba de pagar
  o una de la página de "Mis compras". `cargarOrden` tiene un `condition` y solo va
  al backend si alguien escribe la dirección a mano.
- En el detalle de un juego, los relacionados se piden por categoría. Si el usuario
  pasa a otro juego de la misma categoría, la lista ya está y no se vuelve a pedir.
- Los thunks de carga le pasan a axios la `signal` que les da `createAsyncThunk`.
  Cuando la vista llama a `pedido.abort()` en la limpieza de su `useEffect` (cambió
  el filtro o se fue de la pantalla), la request se corta de verdad.

En modo desarrollo React monta cada componente dos veces a propósito (`StrictMode`).
Como la limpieza cancela el primer pedido antes de que salga, en la pestaña Red del
navegador se ve uno solo.

**La plata la calcula el backend.** El frontend nunca suma precios: muestra el
`total` y los `subtotal` que vienen en la respuesta. Si cada lado hiciera su
propia cuenta, podríamos mostrar un total distinto al que se cobra. La única
cuenta que hace el frontend es dividir ese total por las cuotas, para mostrar las
opciones antes de pagar; el valor de la cuota que queda en la orden lo calcula
el backend.

## El pago

El enunciado pide el checkout "sin procesamiento de pago", así que el pago es
**simulado**: no se cobra nada. Igual funciona de punta a punta:

1. **Carrito** → "Continuar al pago".
2. **Pago** (`/pagar`) → crédito o débito, los datos de la tarjeta y las cuotas.
   El formulario valida el número (algoritmo de Luhn), el vencimiento y el código
   para avisar rápido si hay un error. La tarjeta dibujada se va completando y se
   da vuelta al escribir el código de seguridad.
3. El backend **vuelve a validar todo**, "cobra" con una pasarela simulada y
   recién ahí crea la orden y descuenta el stock. Si la tarjeta se rechaza
   responde **402**: no se crea la orden y el carrito queda igual.
4. **Comprobante** → el detalle de la compra con la marca, los últimos 4 números,
   las cuotas y el código de operación.

El número completo y el código de seguridad no se guardan en ningún lado: ni en la
base de datos ni en el store de Redux.

| Tarjeta de prueba | Resultado |
|---|---|
| `4111 1111 1111 1111` (VISA) | Aprobada |
| `5555 5555 5555 4444` (Mastercard) | Aprobada |
| `4000 0000 0000 9995` | Rechazada: sin fondos |

Cualquier nombre, un vencimiento futuro (por ejemplo `12/30`) y un código de 3
dígitos.

## Dos detalles de la API que no son obvios

**Los listados vienen paginados.** `GET /products`, `/categories`, `/orders/my` y
`/users` devuelven un `Page` de Spring, así que los datos están en `.content` y no
en la raíz de la respuesta.

**El alta de productos no es JSON.** `POST /products` y `PUT /products/{id}`
reciben `multipart/form-data`, porque junto con los datos suben los archivos de
las fotos. Ahí se manda un `FormData` y **no** se declara el `Content-Type`: lo
tiene que poner el navegador, porque necesita agregarle el *boundary* que separa
cada parte. Es el único endpoint que se sale del molde.

Las fotos vuelven en Base64 dentro de `images`, y se muestran directo con
`src={`data:image/*;base64,${imagen}`}`, sin pedir otro endpoint.
