<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="200" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://coveralls.io/github/nestjs/nest?branch=master" target="_blank"><img src="https://coveralls.io/repos/github/nestjs/nest/badge.svg?branch=master#9" alt="Coverage" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Installation

```bash
$ npm install
// Incompatibilidad de la versión npm y bcrypt por temas de autorización del script
$ npm install-scripts approve bcrypt 
$ npm rebuild bcrypt --foreground-scripts
```

## Running the app

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Test

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Pendiente: separar el backend y crear un frontend en React

Actualmente NestJS maneja la base de datos, la autenticación y la generación de páginas con EJS. Esta lista sirve como guía para duplicar el proyecto más adelante, dejar NestJS como API y construir el frontend en otro repositorio. Los cambios que se describen a continuación todavía no están aplicados.

### 1. Quitar la generación de páginas del backend

- [ ] En `src/main.ts`, quitar `setBaseViewsDir(...)` y `setViewEngine('ejs')`.
- [ ] Quitar el middleware y el import de `method-override`: React enviará peticiones `PUT` y `DELETE` directamente.
- [ ] Trasladar las pantallas de `views/` a componentes y rutas de React: inicio, login, registro, alta y edición de productos.
- [ ] Trasladar los estilos y recursos propios de la interfaz al frontend. Conservar los archivos que siga necesitando la API, especialmente `public/uploads`.
- [ ] Después de reemplazar las vistas y sus referencias, eliminar EJS, `method-override` y los tipos asociados de las dependencias.

### 2. Convertir los controladores en una API JSON

- [ ] En `src/app.controller.ts`, quitar las rutas que únicamente muestran páginas. Exponer la consulta de productos desde el controlador de productos.
- [ ] En los controladores de productos y usuarios, reemplazar `@Render`, `@Redirect` y `res.redirect(...)` por respuestas JSON y códigos HTTP apropiados.
- [ ] Revisar los métodos con `@Res()`: devolver la respuesta explícitamente o dejar que NestJS la gestione retornando los datos sin ese decorador.
- [ ] Usar respuestas como `201` para creación, `400` para datos inválidos, `401` para credenciales inválidas, `404` para recursos inexistentes y `409` para un usuario ya registrado. React mostrará los mensajes y decidirá la navegación.
- [ ] Definir qué campos devuelve cada endpoint y excluir siempre la contraseña y su hash de las respuestas de usuarios.
- [ ] Revisar `UserService.createUser()`: actualmente captura el error al guardar y no lo propaga; la API debe poder distinguir un registro exitoso de uno fallido.

### 3. Completar y organizar los endpoints de productos

Los nombres siguientes son una propuesta; se pueden conservar las rutas actuales si se adapta el frontend a ellas.

- [ ] `GET /products`: agregar un endpoint que devuelva el resultado de `ProductService.getAll()` en JSON. Actualmente se usa para renderizar `/mystore/home`.
- [ ] `GET /products/:id`: adaptar la consulta individual, que actualmente renderiza `edit-product`.
- [ ] `POST /products`: devolver el producto creado en lugar de redirigir.
- [ ] `PUT /products/:id`: devolver el producto actualizado en lugar de redirigir.
- [ ] `DELETE /products/:id`: responder con una confirmación o con `204` sin cuerpo.
- [ ] Si se renombran las rutas, actualizar también sus referencias y pruebas. Opcionalmente, agregar un prefijo común como `/api`.

### 4. Adaptar la autenticación para React

Actualmente el login genera un JWT y lo guarda en `req.session.token`. Separar los repositorios no obliga a cambiar este mecanismo; conservar las sesiones permite hacer una primera migración con menos cambios.

- [ ] Hacer que `POST /user/login` devuelva JSON al autenticar y un error `401` si las credenciales no son válidas.
- [ ] Hacer que `POST /user/sign-up` responda con el resultado del registro, sin redirecciones.
- [ ] Cambiar el logout de `GET` a una operación como `POST /user/logout`, esperar a que termine la destrucción de la sesión, borrar la cookie y devolver una respuesta.
- [ ] Agregar un endpoint como `GET /user/me` para que React consulte al usuario autenticado al cargar o recargar la aplicación.
- [ ] Mantener `express-session`, su almacenamiento en MySQL y la configuración de cookies mientras se use este esquema. Si más adelante se elige JWT Bearer, adaptar conjuntamente el login, la validación, el almacenamiento del token y el cierre de sesión antes de quitar las sesiones.

### 5. Ajustar la protección de rutas

- [ ] En `src/middleware/auth/auth.middleware.ts`, reemplazar las redirecciones al login por respuestas `401`.
- [ ] Eliminar `global.isLoggedIn`: es una variable compartida por todos los usuarios. Obtener la identidad de la sesión y de `req.user` en cada petición.
- [ ] Revisar el registro del middleware en `AppModule` y `UserModule` para evitar aplicarlo dos veces.
- [ ] Actualizar las exclusiones públicas de login y registro al contrato final de rutas, y decidir si consultar productos requiere autenticación.
- [ ] Mantener la autorización en el backend aunque React también proteja sus pantallas.

### 6. Permitir la conexión desde el frontend

