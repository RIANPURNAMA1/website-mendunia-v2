import {
  Award, BadgeCheck, Blocks, BookCheck, BookOpenText, BriefcaseBusiness, Building2, CalendarDays, CookingPot, Dumbbell, FileClock,
  GraduationCap, HardHat, HeartHandshake, HeartPulse, Mail, MapPin, MessageCircle, MessagesSquare, Plane, PlaneTakeoff,
  Quote, Sprout, SprayCan, Target, TrendingUp, UserCheck, Users, UtensilsCrossed, Wheat,
} from "lucide-react";
import Image from "next/image";
import { Ikon, Judul, Tombol } from "@/components/Bagian";
import { GarisBawah, Lengkung, Percikan } from "@/components/Coretan";
import Gerak from "@/components/Gerak";
import { lengkapi, type Isi } from "@/data/perusahaan";
import { wa } from "@/data/site";
import Formulir from "./Formulir";
import FotoBesar from "./FotoBesar";
import Header from "./Header";

const wadah = "mx-auto max-w-7xl px-5 lg:px-8";
const kartu = "rounded-[20px] bg-white shadow-[0_18px_40px_-26px_rgb(0_80_138/.55)]";

const logoMitra = ["/images/mitra-wargi-sakura.png", "/images/mitra-isami.png"];

// Urutan ikon mengikuti urutan isi di data/perusahaan.ts.
const ikon = {
  angka: [Users, Building2, CalendarDays, BriefcaseBusiness],
  pilar: [HeartHandshake, BookOpenText, Dumbbell],
  tahap: [Sprout, Blocks, TrendingUp, Award],
  poin: [BookCheck, Target, CalendarDays, Users],
  bidang: [HeartPulse, CookingPot, Wheat, SprayCan, UtensilsCrossed, HardHat],
  alur: [MessagesSquare, UserCheck, GraduationCap, PlaneTakeoff, BriefcaseBusiness],
  legal: [BadgeCheck, FileClock, Plane, GraduationCap],
};

