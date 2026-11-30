// Ícones desenhados para a Axyron (traço 1.6, cantos firmes, linguagem de desenho técnico).
const Base = ({ children, size = 24, className = "", title, ...rest }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden={title ? undefined : true}
    role={title ? "img" : undefined}
    {...rest}
  >
    {title && <title>{title}</title>}
    {children}
  </svg>
);

/* ---------- marca ---------- */
// Globo com rotor de três pás, a partir do logo da Axyron.
export const Marca = ({ size = 36, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden="true">
    <circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" strokeWidth="2.4" />
    <path d="M24 3c-7 6-7 36 0 42M24 3c7 6 7 36 0 42M4.5 18h39M4.5 30h39" fill="none" stroke="currentColor" strokeWidth="1.2" opacity=".35" />
    <g fill="var(--color-epi)">
      <path d="M24 24 L22.6 8.5 Q24 6.4 25.4 8.5 Z" />
      <path d="M24 24 L22.6 8.5 Q24 6.4 25.4 8.5 Z" transform="rotate(120 24 24)" />
      <path d="M24 24 L22.6 8.5 Q24 6.4 25.4 8.5 Z" transform="rotate(240 24 24)" />
    </g>
    <circle cx="24" cy="24" r="3" fill="currentColor" />
  </svg>
);

export const Logo = ({ claro = false, className = "" }) => (
  <span className={`inline-flex items-center gap-2.5 ${claro ? "text-fibra" : "text-aco"} ${className}`}>
    <Marca size={34} />
    <span className="leading-none" style={{ fontVariationSettings: '"wdth" 125' }}>
      <span className="block text-[1.05rem] font-extrabold tracking-[0.02em]">AXYRON</span>
      <span className="block text-[0.62rem] font-semibold tracking-[0.42em] opacity-70">GLOBAL</span>
    </span>
  </span>
);

/* ---------- serviços ---------- */
export const Pa = (p) => (
  <Base {...p}>
    <path d="M5.5 19.5C9 15.5 15 8 19.2 3.6c.9.6 1.2 1.6.8 2.6C17.4 11 12 16.8 7.2 21" />
    <circle cx="5.6" cy="19.8" r="1.7" />
    <path d="M12 12.6l1.6 1.4M14.6 9.6l1.6 1.3" />
  </Base>
);
export const Turbina = (p) => (
  <Base {...p}>
    <path d="M12 10.6V21M8.5 21h7" />
    <circle cx="12" cy="9" r="1.4" />
    <path d="M12 7.6V2.4M13.2 9.8l4.6 2.7M10.8 9.8l-4.6 2.7" />
  </Base>
);
export const Torre = (p) => (
  <Base {...p}>
    <path d="M10.2 21l.9-14h1.8l.9 14M9 21h6M10.7 12h2.6M10.4 16.5h3.2" />
    <rect x="9.6" y="3.2" width="6.2" height="2.6" rx=".6" />
    <path d="M17.6 9.5l2.4-1M18 12.5h2.6" />
  </Base>
);
export const Plataforma = (p) => (
  <Base {...p}>
    <path d="M3 11h18M6 11l-.8 7.5M18 11l.8 7.5M9.3 11v7.5M14.7 11v7.5" />
    <path d="M10 11l2-7.5 2 7.5M10.9 7.6h2.2" />
    <path d="M2 20.5c1.3-1 2.7-1 4 0s2.7 1 4 0 2.7-1 4 0 2.7 1 4 0 2.7-1 4 0" />
  </Base>
);
export const Corda = (p) => (
  <Base {...p}>
    <rect x="7.5" y="2.5" width="8" height="12.5" rx="4" />
    <path d="M15.5 6.2l-2.6 4.6" />
    <path d="M11.5 15c0 2.2 2.6 2.4 2.6 4.4 0 1-.5 1.6-1 2.1" />
  </Base>
);
export const Rolo = (p) => (
  <Base {...p}>
    <rect x="3.5" y="3" width="13" height="5" rx="1.4" />
    <path d="M16.5 5.5h3v5H11v2.6" />
    <rect x="9.8" y="13.1" width="2.4" height="8" rx="1" />
  </Base>
);
export const Manometro = (p) => (
  <Base {...p}>
    <circle cx="12" cy="13.5" r="7" />
    <path d="M12 13.5l3.4-3.4M12 3v3.5M10 3h4M7.4 13.5h1.2M15.4 13.5h1.2M12 18v1" />
  </Base>
);
export const AltoForno = (p) => (
  <Base {...p}>
    <path d="M6.5 21V10.5L9 4h6l2.5 6.5V21z" />
    <path d="M10 21v-5h4v5M6.5 10.5h11" />
    <path d="M18.5 15h2.5v6" />
  </Base>
);
export const Parada = (p) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="5.6" />
    <circle cx="12" cy="12" r="2.2" />
    <path d="M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6M5.5 5.5l1.8 1.8M16.7 16.7l1.8 1.8M5.5 18.5l1.8-1.8M16.7 7.3l1.8-1.8" />
  </Base>
);
export const Solda = (p) => (
  <Base {...p}>
    <path d="M3.5 20.5l7.5-7.5M11 13l3.2-3.2 1.8 1.8L12.8 14.8z" />
    <path d="M17.2 7.4l2.1-2.1M17.8 10.6h2.8M13.6 6.2V3.4" />
    <path d="M10 21h11" />
  </Base>
);
export const Inspecao = (p) => (
  <Base {...p}>
    <circle cx="10" cy="10" r="6.2" />
    <path d="M14.6 14.6L20.5 20.5" />
    <path d="M6.6 10.4l1.1-1.5 1.1 1.5 1.1-1.5 1.1 1.5 1.1-1.5 1.1 1.5" />
  </Base>
);
export const Valvula = (p) => (
  <Base {...p}>
    <path d="M2 14.5h4.5M17.5 14.5H22M6.5 10.5l11 8v-8l-11 8z" />
    <path d="M12 14.5V6M8.5 6h7" />
  </Base>
);


