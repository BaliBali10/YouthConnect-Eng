// src/services/unescoApi.js
//
// Single integration point for public UNESCO data and the app backend.
//
// IMPORTANT — léelo antes de usar en producción:
// UNESCO no publica una sola API REST pública y abierta para "noticias" o
// "publicaciones" que se pueda llamar directamente desde el navegador (la mayoría
// de sus fuentes están pensadas para consumirse desde un servidor, y muchas
// bloquean CORS). La fuente pública más estable es la API OData del Instituto
// de Estadística de la UNESCO (UIS): https://api.uis.unesco.org/api/public/data
//
// Como referencia editorial para curar noticias, mensajes, cómics y recursos
// de salud mental, este archivo toma como base el contenido publicado en:
//   - https://www.unesco.org/es
//   - https://www.unesco.org/en/partnerships/goodwill-ambassadors
// (No son combinables en una sola API, así que se usan como fuente de
// referencia/estilo, no como endpoint en vivo — ver detalle abajo.)
//
// Por eso este archivo sigue un patrón "API real con respaldo local":
// 1. Si defines REACT_APP_UNESCO_API_URL en tu archivo .env, cada función
//    intenta pedir los datos ahí primero — típicamente la URL de tu propio
//    backend Node (ver /server), que a su vez lee UNESCO_API_URL en el
//    servidor y consulta UNESCO/UIS sin problemas de CORS.
// 2. Si la variable no está definida, o el fetch falla (sin conexión, CORS, 404, etc.),
//    la función cae automáticamente a los datos de ejemplo en `src/data/mock.js`,
//    para que la app nunca se rompa mientras desarrollas.
//
// Cuando tengas tu backend real, solo define REACT_APP_UNESCO_API_URL
// (ej. en un archivo .env: REACT_APP_UNESCO_API_URL=http://localhost:4000)
// y estas funciones empezarán a usarlo automáticamente, sin tocar los componentes.
//
// IMPORTANT (Create React App): en el navegador solo están disponibles las
// variables de entorno que empiezan con REACT_APP_ — es una restricción de
// CRA, no de este archivo. Por eso aquí se lee
// process.env.REACT_APP_UNESCO_API_URL y no process.env.UNESCO_API_URL a
// secas (esa variable "pura" se usa del lado del backend, en /server).

import {
  NEWS as NEWS_MOCK,
  CANALES as MENSAJES_MOCK,
  COMICS_PAZ as COMICS_MOCK,
  RECURSOS_SALUD_MENTAL as SALUD_MENTAL_MOCK,
  RECOMENDACIONES_LITERARIAS as LITERARIAS_MOCK,
  CAUSAS_SEGUIDAS as CAUSAS_MOCK,
  ORGANIZACIONES_DONACION as ORGANIZACIONES_MOCK,
} from "../data/mock";

const API_BASE =
  process.env.REACT_APP_UNESCO_API_URL ||
  process.env.REACT_APP_UNESCO_API_BASE ||
  process.env.REACT_APP_BACKEND_API_BASE ||
  null;

/**
 * Helper interno: intenta un fetch real contra `${API_BASE}${path}`.
 * Si no hay API_BASE configurada, o el fetch falla por cualquier motivo,
 * devuelve `fallback` en su lugar y deja un aviso en consola (solo en desarrollo).
 */
async function obtenerConRespaldo(path, fallback, options = {}) {
  if (!API_BASE) {
    return fallback;
  }
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: { Accept: "application/json" },
      ...options,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status} en ${path}`);
    const data = await res.json();
    return data;
  } catch (error) {
    if (process.env.NODE_ENV !== "production") {
      // eslint-disable-next-line no-console
      console.warn(
        `[unescoApi] No se pudo obtener "${path}", usando datos de ejemplo. Detalle:`,
        error.message
      );
    }
    return fallback;
  }
}

/** News relevantes (cumbres, convocatorias, becas, etc.) */
export async function fetchNews() {
  return obtenerConRespaldo("/unesco/noticias", NEWS_MOCK);
}

/** Daily Messages / canales de comunidad (dato propio de la app, no de UNESCO) */
export async function fetchMensajesDiarios() {
  return obtenerConRespaldo("/comunidad/mensajes-diarios", MENSAJES_MOCK);
}

/** Peace Comics: material educativo ilustrado sobre resolución de conflictos */
export async function fetchComicsPaz() {
  return obtenerConRespaldo("/unesco/comics-paz", COMICS_MOCK);
}

/** Recursos de salud mental para jóvenes */
export async function fetchRecursosSaludMental() {
  return obtenerConRespaldo("/comunidad/salud-mental", SALUD_MENTAL_MOCK);
}

/** Recomendaciones literarias relacionadas con temas UNESCO (para la pantalla "For You") */
export async function fetchRecomendacionesLiterarias() {
  return obtenerConRespaldo("/unesco/recomendaciones-literarias", LITERARIAS_MOCK);
}

/** Causes seguidas por el usuario actual */
export async function fetchCausesSeguidas() {
  return obtenerConRespaldo("/usuario/causas-seguidas", CAUSAS_MOCK);
}

/** Organizaciones disponibles para donar, con filtro opcional por nombre */
export async function fetchOrganizaciones(query = "") {
  const datos = await obtenerConRespaldo("/donaciones/organizaciones", ORGANIZACIONES_MOCK);
  if (!query) return datos;
  return datos.filter((o) =>
    o.nombre.toLowerCase().includes(query.toLowerCase())
  );
}

/**
 * Envía una donación. En este proyecto NO procesa pagos reales — para eso
 * necesitas integrar un proveedor de pagos (Stripe, PayPal, etc.) en tu backend.
 * Aquí solo simula la llamada para que la UI tenga un flujo completo de ejemplo.
 */
export async function enviarDonacion({ organizacion, monto }) {
  if (!API_BASE) {
    // Simulación local: espera breve y resuelve con éxito.
    await new Promise((resolve) => setTimeout(resolve, 600));
    return { ok: true, simulado: true, organizacion, monto };
  }
  try {
    const res = await fetch(`${API_BASE}/donaciones`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ organizacion, monto }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (error) {
    if (process.env.NODE_ENV !== "production") {
      // eslint-disable-next-line no-console
      console.warn("[unescoApi] Falló el envío real de la donación:", error.message);
    }
    return { ok: false, simulado: true, organizacion, monto };
  }
}
