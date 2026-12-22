// ============================================================
// CONFIGURACIÓN CENTRAL DEL SITIO — editá aquí sin tocar el markup
// ============================================================

export const WHATSAPP_NUMBER = "5492216900406"; // sin + ni espacios
export const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hola! Me interesa crear la web de mi negocio con WEBPMARG."
);
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

export const SITE_NAME = "WEBPMARG";
export const SITE_DESCRIPTION =
  "Páginas web simples, rápidas y a precio justo para comercios chicos y medianos.";
export const SITE_URL = "https://www.webpmarg.com.ar";

export const SERVICES = [
  {
    icon: "layout",
    title: "Sitio web",
    description: "Qué hacés, dónde estás y cómo contactarte.",
  },
  {
    icon: "shop",
    title: "Tienda online",
    description: "Tus productos a la vista para vender las 24 horas.",
  },
  {
    icon: "search",
    title: "Aparecer en Google",
    description: "Optimizamos tu web para que te encuentren cuando te buscan.",
  },
  {
    icon: "support",
    title: "Soporte",
    description: "Cambios y ayuda después del lanzamiento. No te dejamos solo.",
  },
] as const;

// `image` es una captura en /public/trabajos. Si no hay, se muestra una portada con `colors`.
// Los que tienen `cabin: true` se muestran juntos en el bloque de cabañas; `place` aparece en su tarjeta
export const PROJECTS = [
  {
    name: "Hotel Nora",
    category: "Hotelería",
    url: "https://www.hotelnora.com.ar/",
    image: "/trabajos/hotel-nora.jpg",
    colors: "from-amber-500 to-rose-600",
    cabin: false,
    place: "",
  },
  {
    name: "La Andyna",
    category: "Turismo",
    url: "https://www.laandyna.com.ar/",
    image: "/trabajos/andyna.jpg",
    colors: "from-emerald-500 to-teal-700",
    cabin: true,
    place: "Caviahue, Neuquén",
  },
  {
    name: "Cabañas Tierrafiel",
    category: "Alojamiento",
    url: "https://www.tierrafiel.com/",
    image: "/trabajos/tierrafiel.jpg",
    colors: "from-green-700 to-stone-800",
    cabin: true,
    place: "Peralta Ramos, Mar del Plata",
  },
  {
    name: "Cabañas Las Juanas",
    category: "Alojamiento",
    url: "https://caba-alasjuanas.vercel.app/",
    image: "/trabajos/las-juanas.jpg",
    colors: "from-orange-600 to-amber-800",
    cabin: true,
    place: "Mar y Sol, Mar del Plata",
  },
  {
    name: "OPC",
    category: "Industria",
    url: "https://www.opcweb.com.ar/",
    image: "/trabajos/opc.jpg",
    colors: "from-red-500 to-zinc-800",
    cabin: false,
    place: "",
  },
];

// Lo que trae cada web de cabañas: se muestra en el bloque de alojamiento
export const CABIN_FEATURES = [
  { icon: "images", text: "Galería y ficha de cada cabaña" },
  { icon: "message", text: "Consultas de disponibilidad directo a tu WhatsApp" },
  { icon: "map", text: "Ubicación, mapa y cómo llegar" },
  { icon: "phone", text: "Pensada para reservar desde el celu" },
] as const;

// Cinta que corre debajo del hero
export const INCLUDED = [
  "Diseño a medida",
  "Pensada para celular",
  "Botón de WhatsApp",
  "Google Maps",
  "Galería de fotos",
  "SEO",
  "Google Analytics",
  "Carga rápida",
  "Sitio seguro (https)",
];

export const FAQ = [
  {
    question: "¿Cuánto sale una web?",
    answer:
      "Depende de lo que necesites: cantidad de secciones, si lleva tienda, textos, fotos. Contanos de tu negocio y te pasamos un presupuesto sin cargo, en el día.",
  },
  {
    question: "¿Cuánto tarda en estar online?",
    answer:
      "En general, unas 2 semanas desde que tenemos la info de tu negocio. Te vamos mostrando avances para que no haya sorpresas.",
  },
  {
    question: "¿Tengo que pagar antes de ver la web?",
    answer:
      "No. Primero la diseñamos y la ajustamos con vos. El pago se concreta recién cuando la aprobás.",
  },
  {
    question: "¿Puedo pedir cambios después de que se publica?",
    answer:
      "Sí. El soporte está incluido: si querés cambiar un precio, una foto o un texto, nos escribís y lo resolvemos.",
  },
  {
    question: "¿Voy a aparecer primero en Google?",
    answer:
      "Nadie serio puede prometerte el primer puesto. Lo que sí hacemos es optimizar tu web para que Google la entienda bien y te encuentren cuando buscan lo que ofrecés en tu zona.",
  },
];

export const PROCESS_STEPS = [
  {
    title: "Charlamos",
    description: "Nos escribís y entendemos qué necesita tu negocio. Sin compromiso.",
  },
  {
    title: "Diseñamos",
    description: "Te mostramos una propuesta y la ajustamos hasta que te guste.",
  },
  {
    title: "Publicamos",
    description: "Tu web queda online, lista para recibir clientes.",
  },
  {
    title: "Concretamos el pago",
    description: "Con todo aprobado, se concreta el pago y la web es tuya.",
  },
];

export const PLANS = [
  {
    name: "Básico",
    description: "Para empezar a estar online.",
    highlight: false,
    features: ["Hasta 5 secciones", "Botón de WhatsApp y formulario", "SEO básico"],
  },
  {
    name: "Profesional",
    description: "Para destacar y conseguir más clientes.",
    highlight: true,
    features: ["Hasta 10 secciones", "Diseño personalizado", "SEO avanzado + Google Analytics"],
  },
];

export const NAV_LINKS = [
  { label: "Servicios", href: "#servicios" },
  { label: "Trabajos", href: "#trabajos" },
  { label: "Cómo trabajamos", href: "#proceso" },
  { label: "Planes", href: "#planes" },
  { label: "Preguntas", href: "#preguntas" },
];
