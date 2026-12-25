"use client";

import { BookOpenText, BriefcaseBusiness, Building2, HeartHandshake, MapPin, MessageCircle, Route, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import type { Isi } from "@/data/perusahaan";
import { wa } from "@/data/site";
import PilihBahasa from "./PilihBahasa";

export default function Header({ t }: { t: Isi }) {
  const nama = (href: string) => t.menu.find(([, h]) => h === href)?.[0] ?? "";

  return (
    <Navbar
      alt={t.subLogo} buka={t.menuLabel} tutup={t.tutupLabel}
      menu={[
        { label: t.grup[0], anak: [
          { label: nama("#shingitai"), href: "#shingitai", ikon: HeartHandshake, ket: t.sgt.pilar.map(([k]) => k).join("・") },
          { label: nama("#kurikulum"), href: "#kurikulum", ikon: BookOpenText, ket: t.kurikulum.program },
          { label: nama("#bidang"), href: "#bidang", ikon: BriefcaseBusiness, ket: t.angka[3][1] },
        ] },
        { label: t.grup[1], anak: [
          { label: nama("#tentang"), href: "#tentang", ikon: Building2, ket: t.tentang.sambutan },
          { label: nama("#jaringan"), href: "#jaringan", ikon: MapPin, ket: t.angka[1][1] },
          { label: t.legal.judul.replaceAll("*", ""), href: "#legal", ikon: ShieldCheck, ket: `${t.legal.baris[0][0]}・${t.legal.baris[1][0]}` },
        ] },
        { label: nama("#alur"), href: "#alur", ikon: Route },
      ]}
      info={[{ ikon: MapPin, teks: t.kontak.alamat[1] }, { ikon: MessageCircle, teks: "+62 895 3916 85825", href: wa() }]}
      pindah={t.siswa ? { label: t.siswa, href: "/siswa" } : undefined}
      aksi={{ label: t.bidang.tautan, href: "#kontak" }}
      bahasa={<PilihBahasa aktif={t.bahasa} />}
    />
  );
}