export default function Halaman({ t }: { t: Isi }) {
  const ja = t.bahasa === "ja";
  const [awal, akhir] = t.hero.judul[1].split(t.hero.garis);

  return (
    <>
      <Header t={t} />
      <main id="atas">
        <section className="bg-kabut">
          <div className="ombak-samar overflow-hidden rounded-b-[28px] bg-biru text-white md:rounded-b-[44px]">
            <div className={`${wadah} grid gap-14 pt-32 md:pt-48 lg:grid-cols-[1.12fr_1fr] lg:gap-16`}>
              <div data-lapis="0.07" className="self-center lg:pb-36">
                <p className="a-kiri inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-medium sm:text-sm"><GraduationCap aria-hidden className="size-5 shrink-0 text-kuning" />{t.hero.label}</p>
                <div className="relative mt-8 w-fit">
                  <h1 className={`a-kiri font-semibold ${ja ? "text-[1.85rem] leading-[1.5] sm:text-[2.7rem] sm:leading-[1.45]" : "text-[2.2rem] leading-[1.2] sm:text-[3.4rem] sm:leading-[1.22]"}`}>
                    <span className="block">{t.hero.judul[0]}</span>
                    <span className="block text-kuning">{awal}<GarisBawah>{t.hero.garis}</GarisBawah>{akhir}</span>
                  </h1>
                  <Percikan awal className="absolute -top-10 right-0 hidden text-kuning sm:block" />
                </div>
                <p className="a-naik mt-8 max-w-xl leading-[1.8] text-white/95 [--tunda:.3s] md:text-lg">{t.hero.isi}</p>
                <div className="a-naik mt-10 flex flex-wrap gap-4 [--tunda:.45s]">
                  <Tombol href="#kontak">{t.hero.tombol1}</Tombol>
                  <Tombol href="#kontak" garis>{t.hero.tombol2}</Tombol>
                </div>
              </div>
              <div className="relative mx-auto flex w-full max-w-[560px] items-end justify-center self-end">
                <div data-lapis="0.22" className="absolute top-6 right-0 h-36 w-40 text-white/35 titik" />
                <div data-lapis="0.3" className="absolute inset-x-0 bottom-10"><Lengkung className="w-full text-white/60" /></div>
                <div data-lapis="0.16" className="relative w-[74%] max-w-[430px]">
                  <Image src="/images/talent-hero.png" alt="" width={457} height={649} preload sizes="(min-width: 1024px) 430px, 74vw" className="a-tegak w-full" />
                </div>
                <div data-lapis="-0.1" className="absolute bottom-20 left-0 w-[45%] lg:bottom-24 lg:w-[42%]">
                  <FotoBesar src="/images/kelas-jepang.jpg" alt={t.hero.alt} keterangan={t.hero.program} buka={t.hero.fotoBuka} tutup={t.hero.fotoTutup} />
                </div>
              </div>
            </div>
          </div>
          <div className="relative z-10 mx-auto -mt-10 max-w-6xl px-5 lg:-mt-14 lg:px-8">
            <dl className={`${kartu} grid grid-cols-2 gap-x-5 gap-y-10 px-5 py-10 lg:grid-cols-4 lg:gap-x-8 lg:px-10 lg:py-12`}>
              {t.angka.map(([a, l], i) => (
                <div key={l} data-muncul="putar" className="flex flex-col items-center text-center">
                  <Ikon ikon={ikon.angka[i]} className="size-14 bg-kabut text-biru md:size-16" />
                  <dt className="order-2 mt-2 text-xs leading-normal text-abu sm:text-sm">{l}</dt>
                  <dd className="mt-4 font-judul text-2xl font-bold text-biru md:text-[2rem] md:leading-tight">{a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="shingitai" className="bg-kabut">
          <div className={`${wadah} pt-24 pb-20 lg:pt-32 lg:pb-28`}>
            <Judul teks={t.sgt.judul} ja={ja} />
            <p data-muncul="naik" className="mx-auto mt-5 max-w-2xl text-center leading-[1.8] text-abu">{t.sgt.isi}</p>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {t.sgt.pilar.map(([k, l, p], i) => (
                <div key={k} data-muncul="putar" className={`${kartu} relative overflow-hidden px-7 pt-8 pb-9`}>
                  <Ikon ikon={ikon.pilar[i]} className="size-20 bg-biru text-white" />
                  <p lang="ja" aria-hidden className="absolute -top-3 right-3 font-mincho text-[8.5rem] leading-none text-biru/15 select-none">{k}</p>
                  <h3 className="mt-7 text-xl font-semibold">{l}</h3>
                  <p className="mt-3 leading-[1.8] text-abu">{p}</p>
                </div>
              ))}
            </div>
            <p data-muncul="naik" className={`mx-auto mt-10 w-fit rounded-2xl bg-kuning px-7 py-4 text-center font-judul font-semibold text-black ${ja ? "text-base md:text-lg" : "text-lg md:text-xl"}`}>{t.sgt.penutup}</p>
          </div>
        </section>

        <section id="tentang" className="overflow-hidden bg-white">
          <div className={`${wadah} py-20 lg:py-28`}>
            <div className="grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-16">
              <div data-muncul="naik" className="relative">
                <div data-lapis="0.12" className="titik absolute -top-7 -left-5 h-40 w-44 text-biru/40" />
                <div className="absolute -right-3 -bottom-3 h-2/3 w-2/3 rounded-[28px] bg-kuning md:-right-4 md:-bottom-4" />
                <Image src="/images/angkatan-utuh.jpg" alt={t.tentang.alt} width={2000} height={1180} sizes="(min-width: 1024px) 680px, 95vw" className="relative h-auto w-full rounded-[24px]" />
              </div>
              <div>
                <Judul teks={t.tentang.judul} ja={ja} className="" />
                {t.tentang.isi.map((p) => <p key={p} data-muncul="naik" className="mt-5 leading-[1.8] text-abu">{p}</p>)}
                <p data-muncul="putar" className="mt-7 flex gap-4 rounded-2xl bg-kabut p-5 leading-[1.7] font-semibold"><Ikon ikon={Target} className="size-12 bg-biru text-white" /><span>{t.tentang.tegas}</span></p>
              </div>
            </div>
            <figure data-muncul="putar" className="ombak relative mt-20 overflow-hidden rounded-[28px] bg-biru px-7 py-10 text-white md:px-14 md:py-14">
              <Quote aria-hidden className="size-14 rotate-180 fill-kuning text-kuning" />
              <p lang="ja" aria-hidden data-lapis="-0.12" className="pointer-events-none absolute -right-6 -bottom-10 font-mincho text-[14rem] leading-none text-white/10 select-none lg:text-[24rem]">育</p>
              <div className="relative max-w-4xl">
                <h3 className="mt-5 font-semibold text-kuning">{t.tentang.sambutan}</h3>
                <blockquote className={`mt-3 font-medium ${ja ? "leading-[2] md:text-lg md:leading-[1.95]" : "leading-[1.8] md:text-xl md:leading-[1.75]"}`}>{t.tentang.kutipan}</blockquote>
                <figcaption className="mt-7 flex items-center gap-4">
                  {lengkapi.fotoFounder && <Image src={lengkapi.fotoFounder} alt="" width={120} height={120} className="size-14 rounded-full object-cover" />}
                  <span>{lengkapi.namaFounder && <b className="block">{lengkapi.namaFounder}</b>}{t.tentang.jabatan}</span>
                </figcaption>
              </div>
            </figure>
          </div>
        </section>

        <section id="kurikulum" className="bg-kabut">
          <div className={`${wadah} py-20 lg:py-24`}>
            <Judul teks={t.kurikulum.judul} ja={ja} />
            <div className={`${kartu} mt-12 px-4 py-9 md:px-10`}>
              <h3 className="text-center font-semibold">{t.kurikulum.program}</h3>
              <ol data-muncul="garis" className="relative mt-7 grid grid-cols-4 before:absolute before:top-7 before:right-[12.5%] before:left-[12.5%] before:h-1 before:origin-left before:bg-biru/30 md:before:top-10">
                {t.kurikulum.tahap.map(([a, b], i) => (
                  <li key={a} data-muncul="putar" className="flex flex-col items-center text-center text-xs sm:text-base">
                    <Ikon ikon={ikon.tahap[i]} className={`relative size-14 ring-6 ring-white md:size-20 ${i === 3 ? "bg-kuning text-black" : "bg-biru text-white"}`} />
                    <span className="mt-3 text-abu">{a}</span><b className="font-judul font-semibold sm:text-lg">{b}</b>
                  </li>
                ))}
              </ol>
              {lengkapi.tingkatKelulusan && <p className="mt-7 text-center">{t.kurikulum.lulus}: <b>{lengkapi.tingkatKelulusan}</b></p>}
            </div>
            <ul className="mt-6 grid gap-6 md:grid-cols-2">
              {t.kurikulum.poin.map((p, i) => <li key={p} data-muncul="putar" className={`${kartu} flex items-center gap-5 p-6`}><Ikon ikon={ikon.poin[i]} className="size-14 bg-kabut text-biru" /><span className="leading-[1.7] font-medium">{p}</span></li>)}
            </ul>
          </div>
        </section>

        <section id="jaringan" className="bg-white">
          <div className={`${wadah} py-20 lg:py-24`}>
            <Judul teks={t.jaringan.judul} ja={ja} />
            <p data-muncul="naik" className="mx-auto mt-5 max-w-3xl text-center leading-[1.8] text-abu">{t.jaringan.isi}</p>
            <dl className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {t.jaringan.wilayah.map(([w, k], i) => (
                <div key={w} data-muncul="naik" className="overflow-hidden rounded-[20px] bg-kabut">
                  <dt className="ombak flex items-center gap-3 bg-biru px-6 py-4 font-judul font-semibold text-white">{w}</dt>
                  {k.map((c, n) => <dd key={c} className={`flex items-center gap-3 px-6 pt-4 last:pb-6 ${i + n === 0 ? "font-bold" : "font-medium"}`}>{i + n === 0 ? <Building2 aria-hidden className="size-5 shrink-0 text-biru" /> : <MapPin aria-hidden className="size-5 shrink-0 text-biru" />}{c}</dd>)}
                </div>
              ))}
            </dl>
            <div data-muncul="naik" className="ombak mt-8 grid grid-cols-1 gap-7 rounded-[28px] bg-biru px-4 pt-8 pb-4 text-white md:p-10 lg:grid-cols-[1fr_1.25fr] lg:items-center lg:gap-12 lg:p-12">
              <div className="min-w-0 px-2 md:px-0">
                <h3 className="text-[1.75rem] leading-tight font-bold md:text-4xl">{t.jaringan.mitra}</h3>
                <p className="mt-3 max-w-md leading-[1.8] text-white/95">{t.jaringan.mitraIsi}</p>
              </div>
              <ul className="grid min-w-0 grid-cols-1 gap-4">
                {t.jaringan.mitraNama.map(([nama, lokasi], i) => (
                  <li key={nama} data-muncul="naik" className="flex items-center gap-4 rounded-[20px] bg-white p-4 text-black md:gap-6 md:px-6">
                    <Image src={logoMitra[i]} alt="" width={480} height={480} sizes="112px" className="size-20 shrink-0 rounded-full md:size-28" />
                    <div className="min-w-0">
                      <h4 className="font-judul text-lg leading-snug font-semibold md:text-2xl">{nama}</h4>
                      <p className="mt-1.5 flex items-start gap-2 text-sm leading-snug text-abu md:text-base"><MapPin aria-hidden className="mt-px size-4 shrink-0 text-biru md:size-5" /><span className="min-w-0">{lokasi}</span></p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="bidang" className="ombak bg-biru text-white">
          <div className={`${wadah} py-20 lg:py-24`}>
            <Judul teks={t.bidang.judul} ja={ja} terang />
            <p data-muncul="naik" className="mt-5 text-center text-white/95">{t.bidang.isi}</p>
            <ul className="mt-12 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-3">
              {t.bidang.daftar.map(([jp, l], i) => (
                <li key={jp} data-muncul="putar" className="group flex flex-col items-center rounded-[20px] bg-white px-3 py-7 text-center text-tinta sm:flex-row sm:gap-5 sm:px-6 sm:text-left">
                  <Ikon ikon={ikon.bidang[i]} className="size-16 bg-kabut text-biru transition-colors group-hover:bg-kuning group-hover:text-black md:size-[72px]" />
                  <div className="mt-4 sm:mt-0"><h3 lang="ja" className="text-base font-bold sm:text-xl">{jp}</h3><p lang={ja ? "en" : "id"} className="mt-1 text-sm text-abu">{l}</p></div>
                </li>
              ))}
            </ul>
            <div data-muncul="naik" className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 text-center"><p>{t.bidang.lain}</p><Tombol href="#kontak">{t.bidang.tautan}</Tombol></div>
          </div>
        </section>

        <section id="alur" className="bg-white">
          <div className={`${wadah} py-20 lg:py-24`}>
            <Judul teks={t.alur.judul} ja={ja} />
            <ol className="mt-14 grid gap-5 md:grid-cols-5 md:gap-4">
              {t.alur.langkah.map(([j, p], i) => (
                <li key={j} data-muncul="putar" className="relative flex gap-5 rounded-[20px] bg-kabut p-6 md:flex-col md:items-center md:gap-0 md:px-4 md:pt-9 md:text-center">
                  <span className="relative h-fit"><Ikon ikon={ikon.alur[i]} className="size-16 bg-biru text-white md:size-20" /><b className="absolute -top-1 -right-1 grid size-7 place-items-center rounded-full bg-kuning text-sm text-black">{i + 1}</b></span>
                  <div><h3 className="text-lg leading-snug font-semibold md:mt-6">{j}</h3><p className="mt-2 text-sm leading-relaxed text-abu">{p}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="legal" className="bg-kabut">
          <div className={`${wadah} py-20 lg:py-24`}>
            <Judul teks={t.legal.judul} ja={ja} />
            <dl className="mx-auto mt-12 max-w-5xl space-y-4">
              {t.legal.baris.map(([k, v], i) => (
                <div key={k} data-muncul="kiri" className="grid grid-cols-[3rem_1fr] items-center gap-x-5 gap-y-1 rounded-2xl bg-white p-5 md:grid-cols-[3rem_11rem_1fr] md:px-7">
                  <dt className="contents font-judul font-semibold"><Ikon ikon={ikon.legal[i]} className="size-12 bg-biru text-white" /><span>{k}</span></dt>
                  <dd className="leading-[1.75] text-abu max-md:col-start-2">{v}{i === 0 && lengkapi.nomorIzinLpk && ` ${t.legal.nomor}: ${lengkapi.nomorIzinLpk}`}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="kontak" className="bg-white">
          <div className={`${wadah} py-14 md:py-20 lg:py-28`}>
            <div className="relative grid grid-cols-1 gap-7 overflow-hidden rounded-[28px] bg-muda p-2.5 pt-8 sm:p-6 md:gap-10 md:p-10 lg:grid-cols-[1fr_1.15fr] lg:gap-12 lg:p-14">
              <div className="relative flex flex-col px-3.5 sm:px-0">
                <Percikan className="mb-2 -scale-x-100 text-biru" />
                <Judul teks={t.kontak.judul} ja={ja} className="" />
                <p data-muncul="naik" className="mt-5 leading-[1.8] text-[#41505f]">{t.kontak.isi}</p>
                <div className="relative mt-auto hidden h-72 lg:block">
                  <div data-lapis="0.12" className="titik absolute bottom-0 left-0 h-40 w-52 text-biru/30" />
                  <div data-lapis="0.05" className="absolute top-8 left-1/2 w-[290px] -translate-x-1/2"><Image src="/images/talent-konsultasi.png" alt="" width={598} height={1500} sizes="290px" className="w-full" /></div>
                </div>
              </div>
              <div data-muncul="naik" className="relative"><Formulir t={t} /></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-kaki text-white">
        <div className={`${wadah} py-16`}>
          <div className="grid gap-10 md:grid-cols-[1.4fr_1.3fr_1.2fr]">
            <div data-muncul="naik">
              <Image src="/images/logo-putih.png" alt="Mendunia.id" width={800} height={229} className="h-11 w-auto" />
              <p className="mt-5 max-w-xs leading-relaxed text-white/85">{t.kaki}</p>
              <Image src="/images/logo-jepang.png" alt="Mendunia Jepang Indonesia" width={400} height={400} className="mt-6 size-20" />
            </div>
            <ul data-muncul="naik" className="grid grid-cols-2 content-start gap-x-6 gap-y-3 font-medium">{t.menu.map(([l, h]) => <li key={h}><a href={h} className="hover:text-kuning">{l}</a></li>)}</ul>
            <dl data-muncul="naik" className="space-y-5">
              <div className="grid grid-cols-[2.75rem_1fr] items-center gap-x-4"><dt className="contents text-sm"><Ikon ikon={MapPin} className="row-span-2 size-11 bg-biru text-white" /><span className="text-white/80">{t.kontak.alamat[0]}</span></dt><dd className="col-start-2 font-semibold">{t.kontak.alamat[1]}</dd></div>
              <div className="grid grid-cols-[2.75rem_1fr] items-center gap-x-4"><dt className="contents text-sm"><Ikon ikon={MessageCircle} className="row-span-2 size-11 bg-biru text-white" /><span className="text-white/80">WhatsApp</span></dt><dd className="col-start-2 font-semibold"><a href={wa()} className="hover:text-kuning">+62 895 3916 85825</a></dd></div>
              {lengkapi.email && <div className="grid grid-cols-[2.75rem_1fr] items-center gap-x-4"><dt className="contents text-sm"><Ikon ikon={Mail} className="row-span-2 size-11 bg-biru text-white" /><span className="text-white/80">{t.kontak.form.email}</span></dt><dd className="col-start-2 font-semibold"><a href={`mailto:${lengkapi.email}`} className="hover:text-kuning">{lengkapi.email}</a></dd></div>}
            </dl>
          </div>
          <p className="mt-12 border-t border-white/20 pt-6 text-sm text-white/80">© PT Indonesia Sukses Mendunia · mendunia.id</p>
        </div>
      </footer>
      <Gerak />
    </>
  );
}
