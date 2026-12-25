"use client";

import { CircleQuestionMark, GraduationCap, MapPin, MessageCircle, Sparkles, UsersRound } from "lucide-react";
import Navbar from "@/components/Navbar";
import { cabang, program, wa, WA_TAMPIL } from "@/data/site";

export default function Header() {
  return (
    <Navbar
      alt="Mendunia.id" buka="Menu" tutup="Tutup menu"
      menu={[
        { label: "Program", anak: [
          ...program.map((p) => ({ label: p.judul, href: "#program", ikon: GraduationCap, ket: `Target tes ${p.rincian[1][1]}` })),
          { label: "Cabang", href: "#cabang", ikon: MapPin, ket: `${cabang.length} kota di Indonesia` },
        ] },
        { label: "Keunggulan", href: "#tentang", ikon: Sparkles },
        { label: "Alumni", href: "#testimoni", ikon: UsersRound },
        { label: "FAQ", href: "#faq", ikon: CircleQuestionMark },
      ]}
      info={[{ ikon: MapPin, teks: "Cianjur, Jawa Barat" }, { ikon: MessageCircle, teks: WA_TAMPIL, href: wa() }]}
      pindah={{ label: "Untuk perusahaan", href: "/" }}
      aksi={{ label: "Daftar sekarang", href: wa("Halo Admin, saya mau daftar.") }}
    />
  );
}
