/**
 * Configuración central del sitio.
 *
 */
/**
 * Configuración central del sitio.
 *
 * Contiene nombre, redes y datos de contacto que se muestran en la web.
 */
export const siteConfig = {
  /** Nombre corto (se muestra en el hero, navbar y footer) */
  name: "Neme",
  fullName: "Jose Daniel Neme Jerez",
  /** Rol profesional */
  role: "Desarrollador Full-Stack",
  /** Email de contacto visible en la web */
  email: "josedanielnemejerez@gmail.com",
  /** Ubicación que se muestra en la web */
  location: "Alicante",
  /** Disponibilidad mostrada en el hero y en contacto */
  availability: "Full-stack · Remoto o híbrido",
  /** URL final del sitio (para metadata/SEO) */
  url: "https://portfolio-neme.vercel.app/",
  /** Descripción corta para SEO */
  description:
    "Portfolio de Neme, desarrollador full-stack. Construyo productos web de principio a fin: interfaces, APIs y bases de datos.",
  socials: {
    github: "https://github.com/jdnj1",
    linkedin: "https://www.linkedin.com/in/jose-daniel-neme-jerez-347625223",
  },
  navLinks: [
    { href: "#inicio", label: "Inicio" },
    { href: "#sobre-mi", label: "Sobre mí" },
    { href: "#proyectos", label: "Proyectos" },
    { href: "/guestbook", label: "Guestbook" },
  ],
} as const;
