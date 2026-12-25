"use client";

import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { testimoni } from "@/data/testimoni";
import { Judul } from "@/components/Bagian";

export default function Testimoni() {
  const rel = useRef<HTMLUListElement>(null);
  const geser = (arah: number) => rel.current?.scrollBy({ left: arah * 330, behavior: "smooth" });

  return (
    <section id="testimoni" className="overflow-hidden py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Judul teks="Mereka yang sudah *Kerja Mendunia*" />
        <div className="mt-8 hidden justify-end gap-2 md:flex">
          {([[-1, "Sebelumnya"], [1, "Berikutnya"]] as const).map(([a, l]) => (
            <button key={l} type="button" aria-label={l} onClick={() => geser(a)} className="grid size-12 place-items-center rounded-full bg-biru text-white hover:bg-kuning hover:text-black">
              {a < 0 ? <ChevronLeft aria-hidden /> : <ChevronRight aria-hidden />}
            </button>
          ))}
        </div>
        <ul ref={rel} data-muncul="naik" tabIndex={0} aria-label="Daftar alumni" className="mt-8 flex snap-x gap-5 overflow-x-auto [scrollbar-width:none] max-md:-mr-5 max-md:pr-5">
          {testimoni.map((t) => (
            <li key={t.nama} className="w-[72vw] max-w-[310px] shrink-0 snap-start rounded-[20px] bg-kabut p-2.5 pb-6">
              <Image src={t.foto} alt={`${t.nama} di Jepang`} width={800} height={998} sizes="310px" className="aspect-[4/5] w-full rounded-2xl object-cover" />
              <h3 className="mt-5 px-2.5 text-lg font-semibold">{t.nama}</h3>
              <p className="mt-1.5 flex gap-2 px-2.5 text-sm leading-relaxed text-abu"><MapPin aria-hidden className="mt-0.5 size-[18px] shrink-0 text-biru" /><span>Di Jepang sejak {t.sejak}, melalui LPK Mendunia Jepang</span></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
