// Sample data. In a real app, it would come from an API.

// Fallback images con temática UNESCO. <SafeImage /> las usa como
// segundo intento cuando la imagen original de una publicación no carga
// (ver Feed.jsx). Curadas tomando como referencia lo que UNESCO muestra en
// sus páginas oficiales:
//   - https://www.unesco.org/es (logo institucional y noticias/publicaciones)
//   - https://www.unesco.org/en/partnerships/goodwill-ambassadors (embajadores)
// Nota: ambas páginas no exponen una API pública combinable directamente
// (ver también el comentario al inicio de services/unescoApi.js), así que
// se usan como referencia visual/editorial, no como fuente de datos en vivo.
export const UNESCO_FALLBACK_IMAGENES = {
  // Logo oficial de UNESCO (Wikimedia Commons, uso libre)
  logo: "https://commons.wikimedia.org/wiki/Special:FilePath/Logo%20UNESCO%20new.svg",
  // Sede de UNESCO en París, contexto de embajadores/eventos institucionales
  embajadores:
    "https://commons.wikimedia.org/wiki/Special:FilePath/Paris%20-%20UNESCO%20(29986221081).jpg",
  // Imagen genérica de tipo "publicación" (libros/lectura)
  publicaciones:
    "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=900&q=80",
};

// Imagen de respaldo activa, configurable por variable de entorno.
//
// IMPORTANT (Create React App): en el navegador, `process.env` solo expone
// las variables que empiezan con `REACT_APP_` — CRA las reemplaza en tiempo
// de build. Por eso esta variable se define en tu `.env` como
// REACT_APP_UNESCO_FALLBACK_IMG y se lee aquí como
// process.env.REACT_APP_UNESCO_FALLBACK_IMG. Si no está definida, se usa el
// logo de UNESCO como valor por defecto para que la app nunca se quede sin
// imagen de respaldo.
export const UNESCO_FALLBACK_IMG =
  process.env.REACT_APP_UNESCO_FALLBACK_IMG || UNESCO_FALLBACK_IMAGENES.logo;

export const EMBAJADORES_REELS = [
  { id: 1, nombre: "Mariana", avatar: "https://i.pravatar.cc/100?img=47" },
  { id: 2, nombre: "Kofi", avatar: "https://i.pravatar.cc/100?img=13" },
  { id: 3, nombre: "Yuki", avatar: "https://i.pravatar.cc/100?img=44" },
  { id: 4, nombre: "Amir", avatar: "https://i.pravatar.cc/100?img=51" },
  { id: 5, nombre: "Clara", avatar: "https://i.pravatar.cc/100?img=25" },
];

// Nota: la primera publicación usa intencionalmente una URL que puede fallar,
// para probar el fallback de <SafeImage />. Las demás son válidas.
export const PUBLICACIONES = [
  {
    id: 1,
    categoria: "Climate Action",
    titulo: "Our Voices for the Planet",
    descripcion:
      "Join the global movement of young activists calling for concrete action on climate change. Your voice matters.",
    imagen: "", // no image available yet -> should show placeholder
    likes: 1240,
    comentarios: 84,
  },
  {
    id: 2,
    categoria: "Digital Education",
    titulo: "Bridging the Digital Divide",
    descripcion:
      "We explore how access to digital tools is transforming learning in underserved communities.",
    imagen:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&q=80",
    likes: 942,
    comentarios: 39,
  },
  {
    id: 3,
    categoria: "Mental Health",
    titulo: "Let's Talk Without Fear",
    descripcion:
      "Young people from 12 countries share their stories to break the stigma surrounding adolescent mental health.",
    imagen:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900&q=80",
    likes: 1587,
    comentarios: 121,
  },
];

export const PODCAST_DESTACADO = {
  titulo: "Let's Talk About Youth Mental Health",
  descripcion:
    "Together with experts, we discuss practical tools for self-care and emotional well-being today.",
  audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
};

export const PODCASTS = [
  {
    id: 1,
    titulo: "Ep. 12: Technology for Social Good",
    autor: "Voces de Cambio",
    descripcion:
      "Special guest Sofia Chen shares how she designed an app to combat bullying.",
    cover: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=200&q=80",
    duracion: "18:30",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    id: 2,
    titulo: "Ep. 11: Youth Leadership and Participation",
    autor: "Ambassadors of Tomorrow",
    descripcion: "How do you start a community project at your school or neighborhood? A step-by-step guide.",
    cover: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=200&q=80",
    duracion: "24:15",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    id: 3,
    titulo: "Ep. 10: Sostenibilidad desde el Hogar",
    autor: "Planeta Joven",
    descripcion: "Small everyday actions that make a real difference to your daily ecological footprint.",
    cover: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=200&q=80",
    duracion: "15:45",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  },
];

// --- Communities: 4 secciones internas ---

export const NEWS = [
  {
    id: 1,
    titulo: "New Youth Climate Action Summit Opens Registration",
    fecha: "Hace 2 horas",
  },
  {
    id: 2,
    titulo: "UNESCO Launches Grant for Digital Literacy Projects",
    fecha: "Ayer",
  },
  {
    id: 3,
    titulo: "Open Call: 2026 World Youth Forum",
    fecha: "3 days ago",
  },
];

