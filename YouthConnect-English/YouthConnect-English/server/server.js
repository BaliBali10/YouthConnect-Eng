// server/server.js
//
// Backend Node/Express de unescoYouth.
//
// Reads its configuration exclusively from environment variables
// (process.env) — nunca hardcodeadas — para poder desplegarse en distintos
// environments (local, staging, production) without changing the code:
//
//   - PORT                 → puerto en el que escucha el servidor.
//   - UNESCO_API_URL        → URL base desde donde se consultan datos de UNESCO
//                             (p. ej. tu propio proxy hacia la API OData del
//                             Instituto de Estadística de la UNESCO — UIS:
//                             https://api.uis.unesco.org/api/public/data).
//   - UNESCO_FALLBACK_IMG   → imagen de respaldo con temática UNESCO, expuesta
//                             en /config para que el frontend la use sin
//                             necesitar un rebuild.
//
// Requiere Node 18+ (usa el `fetch` global, sin dependencias extra para eso).

require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// --- Variables de entorno ---------------------------------------------

const PORT = process.env.PORT || 4000;

const UNESCO_API_URL = process.env.UNESCO_API_URL || null;

const UNESCO_FALLBACK_IMG =
  process.env.UNESCO_FALLBACK_IMG ||
  "https://commons.wikimedia.org/wiki/Special:FilePath/Logo%20UNESCO%20new.svg";

if (!UNESCO_API_URL) {
  // eslint-disable-next-line no-console
  console.warn(
    "[server] UNESCO_API_URL is not defined. The /unesco/* routes will return 503 " +
      "hasta que la configures en tu .env."
  );
}

// --- Rutas ---------------------------------------------------------------

// Config pública para el frontend: le permite leer valores basados en
// variables de entorno del backend en tiempo de ejecución, sin depender de
// que el bundle de React se haya construido con REACT_APP_* ya definidas.
app.get("/config", (_req, res) => {
  res.json({
    unescoFallbackImg: UNESCO_FALLBACK_IMG,
    unescoApiConfigured: Boolean(UNESCO_API_URL),
  });
});

// Proxy genérico hacia UNESCO_API_URL, para evitar que el navegador tenga
// que pegarle directo a UNESCO (CORS) y para poder cachear/adaptar la
// respuesta si hace falta más adelante.
app.get("/unesco/*", async (req, res) => {
  if (!UNESCO_API_URL) {
    return res.status(503).json({
      error: "UNESCO_API_URL is not configured in the backend.",
    });
  }

  const ruta = req.params[0];
  const query = req.url.includes("?") ? req.url.slice(req.url.indexOf("?")) : "";

  try {
    const respuesta = await fetch(`${UNESCO_API_URL}/${ruta}${query}`);
    if (!respuesta.ok) {
      throw new Error(`HTTP ${respuesta.status}`);
    }
    const datos = await respuesta.json();
    res.json(datos);
  } catch (error) {
    res.status(502).json({
      error: "No se pudo obtener datos desde UNESCO_API_URL.",
      detalle: error.message,
    });
  }
});

app.get("/", (_req, res) => {
  res.send("Backend de unescoYouth activo.");
});

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Servidor backend de unescoYouth escuchando en el puerto ${PORT}`);
});
