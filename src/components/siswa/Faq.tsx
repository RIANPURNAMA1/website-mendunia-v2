"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { faq, type Topik } from "@/data/faq";
import { Judul } from "@/components/Bagian";
import Pilihan from "./Pilihan";

const topik: readonly Topik[] = ["Umum", "Jepang"];

export default function Faq() {
  const [aktif, setAktif] = useState<Topik>("Umum");
  return (
    <section id="faq" className="bg-kabut">
      <div className="mx-auto max-w-5xl px-5 py-20 lg:px-8 lg:py-24">
      <Judul teks="Pertanyaan yang *Sering Diajukan*" />
      <div className="mt-7 flex justify-center [&>div]:bg-white"><Pilihan label="Topik pertanyaan" opsi={topik} aktif={aktif} pilih={setAktif} /></div>
      <div key={aktif} className="mt-10 space-y-3.5">
        {faq.filter((f) => f.topik === aktif).map((f, i) => (
          <details key={f.tanya} data-muncul="kiri" name="faq" open={i === 0} className="group rounded-2xl bg-white px-5 md:px-7">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 leading-snug font-medium hover:text-biru [&::-webkit-details-marker]:hidden">
              {f.tanya}
              <ChevronDown aria-hidden className="size-5 shrink-0 text-biru transition-transform group-open:rotate-180" />
            </summary>
            <div className="max-w-2xl space-y-3 pb-7 leading-relaxed text-abu">{f.jawab.map((j) => <p key={j}>{j}</p>)}</div>
          </details>
        ))}
      </div>
      </div>
    </section>
  );
}
