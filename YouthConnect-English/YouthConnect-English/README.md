# YouthConnect

App móvil (web) de comunidad juvenil, construida con React + TailwindCSS. 6 pantallas: Home, Podcasts, Communities, Search, Causes y Profile.

> Nota sobre el nombre: el paquete de npm (`package.json`) se llama `unescoyouth` en minúsculas, porque npm no permite mayúsculas en nombres de paquete. La marca visible en toda la interfaz (headers, título de pestaña del navegador, perfil) es **YouthConnect**.

## Estructura

```
unescoyouth/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── LogoHeader.jsx   # header con ícono + "YouthConnect" (pantalla Home)
│   │   ├── BottomNav.jsx    # barra inferior de 6 pestañas
│   │   ├── SafeImage.jsx    # imagen con placeholder automático si falla o no existe
│   │   ├── Feed.jsx         # publicaciones principales (Home)
│   │   ├── Podcasts.jsx     # feed de podcasts con reproductor completo
│   │   ├── Communities.jsx  # News, Daily Messages, Peace Comics, Mental Health (vía unescoApi.js)
│   │   ├── Search.jsx       # "For You": recomendaciones literarias sobre temas UNESCO (vía unescoApi.js)
│   │   ├── Causes.jsx       # causas seguidas + donar + buscar organización (vía unescoApi.js)
│   │   └── Profile.jsx      # perfil estilo Instagram con menú de ajustes
│   ├── services/
│   │   └── unescoApi.js     # capa de datos: fetch real con respaldo local automático
│   ├── data/
│   │   └── mock.js          # datos de ejemplo (usados como respaldo por unescoApi.js)
│   ├── App.js                # marco de teléfono + navegación entre pantallas
│   ├── index.js
│   └── index.css
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## Instalación y ejecución

```bash
npm install
npm start
```

Se abre en [http://localhost:3000](http://localhost:3000).

## Paleta de colores

| Uso | Color |
|---|---|
| Primario | `#1CABE2` |
| Blanco | `#FFFFFF` |
| Gris claro (fondos) | `#F5F5F5` |
| Texto principal | `#333333` |

## Capa de datos: `src/services/unescoApi.js`

Este archivo centraliza todas las llamadas a datos externos (noticias, cómics de la paz,
salud mental, recomendaciones literarias, causas, organizaciones y donaciones).

**Cómo funciona:**
- Si defines la variable de entorno `REACT_APP_UNESCO_API_BASE` (por ejemplo, en un archivo
  `.env` en la raíz del proyecto), cada función intentará pedir los datos reales a
  `${REACT_APP_UNESCO_API_BASE}/<ruta>` — normalmente tu propio backend, que a su vez
  puede consultar UNESCO/UIS sin los problemas de CORS que tendría el navegador directamente.
- Si la variable no está definida, o el fetch falla por cualquier motivo (sin conexión,
  CORS, 404, etc.), la función cae automáticamente a los datos de ejemplo en `src/data/mock.js`,
  para que la app nunca se rompa mientras desarrollas.

Ejemplo de `.env`:
```
REACT_APP_UNESCO_API_BASE=https://api.tuservidor.com
```

**Por qué no llama directamente a unesco.org desde el navegador:** UNESCO no ofrece una
única API pública abierta y con CORS habilitado para "noticias" o "publicaciones" genéricas.
La fuente pública más estable es la API OData del Instituto de Estadística de la UNESCO (UIS):
`https://api.uis.unesco.org/api/public/data`, pensada para consumirse desde un servidor.
Por eso este proyecto está listo para conectarse a tu propio backend (que sí puede llamar a
UNESCO/UIS sin restricciones) en cuanto lo tengas.

## Correcciones y novedades de esta versión

1. **`services/unescoApi.js`**: nueva capa de datos con funciones `fetchNews`,
   `fetchMensajesDiarios`, `fetchComicsPaz`, `fetchRecursosSaludMental`,
   `fetchRecomendacionesLiterarias`, `fetchCausesSeguidas`, `fetchOrganizaciones` y
   `enviarDonacion`, todas con respaldo local automático.
2. **`Communities.jsx`** ahora usa esas funciones (con estado de carga) para sus 4
   secciones: News, Daily Messages, Peace Comics y Mental Health.
3. **`Search.jsx`** ("For You") obtiene las recomendaciones literarias desde el servicio,
   con búsqueda local por título/autor/tema y chips de temas populares como filtro rápido.
4. **`Causes.jsx`**: las causas seguidas y la lista de organizaciones también vienen del
   servicio; el botón "Donate" (tanto en una causa seguida como en una organización
   encontrada por nombre) abre un modal que llama a `enviarDonacion(...)`.
5. **Imagen del feed corregida**: `SafeImage.jsx` muestra un placeholder si la URL falla
   o está vacía — la primera publicación del feed lo usa como caso de prueba.
6. **Nombre de marca**: toda la interfaz (header, pestaña del navegador, perfil) ahora
   muestra **YouthConnect**. El nombre interno del paquete de npm sigue en minúsculas
   (`unescoyouth`) por requisito de npm.

## Notas

- El ícono principal de la marca es una insignia genérica (no un logo de terceros como
  UNESCO), para evitar reproducir marcas registradas sin autorización.
- La donación es una simulación (`enviarDonacion` en `unescoApi.js`): no procesa pagos
  reales. Para eso necesitas integrar un proveedor de pagos (Stripe, PayPal, etc.) en tu
  backend y apuntar `REACT_APP_UNESCO_API_BASE` ahí.
