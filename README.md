# Mesa Llena — Tercera entrega

E-commerce de juegos de mesa. TPO de Aplicaciones Interactivas — UADE — 2.º cuatrimestre 2026.

El estado global pasó a **Redux Toolkit** (`mesa-llena-frontend/src/store/`: un slice por entidad, `createAsyncThunk`, `useSelector` y `useDispatch`) y las requests a **axios**, con interceptores. El token vive solo en el store, sin `localStorage`: al recargar la página hay que volver a ingresar. El panel de la tienda suma la sección **Ventas**, con todas las compras de los compradores.

> La **segunda entrega** (useState, props y fetch) está en otro repositorio: https://github.com/tomasszk/mesa-llena-entrega-2

## Qué hay adentro

| Carpeta | Qué es |
|---|---|
| [`mesa-llena-frontend/`](mesa-llena-frontend) | React 18 + Vite + react-router-dom + Redux Toolkit + axios |
| [`tpo-backend/`](tpo-backend) | API REST: Spring Boot 3 + Spring Data JPA + MySQL + Spring Security (JWT) |

Cada carpeta tiene su propio README con el detalle.

## Cómo levantarlo

Hace falta Java 17 o más nuevo, Node 18 o más nuevo y MySQL 8.

**1. Crear el esquema vacío** en MySQL Workbench (las tablas las crea Hibernate solo):

```sql
CREATE DATABASE ecommerce;
```

**2. Poner la contraseña de MySQL.** En `tpo-backend/src/main/resources/`, copiar
`application.properties.example` como `application.properties` y reemplazar
`CAMBIAR_POR_TU_PASSWORD` por la contraseña de su MySQL. Ese archivo no se sube al
repositorio (está en el `.gitignore`).

**3. Backend**, desde la carpeta `tpo-backend/`:

```powershell
.\mvnw.cmd spring-boot:run
```

En macOS o Linux: `./mvnw spring-boot:run`. Queda escuchando en `http://localhost:4002`.
La primera vez que arranca contra el esquema vacío carga solo el catálogo inicial:
8 juegos con fotos, 4 categorías y 2 cuentas de comprador.

**4. Frontend**, desde la carpeta `mesa-llena-frontend/`:

```powershell
npm install
```

```powershell
npm run dev
```

Abrir `http://localhost:5173`.

## Cuentas para probar

| Rol | Email | Contraseña |
|---|---|---|
| Tienda (ADMIN) | `admin@juegosdemesa.com` | `admin1234` |
| Comprador | `sofia@mail.com` | `123456` |
| Comprador | `martin@mail.com` | `123456` |

También se puede crear una cuenta nueva desde "Crear cuenta": entra como comprador.

## Pago simulado

El enunciado pide el checkout "sin procesamiento de pago": no se cobra nada. Igual la
compra pide una tarjeta, que el backend valida y aprueba o rechaza. Tarjetas de prueba
(cualquier nombre, vencimiento 12/30, código 123):

| Número | Marca | Resultado |
|---|---|---|
| 4111 1111 1111 1111 | VISA | aprobada |
| 5555 5555 5555 4444 | Mastercard | aprobada |
| 4000 0000 0000 9995 | — | rechazada (sin fondos) |

De la tarjeta solo se guardan la marca y los últimos 4 números.

## Colección de Insomnia

`tpo-backend/insomnia-tpo.json` tiene todos los endpoints con sus casos de error. Las
instrucciones para correrla están en el README del backend.

## Historial

Este repositorio junta en un solo lugar las dos partes de la entrega, listas para
descargar. El historial de commits completo está en los repositorios de trabajo, en la
rama `entrega-3`:

- Backend: https://github.com/tomidelia/API
- Frontend: https://github.com/tomasszk/mesa-llena-frontend
