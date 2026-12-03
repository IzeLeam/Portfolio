const icon = "h-[18px] w-[18px] shrink-0";
const svg = {
  stroke: "currentColor",
  fill: "none",
  strokeWidth: 1.25,
  viewBox: "0 0 24 24",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: icon,
  "aria-hidden": true,
};

export const navLinks = [
  {
    href: "/",
    label: "Accueil",
    icon: (
      <svg {...svg}>
        <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
        <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      </svg>
    ),
  },
  {
    href: "/about",
    label: "À propos",
    icon: (
      <svg {...svg}>
        <circle cx="12" cy="8" r="5" />
        <path d="M20 21a8 8 0 0 0-16 0" />
      </svg>
    ),
  },
  {
    href: "/projects",
    label: "Projets",
    icon: (
      <svg {...svg}>
        <path d="M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" />
        <path d="M16 5V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2" />
      </svg>
    ),
  },
];

export const downloadIcon = (
  <svg {...svg}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

export const CV_URL = "/CV_Luca_Pourceau.pdf";
