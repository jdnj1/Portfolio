/**
 * Datos de los proyectos que se muestran en el portfolio.
 *
 * Cada proyecto genera su propia página de detalle en
 * /proyectos/[slug]: un resumen y una galería opcional de imágenes.
 *
 */
export type Project = {
  slug: string;
  title: string;
  tagline: string;
  year: string;
  role: string;
  stack: string[];
  /** Párrafos de la sección "resumen" */
  overview: string[];
  /** Rutas bajo public/images/projects/<slug>/ con su texto alternativo */
  images: { src: string; alt: string }[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "solv3d",
    title: "Solv3D",
    tagline: "Herramienta para representar problemas de física en un entorno virtual 2D y 3D",
    year: "2023",
    role: "Full-Stack",
    stack: ["Angular", "TypeScript", "MongoDB", "Node.js", "Bootstrap"],
    overview: [
      "Solv3D es una herramienta para alumnos y profesores que permite representar problemas de física en un entorno virtual 2D y 3D como complemento visual a las explicaciones del profesor.",
      "En el entorno se pueden configurar ejercicios de MRU o MRUA, ponerlos en movimiento para observar la interacción de las fuerzas y ajustar la posición, la velocidad, la masa y el tamaño de los objetos, además de alternar entre perspectiva 2D y 3D y ver los ejercicios en realidad aumentada desde el móvil.",
      "La herramienta también crea ejercicios a partir de su enunciado en texto gracias a la conexión con la API de OpenAI.",
    ],
    images: [
      { src: "/images/projects/solv3d/landing.png", alt: "Landing de la página web" },
      { src: "/images/projects/solv3d/my_projects.png", alt: "Página de los ejercicios y carpetas" },
      { src: "/images/projects/solv3d/project2D.png", alt: "Entorno virtual del ejercicio en 2D" },
      { src: "/images/projects/solv3d/project.png", alt: "Entorno virtual del ejercicio en 3D" },
    ],
    links: [
      { label: "Ver demo en YouTube", href: "https://www.youtube.com/watch?v=Vkbv5SNLKVI&t=4465s" },
    ],
  },
  {
    slug: "smartqr",
    title: "SmartQR",
    tagline: "Sistema de representación y accesibilidad para la Open API de Smart University",
    year: "2024",
    role: "Full-Stack",
    stack: ["Angular", "TypeScript", "MySQL", "Node.js", "Bootstrap", "Docker"],
    overview: [
      "Smart University expone datos de sensorización de la universidad (CO₂, temperatura, consumo eléctrico) solo a sus usuarios o mediante su OpenAPI, que devuelve un JSON difícil de interpretar para la mayoría.",
      "Para hacerlos accesibles, desarrollé paneles informativos con códigos QR que permiten consultar y compartir esos datos desde cualquier móvil y también en pantallas grandes.",
      "El proyecto, surgido de una necesidad real de un cliente, me permitió aplicar lo aprendido durante el grado y hoy está en producción en la Universidad de Alicante. Incluye además una zona privada de gestión para crear y configurar paneles, cuyo acceso requiere que un administrador registre al usuario.",
    ],
    images: [
      { src: "/images/projects/smartqr/inicio.jpg", alt: "Página de inicio" },
      { src: "/images/projects/smartqr/config_qr.jpg", alt: "Página de configuración de un QR" },
      { src: "/images/projects/smartqr/config_llamada.jpg", alt: "Página de configuración de una llamada" },
      { src: "/images/projects/smartqr/panel.png", alt: "Ejemplo de panel informativo" },
    ],
    links: [
      { label: "Ver código en GitHub", href: "https://github.com/jdnj1/My-university-QR" },
    ],
  },
  {
    slug: "mern-backend",
    title: "MERN Backend",
    tagline: "Backend en producción para calendario interactivo",
    year: "2025",
    role: "Backend",
    stack: ["Node.js", "Express", "MongoDB"],
    overview: [
      "Backend en producción para un calendario colaborativo que permite guardar, editar y eliminar notas y eventos en la fecha elegida. Este proyecto didáctico, en el que aprendí tecnologías como React y Vite, lo construí cuidando especialmente los esquemas de datos y sus validaciones para dejar un backend accesible y fácil de usar.",
    ],
    images: [
      { src: "/images/projects/mern-backend/crear_evento.jpeg", alt: "Modal para crear un nuevo evento" },
      { src: "/images/projects/mern-backend/vista_mes.jpeg", alt: "Vista del calendario por mes" },
      { src: "/images/projects/mern-backend/vista_semana.jpeg", alt: "Vista del calendario por semana" },
      { src: "/images/projects/mern-backend/vista_dia.jpeg", alt: "Vista del calendario por día" },
    ],
    links: [
      { label: "Ver código en GitHub", href: "https://github.com/jdnj1/React_MERN-backend" },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
