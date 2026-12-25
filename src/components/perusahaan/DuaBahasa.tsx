"use client";

import { createContext, useContext, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { judulPerusahaan } from "@/data/site";
import { gantiTeks } from "./gantiTeks";

export type Bahasa = "id" | "ja";
type Props = { awal: Bahasa; id: React.ReactNode; ja: React.ReactNode; hurufJa: string };

const Ganti = createContext<{ pilihan: Bahasa; ganti: (b: Bahasa) => void; siapkan: () => void }>({ pilihan: "id", ganti: () => {}, siapkan: () => {} });
export const useGantiBahasa = () => useContext(Ganti);

// Dua bahasa dalam satu halaman: alamat tidak berubah, teks berganti satu per satu dari atas ke bawah.
// /ja tetap ada untuk Google dan tautan langsung. hurufJa: semua huruf di versi Jepang, untuk memuat fontnya lebih awal.
export default function DuaBahasa({ awal, id, ja, hurufJa }: Props) {
  const [bahasa, setBahasa] = useState(awal);
  const [pilihan, setPilihan] = useState(awal);
  const kini = useRef(awal);
  const tujuan = useRef(awal); // Pilihan terakhir, agar klik cepat berturut-turut tetap benar.
  const sibuk = useRef(false);

  useLayoutEffect(() => {
    document.documentElement.lang = bahasa;
    return () => { document.documentElement.lang = awal; };
  }, [bahasa, awal]);

  // Dipanggil saat tombol bahasa disentuh atau disorot. Pemanggilan ulang tidak mengunduh lagi.
  const siapkan = () => {
    const font = getComputedStyle(document.documentElement).getPropertyValue("--f-noto-jp");
    return document.fonts.load(`1em ${font}`, hurufJa).catch(() => []);
  };

  const tukar = () => {
    const b = tujuan.current;
    kini.current = b;
    flushSync(() => setBahasa(b));
    document.title = judulPerusahaan[b];
  };

  const ganti = async (b: Bahasa) => {
    tujuan.current = b;
    setPilihan(b);
    // Diingat setahun, supaya tetap sama setelah halaman dimuat ulang (lihat rewrites di next.config.ts).
    document.cookie = `bahasa=${b}; path=/; max-age=31536000; samesite=lax`;
    if (sibuk.current || b === kini.current) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { tukar(); return; }

    sibuk.current = true;
    try {
      // Teks lama tetap tampil selagi huruf Jepang dimuat.
      await Promise.race([siapkan(), new Promise((r) => setTimeout(r, 700))]);
      while (kini.current !== tujuan.current) await gantiTeks(tukar);
    } finally {
      sibuk.current = false;
    }
  };

  return <Ganti value={{ pilihan, ganti, siapkan }}>{bahasa === "ja" ? ja : id}</Ganti>;
}
