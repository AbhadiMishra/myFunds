export function Icon({ name, className = "h-6 w-6" }) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
  };

  const paths = {
    menu: (
      <>
        <path d="M4 7h16" />
        <path d="M4 12h16" />
        <path d="M4 17h16" />
      </>
    ),
    close: (
      <>
        <path d="m6 6 12 12" />
        <path d="M18 6 6 18" />
      </>
    ),
    lenders: (
      <>
        <path d="M4 20V9l8-5 8 5v11" />
        <path d="M9 20v-7h6v7" />
        <path d="M7 10h10" />
      </>
    ),
    compare: (
      <>
        <path d="M7 4v16" />
        <path d="M17 4v16" />
        <path d="M4 8h6" />
        <path d="M14 16h6" />
        <path d="M4 16h3" />
        <path d="M17 8h3" />
      </>
    ),
    speed: (
      <>
        <path d="M4 14a8 8 0 0 1 16 0" />
        <path d="M12 14 17 9" />
        <path d="M8 18h8" />
      </>
    ),
    document: (
      <>
        <path d="M7 3h7l4 4v14H7z" />
        <path d="M14 3v5h5" />
        <path d="M9.5 13h5" />
        <path d="M9.5 17h4" />
      </>
    ),
    marketplace: (
      <>
        <path d="M5 10h14l-1 10H6z" />
        <path d="M8 10a4 4 0 0 1 8 0" />
        <path d="M9 14h6" />
      </>
    ),
    loan: (
      <>
        <path d="M4 18h16" />
        <path d="M6 18V9l6-4 6 4v9" />
        <path d="M9 18v-5h6v5" />
      </>
    ),
    card: (
      <>
        <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
        <path d="M3.5 10h17" />
        <path d="M7 15h3" />
      </>
    ),
    shield: (
      <>
        <path d="M12 3 19 6v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
        <path d="m9 12 2 2 4-5" />
      </>
    ),
    support: (
      <>
        <path d="M5 13a7 7 0 0 1 14 0" />
        <path d="M5 13v3a2 2 0 0 0 2 2h1v-5H5Z" />
        <path d="M19 13v3a2 2 0 0 1-2 2h-1v-5h3Z" />
        <path d="M12 20h2" />
      </>
    ),
    check: (
      <>
        <path d="M20 6 9 17l-5-5" />
      </>
    ),
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2" />
        <path d="M12 20v2" />
        <path d="m4.93 4.93 1.41 1.41" />
        <path d="m17.66 17.66 1.41 1.41" />
        <path d="M2 12h2" />
        <path d="M20 12h2" />
        <path d="m6.34 17.66-1.41 1.41" />
        <path d="m19.07 4.93-1.41 1.41" />
      </>
    ),
    moon: (
      <>
        <path d="M20 14.5A8 8 0 0 1 9.5 4 7 7 0 1 0 20 14.5Z" />
      </>
    ),
  };

  return <svg {...common}>{paths[name]}</svg>;
}