/* ---------- interface ---------- */
export const Seta = (p) => (
  <Base {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Base>
);
export const SetaDiag = (p) => (
  <Base {...p}>
    <path d="M7 17L17 7M8 7h9v9" />
  </Base>
);
export const Fechar = (p) => (
  <Base {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Base>
);
export const Menu = (p) => (
  <Base {...p}>
    <path d="M3 7h18M3 12h18M3 17h12" />
  </Base>
);
export const Mais = (p) => (
  <Base {...p}>
    <path d="M12 5v14M5 12h14" />
  </Base>
);
export const Check = (p) => (
  <Base {...p}>
    <path d="M4.5 12.5l4.5 4.5L19.5 6.5" />
  </Base>
);
export const Pin = (p) => (
  <Base {...p}>
    <path d="M12 21s-6.5-6-6.5-11.2a6.5 6.5 0 0113 0C18.5 15 12 21 12 21z" />
    <circle cx="12" cy="9.8" r="2.3" />
  </Base>
);
export const Telefone = (p) => (
  <Base {...p}>
    <path d="M5 3.5h3.2l1.6 4.2-2.2 1.5a11 11 0 006.2 6.2l1.5-2.2 4.2 1.6V18a2.5 2.5 0 01-2.7 2.5C9.6 19.9 4.1 14.4 3.5 7.2A2.5 2.5 0 015 3.5z" />
  </Base>
);
export const Email = (p) => (
  <Base {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3.5 6.5l8.5 6.5 8.5-6.5" />
  </Base>
);
export const Escudo = (p) => (
  <Base {...p}>
    <path d="M12 2.8l7.5 3v5.6c0 4.6-3.1 8.4-7.5 9.8-4.4-1.4-7.5-5.2-7.5-9.8V5.8z" />
    <path d="M8.6 12.2l2.4 2.4 4.6-4.8" />
  </Base>
);
export const Ampliar = (p) => (
  <Base {...p}>
    <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />
  </Base>
);

/* ---------- redes (traço simplificado) ---------- */
export const WhatsApp = (p) => (
  <Base {...p}>
    <path d="M4 20.5l1.3-4A8.5 8.5 0 1 1 8.6 19.4z" />
    <path d="M9 8.3c.3-.6.9-.6 1.2 0l.7 1.6c.1.3 0 .6-.2.8l-.6.6c.6 1.3 1.6 2.3 2.9 2.9l.6-.6c.2-.2.5-.3.8-.2l1.6.7c.6.3.6.9 0 1.2-1.6 1-3.6.4-5.5-1.5S8 9.9 9 8.3z" />
  </Base>
);
export const LinkedIn = (p) => (
  <Base {...p}>
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <path d="M8 10.5V17M8 7.2v.1M11.5 17v-6.5M11.5 13c0-1.7 1-2.6 2.4-2.6s2.1.9 2.1 2.6v4" />
  </Base>
);
export const Instagram = (p) => (
  <Base {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <path d="M17.3 6.7v.1" />
  </Base>
);
export const Facebook = (p) => (
  <Base {...p}>
    <path d="M14.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.5V4.4a20 20 0 00-2.3-.1c-2.3 0-3.8 1.4-3.8 3.9v2.3H9v3h2.5V21" />
  </Base>
);
export const YouTube = (p) => (
  <Base {...p}>
    <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
    <path d="M10.2 9.4v5.2l4.5-2.6z" />
  </Base>
);
