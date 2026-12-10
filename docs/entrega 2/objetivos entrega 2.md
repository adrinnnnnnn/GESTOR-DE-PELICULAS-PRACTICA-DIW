# Entrega 2: qué vamos a conseguir

En la Entrega 1 la web era un prototipo: se podía navegar, pero el login y las películas
eran de mentira. En esta entrega la web pasa a **funcionar de verdad**: cada usuario
entra con su cuenta, ve solo su colección y puede consultar el detalle de cada película.

## 1. Qué cambia para el usuario

| Antes (Entrega 1) | Ahora (Entrega 2) |
|---|---|
| Las películas de la página inicial estaban escritas a mano en el HTML. | Las películas se leen de un archivo de datos y se muestran solas. |
| El botón "Entrar" solo mostraba un mensaje simulado. | El login comprueba el usuario y la contraseña de verdad. |
| No había colección personal. | Cada usuario ve sus propias copias (formato y estado). |
| No había página de detalle. | Cada película tiene su página con toda su información. |
| Cualquiera podía ver todas las páginas. | La colección y el detalle solo se ven con la sesión iniciada. |
| No se podía cerrar sesión. | Hay un botón para cerrar la sesión. |

## 2. Historias de usuario que se completan

**HU1 - Ver la página inicial** *(se mejora)*
Las películas recientes salen del archivo de datos, no del HTML.
- Se cumple cuando: al añadir una película al archivo, aparece en el inicio sin tocar la página.

**HU2 - Iniciar sesión** *(pasa de simulada a real)*
- Se cumple cuando: con un usuario y contraseña correctos, se entra y se va a "Mis copias".
- Se cumple cuando: con datos incorrectos, se vuelve a ver el formulario con un mensaje que explica el error.

**HU3 - Ver mis copias** *(nueva)*
- Se cumple cuando: el usuario ve un listado solo con sus copias, con el título, el formato y el estado de cada una.
- Se cumple cuando: un usuario no puede ver las copias de otro.

**HU4 - Ver el detalle de una copia** *(nueva)*
- Se cumple cuando: al pulsar una copia se abre una página con el título, género, año, director y descripción de la película, y las copias que tiene el usuario.
- Se cumple cuando: la dirección de la página lleva el número de la película (por ejemplo, `/pelicula/2`).
- Se cumple cuando: si el número no existe, se muestra una página de "no encontrada" con el menú para volver.

**HU5 - Cerrar sesión** *(nueva)*
- Se cumple cuando: al pulsar "Cerrar sesión" se vuelve al inicio y ya no se puede ver la colección.

**HU8 - Proteger mi colección** *(nueva)*
Como usuario, quiero que nadie pueda ver mi colección sin iniciar sesión, para que mis datos estén protegidos.
- Se cumple cuando: si alguien escribe `/copias` o `/pelicula/1` en el navegador sin haber entrado, se le lleva al login.

## 3. Qué se consigue por dentro

- **Datos separados del diseño:** las películas y los usuarios están en archivos JSON. Para cambiar datos no hay que tocar las páginas.
- **Un único sitio para leer los datos:** un módulo (`dataProvider.js`) es el único que lee los archivos. Las rutas le piden los datos y las vistas solo los pintan.
- **Páginas que se generan solas:** con EJS, una sola plantilla sirve para todas las películas.
- **Sesiones:** el servidor recuerda quién ha entrado mientras navega por la web.
- **Rutas protegidas:** una comprobación común decide si se puede pasar o hay que ir al login.

## 4. Decisiones de diseño (DCU)

- **El menú cambia según la sesión:** sin sesión muestra "Login"; con sesión muestra "Mis copias", el nombre del usuario y "Cerrar sesión". Así siempre se sabe si se ha entrado o no.
- **Tras entrar, se va directo a "Mis copias":** es lo que el usuario quiere ver al iniciar sesión.
- **Mensajes de error claros:** si el login falla, se dice qué ha pasado y no se pierde lo escrito en el campo de usuario.
- **Estados en español:** en los datos el estado es `fine`, `damaged` o `lost`, pero en pantalla se ve "Buen estado", "Dañada" o "Perdida".
- **Mismo diseño de tarjetas:** las copias usan las mismas tarjetas que el inicio, para que la web se vea coherente.
- **Página de error con menú:** si algo falla, el usuario no se queda atascado y puede volver.

## 5. Cómo se comprobará

- Entrar con `usuario123` y ver solo sus 3 copias; entrar con `usuario456` y ver las suyas.
- Probar una contraseña incorrecta y ver el mensaje de error.
- Escribir `/copias` en el navegador sin sesión y comprobar que lleva al login.
- Abrir el detalle de una película y probar un número que no existe (`/pelicula/99`).
- Cerrar sesión y comprobar que ya no se puede ver la colección.
- Repetirlo en pantalla de ordenador y de móvil, y en la versión desplegada en Render.

