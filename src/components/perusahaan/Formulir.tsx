"use client";

import { BriefcaseBusiness, Building2, ChevronDown, Mail, MessageSquareText, Phone, Send, UserRound } from "lucide-react";
import type { Isi } from "@/data/perusahaan";
import { wa } from "@/data/site";

const ikon = "mr-2 inline size-[18px] text-biru";
const kotak = "mt-2 block min-h-12 w-full min-w-0 rounded-xl border border-[#8a93a3] bg-white px-4 py-3 text-base font-normal focus:border-biru sm:text-sm";

export default function Formulir({ t }: { t: Isi }) {
  const f = t.kontak.form;
  const kirim = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const baris = (["perusahaan", "nama", "email", "telepon", "bidang", "pesan"] as const)
      .filter((k) => d.get(k))
      .map((k) => `${f[k]}: ${d.get(k)}`);
    window.open(wa(baris.join("\n")), "_blank", "noopener");
  };

  return (
    <form onSubmit={kirim} className="grid gap-4 rounded-[20px] bg-white p-5 sm:gap-5 sm:rounded-3xl sm:p-6 shadow-[0_24px_60px_-24px_rgb(0_105_176/.25)] text-sm font-semibold text-tinta sm:grid-cols-2 md:p-9">
      <label><Building2 aria-hidden className={ikon} />{f.perusahaan}<input name="perusahaan" required autoComplete="organization" className={kotak} /></label>
      <label><UserRound aria-hidden className={ikon} />{f.nama}<input name="nama" required autoComplete="name" className={kotak} /></label>
      <label><Mail aria-hidden className={ikon} />{f.email}<input name="email" type="email" required autoComplete="email" className={kotak} /></label>
      <label><Phone aria-hidden className={ikon} />{f.telepon}<input name="telepon" type="tel" autoComplete="tel" className={kotak} /></label>
      <label className="sm:col-span-2"><BriefcaseBusiness aria-hidden className={ikon} />{f.bidang}
        <span className="relative block">
        <select name="bidang" className={`${kotak} appearance-none truncate pr-11`}>
          {t.bidang.daftar.map(([jp, l], i) => <option key={i}>{t.bahasa === "ja" ? jp : `${jp} · ${l}`}</option>)}
          <option>{f.lainnya}</option>
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-biru" />
        </span>
      </label>
      <label className="sm:col-span-2"><MessageSquareText aria-hidden className={ikon} />{f.pesan}<textarea name="pesan" rows={4} required className={kotak} /></label>
      <div className="sm:col-span-2">
        <button type="submit" className="flex w-full items-center justify-center gap-2.5 rounded-full bg-biru px-4 py-4 sm:inline-flex sm:w-auto sm:px-7 text-base font-semibold text-white max-[359px]:text-sm hover:bg-biru-tua"><Send aria-hidden className="size-5 shrink-0" />{f.kirim}</button>
        <p className="mt-3 text-center text-[13px] leading-relaxed font-normal text-abu sm:text-left sm:text-sm">{f.catatan}</p>
      </div>
    </form>
  );
}
