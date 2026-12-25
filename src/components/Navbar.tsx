"use client";

import { ArrowUpRight, ChevronDown, ChevronsRight, Menu as IkonMenu, X, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Ikon } from "./Bagian";

export type Tautan = { label: string; href: string; ikon: LucideIcon; ket?: string };
export type Grup = { label: string; anak: Tautan[] };
type Props = {
  alt: string;
  buka: string;
  tutup: string;
  menu: (Tautan | Grup)[];
  info: { ikon: LucideIcon; teks: string; href?: string }[];
  pindah?: { label: string; href: string };
  aksi: { label: string; href: string };
  bahasa?: React.ReactNode;
};

const anakDari = (m: Tautan | Grup) => ("anak" in m ? m.anak : [m]);

export default function Navbar({ alt, buka, tutup, menu, info, pindah, aksi, bahasa }: Props) {
  const [turun, setTurun] = useState(false);
  const [aktif, setAktif] = useState("");
  const [grup, setGrup] = useState<string | null>(null);
  const [layar, setLayar] = useState(false);
  const progres = useRef<HTMLSpanElement>(null);
  const penanda = useRef<HTMLSpanElement>(null);
  const daftar = useRef<HTMLUListElement>(null);
  const tombolMenu = useRef<HTMLButtonElement>(null);
  const lewatKursor = useRef(false);

  // Di puncak halaman navbar menyatu dengan hero; setelah digulir menjadi kartu putih (data-melayang).
  // Batas naik dan turunnya berbeda supaya tidak berkedip. Bilah info disembunyikan setelah digulir, bagian aktif dan garis progres mengikuti posisi halaman.
  useEffect(() => {
    const bagian = [...document.querySelectorAll<HTMLElement>("main section[id]")];
    const gulir = () => {
      setTurun((v) => scrollY > (v ? 12 : 40));
      const kini = bagian.findLast((b) => b.getBoundingClientRect().top <= innerHeight * 0.4);
      setAktif(kini && scrollY > 200 ? `#${kini.id}` : "");
      const total = document.documentElement.scrollHeight - innerHeight;
      if (progres.current) progres.current.style.transform = `scaleX(${total > 0 ? Math.min(1, scrollY / total) : 0})`;
    };
    gulir();
    addEventListener("scroll", gulir, { passive: true });
    addEventListener("resize", gulir);
    return () => { removeEventListener("scroll", gulir); removeEventListener("resize", gulir); };
  }, []);

  useEffect(() => {
    const kunci = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setGrup(null);
      setLayar(false);
    };
    const lebar = matchMedia("(min-width: 1024px)");
    const melebar = () => lebar.matches && setLayar(false);
    addEventListener("keydown", kunci);
    lebar.addEventListener("change", melebar);
    return () => { removeEventListener("keydown", kunci); lebar.removeEventListener("change", melebar); };
  }, []);

  useEffect(() => {
    if (!layar) return;
    const pemicu = tombolMenu.current;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; pemicu?.focus({ preventScroll: true }); };
  }, [layar]);

  const milikAktif = menu.find((m) => anakDari(m).some((a) => a.href === aktif))?.label;
  const geser = (label?: string | null) => {
    const el = label ? daftar.current?.querySelector<HTMLElement>(`[data-menu="${CSS.escape(label)}"]`) : null;
    const p = penanda.current;
    if (!p) return;
    p.style.opacity = el ? "1" : "0";
    if (el) { p.style.width = `${el.offsetWidth}px`; p.style.transform = `translateX(${el.offsetLeft}px)`; }
  };
  useEffect(() => { geser(grup ?? milikAktif); }, [grup, milikAktif]);

  const butir = "relative flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[15px] font-medium whitespace-nowrap text-white transition-colors duration-500 group-data-melayang/nav:text-tinta group-data-melayang/nav:hover:text-biru group-data-melayang/nav:aria-expanded:text-biru group-data-melayang/nav:aria-[current]:text-biru";
  const halus = "duration-500 ease-[cubic-bezier(.22,1,.36,1)]";

  return (
    <header data-melayang={turun || undefined} className={`group/nav fixed inset-x-0 top-0 z-40 transition-transform ${halus} ${turun && !layar ? "md:-translate-y-10" : ""}`}>
      <div className="hidden h-10 bg-biru-tua text-[13px] text-white md:block">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-5 lg:px-8">
          <ul className="flex gap-7">
            {info.map(({ ikon: I, teks, href }) => (
              <li key={teks} className="flex items-center gap-2"><I aria-hidden className="size-4 text-kuning" />{href ? <a href={href} className="hover:text-kuning">{teks}</a> : teks}</li>
            ))}
          </ul>
          {pindah && <Link href={pindah.href} className="flex items-center gap-1.5 font-medium hover:text-kuning">{pindah.label}<ArrowUpRight aria-hidden className="size-4" /></Link>}
        </div>
      </div>

      <div className="px-3 pt-3 md:px-5 md:pt-4 lg:px-8">
        <div className="turun relative mx-auto max-w-[76rem] rounded-full">
          {/* Garis progres: lapisan kuning mengintip di bawah lapisan putih, jadi mengikuti lengkung navbar dari tepi ke tepi. */}
          <span aria-hidden className={`pointer-events-none absolute inset-0 scale-x-[1.04] scale-y-110 overflow-hidden rounded-full bg-white opacity-0 shadow-[0_16px_40px_-18px_rgb(0_40_80/.55)] ring-1 ring-tinta/5 transition-[opacity,scale] ${halus} group-data-melayang/nav:scale-100 group-data-melayang/nav:opacity-100`}>
            <span ref={progres} style={{ transform: "scaleX(0)" }} className="absolute inset-0 origin-left bg-kuning" />
            <span className="absolute inset-x-0 top-0 bottom-1 rounded-full bg-white" />
          </span>
          <div className="relative flex h-16 items-center justify-between gap-3 pr-2.5 pl-5 md:pl-7">
            <a href="#atas" onClick={() => setLayar(false)} className={`relative shrink-0 -translate-x-3 transition-[translate] ${halus} group-data-melayang/nav:translate-x-0 md:-translate-x-7`}>
              <Image src="/images/logo-putih.png" alt={alt} width={800} height={229} preload className="h-8 w-auto transition-opacity duration-500 group-data-melayang/nav:opacity-0 md:h-9" />
              <Image src="/images/logo-biru.png" alt="" width={800} height={229} preload className="absolute inset-0 h-8 w-auto opacity-0 transition-opacity duration-500 group-data-melayang/nav:opacity-100 md:h-9" />
            </a>

            <nav aria-label={buka} className="hidden lg:block" onPointerLeave={() => { setGrup(null); geser(milikAktif); }}>
              <ul ref={daftar} className="relative flex gap-1 xl:gap-3">
                <span ref={penanda} aria-hidden className="absolute inset-y-0 left-0 rounded-full bg-white/15 opacity-0 transition-[transform,width,opacity,background-color] duration-400 ease-out group-data-melayang/nav:bg-kabut" />
                {menu.map((m) => {
                  const terbuka = grup === m.label;
                  const kini = milikAktif === m.label ? "true" : undefined;
                  if (!("anak" in m)) {
                    return <li key={m.label} data-menu={m.label} onPointerEnter={() => { setGrup(null); geser(m.label); }}><a href={m.href} aria-current={kini} className={butir}>{m.label}</a></li>;
                  }
                  return (
                    <li
                      key={m.label} data-menu={m.label}
                      onPointerEnter={(e) => { if (e.pointerType === "mouse") { lewatKursor.current = true; setGrup(m.label); } }}
                      onPointerLeave={() => { lewatKursor.current = false; }}
                      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setGrup(null); }}
                    >
                      <button type="button" aria-expanded={terbuka} aria-current={kini} onClick={() => setGrup(terbuka && !lewatKursor.current ? null : m.label)} className={butir}>
                        {m.label}<ChevronDown aria-hidden className={`size-4 transition-transform duration-300 ${terbuka ? "rotate-180" : ""}`} />
                      </button>
                      <div className={`absolute top-full left-1/2 w-[23rem] -translate-x-1/2 pt-6 transition-[opacity,translate,visibility] duration-300 ease-out ${terbuka ? "visible translate-y-0 opacity-100" : "invisible translate-y-3 opacity-0"}`}>
                        <ul className="rounded-2xl bg-white p-2.5 shadow-[0_26px_60px_-20px_rgb(0_40_80/.5)] ring-1 ring-tinta/5">
                          {m.anak.map((a) => (
                            <li key={a.label}>
                              <a href={a.href} onClick={() => { lewatKursor.current = false; setGrup(null); }} aria-current={a.href === aktif ? "true" : undefined} className="group flex items-center gap-4 rounded-xl p-3 transition-colors hover:bg-kabut focus-visible:bg-kabut">
                                <Ikon ikon={a.ikon} className="size-12 bg-kabut text-biru transition-colors group-hover:bg-biru group-hover:text-white group-aria-[current]:bg-kuning group-aria-[current]:text-black" />
                                <span className="flex-1 leading-snug"><b className="font-judul font-semibold">{a.label}</b>{a.ket && <span className="mt-0.5 block text-[13px] text-abu">{a.ket}</span>}</span>
                                <ChevronsRight aria-hidden className="size-5 -translate-x-2 text-biru opacity-0 transition-[opacity,translate] group-hover:translate-x-0 group-hover:opacity-100" />
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className={`flex translate-x-0.5 items-center gap-2 transition-[translate] ${halus} group-data-melayang/nav:translate-x-0 md:translate-x-2.5 md:gap-3 xl:gap-5`}>
              {bahasa}
              <a href={aksi.href} className="group hidden items-center gap-2 rounded-full bg-kuning py-1.5 pr-1.5 pl-5 text-sm font-semibold whitespace-nowrap text-black transition-colors hover:bg-white hover:text-biru group-data-melayang/nav:hover:bg-biru group-data-melayang/nav:hover:text-white sm:flex">
                {aksi.label}<span className="grid size-8 place-items-center rounded-full bg-white text-biru"><ArrowUpRight aria-hidden className="size-[18px] transition-transform duration-300 group-hover:rotate-45" /></span>
              </a>
              <button ref={tombolMenu} type="button" aria-expanded={layar} aria-controls="menu-layar" aria-label={layar ? tutup : buka} onClick={() => setLayar(!layar)} className="grid size-11 place-items-center rounded-full bg-white/15 text-white transition-colors duration-500 group-data-melayang/nav:bg-biru lg:hidden">
                {layar ? <X aria-hidden /> : <IkonMenu aria-hidden />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {layar && (
        <nav id="menu-layar" aria-label={buka} className="ombak fixed inset-0 -z-10 h-dvh overflow-y-auto overscroll-contain bg-biru px-5 pt-28 pb-8 text-white md:pt-36 lg:hidden">
          <ul className="a-pudar mx-auto max-w-xl space-y-1">
            {menu.flatMap(anakDari).map((a) => (
              <li key={a.label}>
                <a href={a.href} onClick={() => setLayar(false)} className="flex items-center gap-4 rounded-2xl p-2.5 active:bg-white/15">
                  <Ikon ikon={a.ikon} className="size-12 bg-white/15 text-kuning" />
                  <span className="flex-1 leading-snug"><b className="font-judul text-lg font-semibold">{a.label}</b>{a.ket && <span className="block text-[13px] text-white/90">{a.ket}</span>}</span>
                  <ChevronsRight aria-hidden className="size-5 text-white/80" />
                </a>
              </li>
            ))}
          </ul>
          <div className="mx-auto mt-6 grid max-w-xl gap-3 border-t border-white/25 pt-6">
            <a href={aksi.href} onClick={() => setLayar(false)} className="rounded-full bg-kuning py-4 text-center font-semibold text-black">{aksi.label}</a>
            {pindah && <Link href={pindah.href} className="flex items-center justify-center gap-1.5 rounded-full border border-white py-4 font-semibold">{pindah.label}<ArrowUpRight aria-hidden className="size-5" /></Link>}
          </div>
        </nav>
      )}
    </header>
  );
}