- [ ] En `src/main.ts`, habilitar CORS con `app.enableCors(...)`, autorizando explícitamente el origen de React; por ejemplo, `http://localhost:5173` si ese es su puerto de desarrollo.
- [ ] Si se conservan sesiones, habilitar `credentials: true` en CORS y enviar las peticiones desde React con `credentials: 'include'` en `fetch` o `withCredentials: true` en Axios. No combinar cookies con un origen CORS `*`.
- [ ] Verificar que las peticiones de preflight `OPTIONS` se resuelvan sin exigir una sesión.
- [ ] Para producción, configurar HTTPS y los atributos de cookie `httpOnly`, `secure` y `sameSite` según los dominios elegidos. Si frontend y API quedan en sitios distintos, revisar también las restricciones del navegador sobre cookies de terceros.
- [ ] Incorporar protección CSRF para las operaciones que modifican datos si la autenticación sigue dependiendo de cookies.

### 7. Mantener las imágenes y validar los datos

- [ ] Conservar la carga de imágenes de los controladores de productos mediante `FileInterceptor('image', ...)`.
- [ ] Desde React, enviar las imágenes con `FormData`, manteniendo el nombre de campo `image` y dejando que el navegador establezca el `Content-Type` con su boundary.
- [ ] Mantener o configurar una ruta estática específica para las imágenes de `public/uploads`, o trasladarlas a un almacenamiento externo. La API debe devolver una URL o una ruta que React pueda resolver contra el backend.
- [ ] Revisar los DTO y la configuración de `ValidationPipe`: validar los campos de usuarios y productos, transformar y validar `price` como número cuando llegue mediante `FormData`, y definir los campos permitidos.
- [ ] Validar tamaño y tipos permitidos de archivos, y asegurar que exista el directorio de subidas.

### 8. Configurar y ejecutar los dos repositorios

- [ ] Conservar en NestJS los servicios, las entidades, los repositorios de TypeORM, MySQL y el uso de bcrypt.
- [ ] Pasar a variables de entorno el puerto del backend, la conexión MySQL, los secretos de sesión/JWT y el origen permitido del frontend. Agregar un `.env.example` sin secretos reales.
- [ ] Unificar la configuración JWT repetida en `AppModule` y `UserModule` para evitar diferencias de secretos o expiración.
- [ ] Configurar en React una URL base para la API, por ejemplo `http://localhost:3000`, y centralizar las peticiones con `fetch` o Axios. Las variables del frontend son públicas y no deben contener secretos ni credenciales de MySQL.
- [ ] Ejecutar NestJS y React en puertos distintos durante el desarrollo. React se conectará a NestJS; únicamente NestJS se conectará a MySQL.
- [ ] Implementar en React formularios, navegación, estados de carga, mensajes de error y gestión del estado de autenticación.

### 9. Verificar la separación

- [ ] Actualizar las pruebas que esperan vistas EJS o redirecciones para comprobar JSON y códigos HTTP.
- [ ] Probar registro, login, consulta del usuario actual, acceso sin sesión, sesión expirada y logout.
- [ ] Probar listado, consulta, creación, edición y eliminación de productos, incluyendo imágenes y datos inválidos.
- [ ] Verificar desde el navegador la conexión entre ambos orígenes, las cookies y la recuperación de la sesión después de recargar React.
- [ ] Ejecutar `npm run build` y las pruebas correspondientes; documentar los comandos y las variables necesarias en cada repositorio.

Referencias: [controladores y respuestas de NestJS](https://docs.nestjs.com/controllers) y [configuración CORS](https://docs.nestjs.com/security/cors).

## mysql

mysql --user root

### Navegación y Bases de Datos

• SHOW DATABASES; — Lista todas las bases de datos disponibles en el servidor.
• USE nombre_bd; — Selecciona la base de datos con la que vas a trabajar.
• SELECT DATABASE(); — Te dice en qué base de datos estás parado actualmente.

### Tablas y Estructura

• SHOW TABLES; — Muestra todas las tablas de la base de datos activa.
• DESCRIBE nombre_tabla; — Muestra las columnas, tipos de datos y llaves de una tabla (también puedes usar DESC nombre_tabla;).
• SHOW CREATE TABLE nombre_tabla; — Muestra el código SQL exacto con el que se creó la tabla.

### Consultar Datos (Lectura)

• SELECT * FROM tabla LIMIT 10; — Muestra los primeros 10 registros de la tabla.
• SELECT col1, col2 FROM tabla WHERE condicion; — Filtra registros específicos (ej. WHERE id = 5 o WHERE nombre LIKE '%juan%').
• SELECT COUNT(*) FROM tabla; — Cuenta cuántos registros tiene la tabla en total.
• SELECT * FROM tabla ORDER BY id DESC LIMIT 5; — Muestra los últimos 5 registros agregados (ordenados de mayor a menor).

### Modificar Datos (Escritura)

• INSERT INTO tabla (col1, col2) VALUES ('val1', 'val2'); — Agrega un registro nuevo.
• UPDATE tabla SET col1 = 'nuevo_valor' WHERE id = 1; — Actualiza un dato existente (¡nunca olvides el WHERE o cambiarás toda la tabla!).
• DELETE FROM tabla WHERE id = 1; — Borra un registro específico (igual que arriba, usa siempre WHERE).

### Control de la Terminal (Sin punto y coma)

• \c — Cancela el comando actual si te equivocaste al escribir o te quedaste atrapado en ->.
• \G — Úsalo al final de un SELECT en lugar de ; (ej. SELECT * FROM tabla LIMIT 1\G) para ver los resultados en vertical; ideal cuando la tabla tiene muchas columnas y se desordena la pantalla.
• \q o exit; — Cierra la sesión de MySQL y vuelve a tu terminal normal.
Si estás haciendo alguna tarea puntual, como exportar un respaldo (dump) o crear usuarios y permisos, avísame y te paso los comandos específicos para eso.

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Ricardo Castillo](https://www.ricardocastillo.com)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](LICENSE).
