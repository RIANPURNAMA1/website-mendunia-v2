import { GraduationCap, Languages } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Tombol } from "@/components/Bagian";
import { GarisBawah, Percikan } from "@/components/Coretan";
import { wa } from "@/data/site";
import { fonts } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan | Mendunia.id",
  description: "Halaman yang kamu cari tidak tersedia. Kembali ke beranda Mendunia.id.",
};

const tautan = "inline-flex items-center gap-2 py-2 font-medium underline decoration-white/50 underline-offset-4 hover:text-kuning";

// Tampil untuk semua alamat yang tidak ada. Situs ini punya dua layout utama (id dan ja), jadi memakai global-not-found.
export default function TidakDitemukan() {
  return (
    <html lang="id" className={fonts}>
      <body className="bg-biru font-sans text-white">
        <div className="ombak-samar relative flex min-h-dvh flex-col overflow-hidden">
          <div aria-hidden className="titik absolute right-0 bottom-0 hidden text-white/25 md:block md:h-52 md:w-64" />

          <header className="relative mx-auto w-full max-w-7xl px-5 pt-6 lg:px-8">
            <Link href="/" className="inline-block"><Image src="/images/logo-putih.png" alt="Mendunia.id, ke beranda" width={800} height={229} preload className="h-9 w-auto" /></Link>
          </header>

          <main className="relative mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-5 pt-14 pb-12 text-center">
            {/* Angka 404: nol-nya lingkaran kuning, siswa Mendunia muncul dari dalamnya. */}
            <div aria-hidden className="flex items-end justify-center gap-[.05em] font-judul text-[min(40vw,14rem)] leading-[.8] font-bold select-none">
              <span className="a-kiri">4</span>
              <span className="a-naik relative size-[.84em] shrink-0 rounded-full bg-kuning">
                <span className="absolute inset-x-0 bottom-0 h-[128%] overflow-hidden rounded-b-[999px]">
                  <Image src="/images/talent-konsultasi.png" alt="" width={598} height={1500} preload sizes="200px" className="mx-auto w-[88%] max-w-none" />
                </span>
              </span>
              <span className="a-naik relative [--tunda:.15s]">4<Percikan awal className="absolute -top-10 right-0 text-kuning sm:-right-6" /></span>
            </div>

            <h1 className="a-naik mt-10 text-[1.8rem] leading-[1.25] font-semibold [--tunda:.25s] sm:text-[2.7rem]">Halaman ini <span className="text-kuning"><GarisBawah>tidak ditemukan</GarisBawah></span></h1>
            <p className="a-naik mt-5 max-w-lg leading-[1.8] text-white/95 [--tunda:.35s]">Alamatnya mungkin salah ketik, atau halamannya sudah tidak tersedia di website Mendunia yang baru.</p>

            <div className="a-naik mt-8 flex w-full flex-col items-stretch gap-3 text-center [--tunda:.45s] *:justify-center sm:w-auto sm:flex-row sm:gap-4">
              <Tombol href="/">Kembali ke beranda</Tombol>
              <Tombol href={wa()} garis>Tanya lewat WhatsApp</Tombol>
            </div>

            <nav aria-label="Halaman lain" className="a-naik mt-8 flex flex-wrap justify-center gap-x-8 gap-y-1 text-sm [--tunda:.55s]">
              <Link href="/siswa" className={tautan}><GraduationCap aria-hidden className="size-5 text-kuning" />Kursus bahasa Jepang</Link>
              <Link href="/ja" lang="ja" className={tautan}><Languages aria-hidden className="size-5 text-kuning" />日本語ページ</Link>
            </nav>
          </main>
        </div>
      </body>
    </html>
  );
}
