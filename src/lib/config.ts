/**
 * Configuración central del sitio.
 *
 * Edita este archivo para personalizar tu nombre, redes y datos
 * de contacto — todo el sitio se alimenta de aquí.
 */
export const siteConfig = {
  /** Tu nombre (se muestra en el hero, navbar y footer) */
  name: "Neme",
  fullName: "Jose Daniel Neme Jerez",
  /** Tu rol profesional */
  role: "Desarrollador Full-Stack",
  /** Email de contacto (usa el que quieras mostrar) */
  email: "josedanielnemejerez@gmail.com",
  /** Ubicación que quieres mostrar */
  location: "Alicante",
  /** Disponibilidad mostrada en el hero y en contacto */
  availability: "Full-stack · Remoto o híbrido",
  /** URL final del sitio (para metadata/SEO) */
  url: "https://example.com",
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
