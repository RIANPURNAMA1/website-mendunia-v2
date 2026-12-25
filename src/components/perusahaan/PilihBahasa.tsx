import Link from "next/link";
import { useGantiBahasa, type Bahasa } from "./DuaBahasa";

// Bendera digambar sebagai SVG karena emoji bendera tidak tampil di Windows.
const bahasa: { kode: Bahasa; teks: string; nama: string; href: string; bendera: React.ReactNode }[] = [
  { kode: "id", teks: "ID", nama: "Bahasa Indonesia", href: "/", bendera: <path fill="#ce1126" d="M0 0h24v12H0z" /> },
  { kode: "ja", teks: "JP", nama: "日本語", href: "/ja", bendera: <circle cx="12" cy="12" r="6" fill="#bc002d" /> },
];

export default function PilihBahasa() {
  const { pilihan, ganti, siapkan } = useGantiBahasa();

  return (
    <ul data-tetap onPointerEnter={siapkan} onFocus={siapkan} className="flex gap-0.5 rounded-full bg-white/15 p-1 text-[13px] font-semibold transition-colors duration-500 group-data-melayang/nav:bg-kabut">
      {bahasa.map((b) => (
        <li key={b.kode}>
          <Link
            href={b.href} prefetch={false} hrefLang={b.kode} title={b.nama} aria-label={`${b.teks}, ${b.nama}`} aria-current={b.kode === pilihan ? "page" : undefined}
            onClick={(e) => {
              // Klik biasa mengganti bahasa di tempat; Ctrl+klik tetap membuka tab baru.
              if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              ganti(b.kode);
            }}
            className={`flex items-center gap-1.5 rounded-full px-2 py-1.5 transition-colors duration-500 md:px-2.5 ${b.kode === pilihan ? "bg-white text-tinta shadow-sm" : "text-white hover:bg-white/15 group-data-melayang/nav:text-abu group-data-melayang/nav:hover:text-biru"}`}
          >
            <svg aria-hidden viewBox="0 0 24 24" className="size-5 shrink-0 rounded-full bg-white ring-1 ring-tinta/15">{b.bendera}</svg>
            <span className="max-[345px]:hidden">{b.teks}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