export const CANALES = [
  {
    id: 1,
    nombre: "#MentalHealthGroup",
    mensaje: "What did you think of the latest episode...",
    hace: "Hace 5m",
    noLeido: true,
  },
  {
    id: 2,
    nombre: "#ChileClimateAction",
    mensaje: "Hola chicos, recuerden que la reforestac...",
    hace: "Hace 12m",
    noLeido: true,
  },
  {
    id: 3,
    nombre: "#ChildrensRights",
    mensaje: "Sharing this great infographic I prepared...",
    hace: "Hace 1h",
    noLeido: false,
  },
  {
    id: 4,
    nombre: "#DigitalInclusion",
    mensaje: "Ya tenemos los primeros 10 computadores...",
    hace: "Ayer",
    noLeido: false,
  },
];

export const COMICS_PAZ = [
  {
    id: 1,
    titulo: "El Puente",
    resumen: "Dos comunidades vecinas encuentran una forma creativa de resolver un conflicto por el agua.",
    portada: "https://images.unsplash.com/photo-1611457194403-d3aca4cf9d11?w=400&q=80",
  },
  {
    id: 2,
    titulo: "Voces en el Aula",
    resumen: "A story about school mediation told by high school students.",
    portada: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=80",
  },
  {
    id: 3,
    titulo: "Seeds of Dialogue",
    resumen: "A collaborative comic created by young people from 5 countries about peaceful conflict resolution.",
    portada: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&q=80",
  },
];

export const RECURSOS_SALUD_MENTAL = [
  {
    id: 1,
    titulo: "Mindful Breathing in 5 Minutes",
    tipo: "Ejercicio guiado",
    duracion: "5 min",
  },
  {
    id: 2,
    titulo: "How to Talk About Your Feelings with Friends",
    tipo: "Article",
    duracion: "6 min de lectura",
  },
  {
    id: 3,
    titulo: "24/7 Youth Support Line",
    tipo: "Recurso de ayuda",
    duracion: "Disponible siempre",
  },
];

// --- Search: recomendaciones literarias "For You" ---

export const RECOMENDACIONES_LITERARIAS = [
  {
    id: 1,
    titulo: "Cartas a un Joven Poeta",
    autor: "Rainer Maria Rilke",
    tema: "Education and Creativity",
    portada: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&q=80",
    resumen: "An intimate reflection on the art of creating and living with purpose, often cited in educational programs.",
  },
  {
    id: 2,
    titulo: "Historia de dos ciudades vecinas",
    autor: "UNESCO Youth Collective",
    tema: "Patrimonio Cultural",
    portada: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&q=80",
    resumen: "Short stories about how two border communities preserve their shared heritage.",
  },
  {
    id: 3,
    titulo: "The Ocean That Unites Us",
    autor: "Amara N'Diaye",
    tema: "Sostenibilidad",
    portada: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=300&q=80",
    resumen: "A poetic essay about the relationship between coastal cultures and ocean protection.",
  },
  {
    id: 4,
    titulo: "Voces sin Fronteras",
    autor: "Varios autores",
    tema: "Intercultural Dialogue",
    portada: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&q=80",
    resumen: "An anthology by young writers from different continents about identity and belonging.",
  },
];

export const TEMAS_POPULARES = [
  "#ChildrensRights",
  "#Voluntariado",
  "#MentalHealth",
  "#Clima",
  "#GenderEquality",
  "#EducationForAll",
];

// --- Causes: seguidas + donación ---

export const CAUSAS_SEGUIDAS = [
  {
    id: 1,
    nombre: "Education for All",
    organizacion: "UNESCO",
    progreso: 78,
    descripcion: "Access to quality education for girls and boys in conflict zones.",
  },
  {
    id: 2,
    nombre: "Agua Limpia y Saneamiento",
    organizacion: "Water.org",
    progreso: 45,
    descripcion: "Infraestructura de agua potable en comunidades rurales.",
  },
  {
    id: 3,
    nombre: "Gender Equality",
    organizacion: "ONU Mujeres",
    progreso: 60,
    descripcion: "Scholarship and mentoring programs for girls in STEM.",
  },
];

export const ORGANIZACIONES_DONACION = [
  { id: 1, nombre: "UNESCO", categoria: "Education and Culture" },
  { id: 2, nombre: "UNICEF", categoria: "Children's Rights" },
  { id: 3, nombre: "Water.org", categoria: "Agua y Saneamiento" },
  { id: 4, nombre: "ONU Mujeres", categoria: "Gender Equality" },
  { id: 5, nombre: "International Red Cross", categoria: "Humanitarian Aid" },
];

// --- Profile ---

export const PERFIL = {
  nombre: "YouthConnect",
  usuario: "@joven.embajador",
  avatar: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=300&q=80",
  bio: "Young ambassador 🌍 | Education, culture, and peace | Sharing my journey toward a fairer world ✨",
  stats: { publicaciones: 24, seguidores: "1.2k", siguiendo: 186 },
};

export const PERFIL_POSTS = [
  "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=300&q=80",
  "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=300&q=80",
  "https://images.unsplash.com/photo-1503455637927-730bce8583c0?w=300&q=80",
  "https://images.unsplash.com/photo-1544717305-2782549b5136?w=300&q=80",
  "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=300&q=80",
  "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=300&q=80",
];

export const PERFIL_SHORTS = [
  { id: 1, miniatura: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=300&q=80", views: "3.4k" },
  { id: 2, miniatura: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=300&q=80", views: "1.9k" },
  { id: 3, miniatura: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=300&q=80", views: "5.2k" },
];

export const PERFIL_COMUNIDADES = [
  { id: 1, nombre: "#ChileClimateAction", rol: "Moderator", members: 342 },
  { id: 2, nombre: "#MentalHealthGroup", rol: "Member", members: 128 },
  { id: 3, nombre: "#ArteYSocial", rol: "Member", members: 87 },
];

export const PERFIL_CAUSAS = CAUSAS_SEGUIDAS;
