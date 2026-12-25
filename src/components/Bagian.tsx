import { ChevronsRight, type LucideIcon } from "lucide-react";

// Kata di antara *bintang* diberi warna.
export function Judul({ teks, ja = false, terang = false, className = "text-center mx-auto max-w-3xl" }: { teks: string; ja?: boolean; terang?: boolean; className?: string }) {
  return (
    <h2 data-muncul="kiri" className={`font-bold ${ja ? "text-[1.55rem] leading-[1.45] md:text-[2.3rem]" : "text-[1.8rem] leading-[1.2] md:text-[2.6rem]"} ${className}`}>
      {teks.split("*").map((s, i) => (i % 2 ? <span key={i} className={`${terang ? "text-kuning" : "text-biru"} ${s.startsWith("Shin-") ? "whitespace-nowrap" : ""}`}>{s}</span> : s))}
    </h2>
  );
}

export function Ikon({ ikon: I, className = "size-16 bg-biru text-white" }: { ikon: LucideIcon; className?: string }) {
  return <span className={`grid shrink-0 place-items-center rounded-full ${className}`}><I aria-hidden className="size-[46%]" strokeWidth={1.9} /></span>;
}

export function Tombol({ href, children, garis = false }: { href: string; children: React.ReactNode; garis?: boolean }) {
  return (
    <a href={href} className={`group inline-flex items-center gap-2 rounded-full border px-7 py-3.5 font-semibold ${garis ? "border-white text-white hover:bg-white hover:text-biru" : "border-kuning bg-kuning text-black hover:border-white hover:bg-white"}`}>
      {children}<ChevronsRight aria-hidden className="size-5 transition-transform group-hover:translate-x-1" />
    </a>
  );
}
