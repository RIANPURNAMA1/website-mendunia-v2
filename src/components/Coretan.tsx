// Coretan tangan: garis bawah, percikan, dan garis lengkung tipis.
const garis = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function GarisBawah({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      {children}
      <svg aria-hidden viewBox="0 0 200 16" preserveAspectRatio="none" className="a-sapu absolute -bottom-[0.14em] left-0 h-[0.24em] w-full text-white" {...garis} strokeWidth="2.5">
        <path vectorEffect="non-scaling-stroke" d="M2 7C52 2 130 2 198 5C140 5 84 8 40 13C92 10 130 10 166 12" />
      </svg>
    </span>
  );
}

// awal: digambar saat halaman dibuka. Tanpa awal: digambar saat digulir ke layar.
export function Percikan({ className = "", awal = false }: { className?: string; awal?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 44 40" data-muncul={awal ? undefined : "gambar"} className={`garis-gambar w-9 ${awal ? "a-gambar" : ""} ${className}`} {...garis} strokeWidth="2.6">
      <path pathLength={1} d="M4 25l11 7" />
      <path pathLength={1} d="M15 7l8 17" />
      <path pathLength={1} d="M36 3l-4 19" />
    </svg>
  );
}

export function Lengkung({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 600 560" className={`garis-gambar a-gambar ${className}`} {...garis} strokeWidth="1.6">
      <path pathLength={1} d="M470 60C560 120 590 210 520 270C440 335 380 250 450 215C540 172 610 330 560 430C500 545 190 560 70 470C10 424 22 360 74 352" />
      <path pathLength={1} d="M484 52l-15 8 7 16" />
    </svg>
  );
}
