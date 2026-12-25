"use client";

import { BriefcaseBusiness, Building2, Mail, MessageSquareText, Phone, Send, UserRound } from "lucide-react";
import type { Isi } from "@/data/perusahaan";
import { wa } from "@/data/site";

const ikon = "mr-2 inline size-[18px] text-biru";
const kotak = "mt-2 w-full rounded-xl border border-[#8a93a3] bg-white px-4 py-3 font-normal focus:border-biru";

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
    <form onSubmit={kirim} className="grid gap-5 rounded-3xl bg-white p-6 shadow-[0_24px_60px_-24px_rgb(0_105_176/.25)] text-sm font-semibold text-tinta sm:grid-cols-2 md:p-9">
      <label><Building2 aria-hidden className={ikon} />{f.perusahaan}<input name="perusahaan" required autoComplete="organization" className={kotak} /></label>
      <label><UserRound aria-hidden className={ikon} />{f.nama}<input name="nama" required autoComplete="name" className={kotak} /></label>
      <label><Mail aria-hidden className={ikon} />{f.email}<input name="email" type="email" required autoComplete="email" className={kotak} /></label>
      <label><Phone aria-hidden className={ikon} />{f.telepon}<input name="telepon" type="tel" autoComplete="tel" className={kotak} /></label>
      <label className="sm:col-span-2"><BriefcaseBusiness aria-hidden className={ikon} />{f.bidang}
        <select name="bidang" className={kotak}>
          {t.bidang.daftar.map(([jp, l]) => <option key={jp}>{t.bahasa === "ja" ? jp : `${jp} · ${l}`}</option>)}
          <option>{f.lainnya}</option>
        </select>
      </label>
      <label className="sm:col-span-2"><MessageSquareText aria-hidden className={ikon} />{f.pesan}<textarea name="pesan" rows={4} required className={kotak} /></label>
      <div className="sm:col-span-2">
        <button type="submit" className="inline-flex items-center gap-2.5 rounded-full bg-biru px-7 py-4 text-base font-semibold text-white hover:bg-biru-tua"><Send aria-hidden className="size-5" />{f.kirim}</button>
        <p className="mt-3 font-normal text-abu">{f.catatan}</p>
      </div>
    </form>
  );
}
