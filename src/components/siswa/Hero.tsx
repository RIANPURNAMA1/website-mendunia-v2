import { BriefcaseBusiness, GraduationCap, MonitorPlay, School, Star } from "lucide-react";
import Image from "next/image";
import { Ikon, Tombol } from "@/components/Bagian";
import { Lengkung, Percikan } from "@/components/Coretan";
import { kelas } from "@/data/site";

const ikon = [MonitorPlay, School, BriefcaseBusiness, GraduationCap];

export default function Hero() {
  return (
    <section id="home" className="bg-kabut">
      <div className="ombak-samar overflow-hidden rounded-b-[28px] bg-biru text-white md:rounded-b-[44px]">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 pt-32 md:pt-48 lg:grid-cols-[1.12fr_1fr] lg:gap-16 lg:px-8">
          <div data-lapis="0.07" className="self-center lg:pb-36">
            <div className="relative w-fit">
              <h1 className="a-kiri text-[2.2rem] leading-[1.2] font-semibold sm:text-[3.4rem] sm:leading-[1.22]">
                Peluang Kerja Mendunia <span className="text-kuning">di Jepang</span>
              </h1>
              <Percikan awal className="absolute -top-8 right-0 hidden text-kuning sm:block" />
            </div>
            <p className="a-naik mt-8 max-w-lg leading-[1.8] text-white/95 [--tunda:.3s] md:text-lg">Kami bersamai sampai kamu bisa Sukses Kerja ke Jepang</p>
            <div className="a-naik mt-10 flex flex-wrap gap-4 [--tunda:.45s]">
              <Tombol href="#program">Lihat program</Tombol>
              <Tombol href="#kontak" garis>Konsultasi dulu</Tombol>
            </div>
            <div className="a-naik mt-10 flex items-center gap-4 [--tunda:.6s]">
              <Image src="/images/siswa.png" alt="" width={284} height={100} className="h-12 w-auto" />
              <p className="text-sm leading-snug text-white/95">
                <span className="mb-1 flex items-center gap-1">{[1, 2, 3, 4, 5].map((n) => <Star key={n} aria-hidden className="size-4 fill-kuning text-kuning" />)}<b className="ml-1"><span className="sr-only">Rating </span>4.9</b></span>
                Dipercaya oleh 1.000++ siswa
              </p>
            </div>
          </div>
          <div className="relative mx-auto flex w-full max-w-[560px] items-end justify-center self-end">
            <div data-lapis="0.22" className="titik absolute top-6 right-0 h-36 w-40 text-white/35" />
            <div data-lapis="0.3" className="absolute inset-x-0 bottom-10"><Lengkung className="w-full text-white/60" /></div>
            <div data-lapis="0.16" className="relative w-[74%] max-w-[430px]">
              <Image src="/images/talent-hero.png" alt="Siswi Mendunia.id mengepalkan tangan dengan semangat" width={457} height={649} preload sizes="(min-width: 1024px) 430px, 74vw" className="a-tegak w-full" />
            </div>
            <div data-lapis="-0.1" className="absolute bottom-24 left-0 w-[38%] lg:bottom-28">
              <a href="#program" className="a-letup block rounded-2xl bg-white p-2 text-center text-xs font-semibold text-tinta shadow-[0_20px_45px_-15px_rgb(0_30_60/.6)] sm:text-sm">
                <Image src="/images/jepang.jpg" alt="" width={750} height={750} sizes="220px" className="mb-1.5 aspect-[5/4] w-full rounded-xl object-cover" />Jepang
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="relative z-10 mx-auto -mt-10 max-w-6xl px-5 lg:-mt-14 lg:px-8">
        <div className="rounded-[20px] bg-white px-4 py-10 shadow-[0_18px_40px_-26px_rgb(0_80_138/.55)]">
          <h2 className="text-center text-lg font-semibold md:text-2xl">Pilih program yang cocok untukmu</h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
            {kelas.map((k, i) => (
              <li key={k} data-muncul="putar" className="flex flex-col items-center gap-3 font-medium"><Ikon ikon={ikon[i]} className="size-16 bg-kabut text-biru" />{k}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
