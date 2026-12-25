import Image from "next/image";
import { Judul, Tombol } from "@/components/Bagian";
import { Percikan } from "@/components/Coretan";
import { wa, WA_TAMPIL } from "@/data/site";

export default function Konsultasi() {
  return (
    <section id="kontak" className="bg-white px-5 pb-20 lg:px-8 lg:pb-28">
      <div className="relative mx-auto grid max-w-6xl overflow-hidden rounded-[28px] bg-muda px-6 pt-10 md:px-14 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:pt-0">
        <div className="lg:py-20">
          <Percikan className="mb-2 -scale-x-100 text-biru" />
          <Judul teks="Wujudkan Mimpimu dan Raih Suksesmu *untuk Kerja Mendunia*" className="max-w-xl" />
          <p data-muncul="naik" className="mt-5 mb-8 leading-relaxed text-[#41505f] md:text-lg">Konsultasikan dulu dengan admin lewat WhatsApp di <span className="whitespace-nowrap">{WA_TAMPIL}</span>.</p>
          <Tombol href={wa()}>Hubungi Admin</Tombol>
        </div>
        <div className="relative mt-8 h-80 lg:mt-0 lg:h-[460px]">
          <div data-lapis="0.12" className="titik absolute top-10 right-0 h-48 w-56 text-biru/30" />
          <div data-lapis="0.07" className="absolute top-6 left-1/2 w-64 -translate-x-1/2 lg:top-10 lg:w-[330px]"><Image src="/images/talent-konsultasi.png" alt="Siswi Mendunia.id menunjuk ke atas" width={598} height={1500} sizes="330px" className="w-full" /></div>
        </div>
      </div>
    </section>
  );
}
