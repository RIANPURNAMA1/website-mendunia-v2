import { Clock, GraduationCap, HeartHandshake, MapPin, Route, type LucideIcon } from "lucide-react";
import { Judul, Tombol } from "@/components/Bagian";
import FotoParalaks from "@/components/FotoParalaks";
import { cabang, program, wa } from "@/data/site";

const ikon: Record<string, LucideIcon> = { "Jalur kerja": Route, "Target tes": GraduationCap, "Durasi belajar": Clock, "Pendampingan": HeartHandshake };

function IkonRinci({ k }: { k: string }) {
  const I = ikon[k];
  return <I aria-hidden className="size-5 shrink-0 text-biru" />;
}

export default function Program() {
  return (
    <>
      <section id="program" className="bg-kabut">
        <div className="mx-auto max-w-7xl px-5 pt-10 pb-20 lg:px-8 lg:pb-28">
        <Judul teks="Program Kelas Mendunia *yang cocok untuk kamu*" />
        <div className="mt-12 grid gap-8">
          {program.map((p) => (
            <article key={p.judul} data-muncul="naik" className="grid rounded-[24px] bg-white p-3 pb-7 shadow-[0_18px_40px_-26px_rgb(0_80_138/.55)] lg:grid-cols-2 lg:items-center lg:gap-8 lg:p-4">
              <FotoParalaks src={p.foto} alt={p.alt} sizes="(min-width: 1024px) 600px, 95vw" className="aspect-[5/4] rounded-2xl" posisi="object-[50%_40%]" />
              <div className="px-3 md:px-5 lg:py-6 lg:pr-10">
              <h3 className="mt-6 text-2xl font-bold md:text-[2rem] lg:mt-0">{p.judul}</h3>
              <dl className="mt-5 divide-y divide-garis border-y border-garis">
                {p.rincian.map(([k, v]) => (
                  <div key={k} className="grid items-center gap-x-4 gap-y-1 py-3.5 sm:grid-cols-[11rem_1fr]"><dt className="flex items-center gap-2.5 text-abu"><IkonRinci k={k} />{k}</dt><dd className="font-medium max-sm:pl-[1.9rem]">{v}</dd></div>
                ))}
              </dl>
              <div className="mt-6"><Tombol href={wa(`Halo Admin, saya mau tanya ${p.judul}.`)}>Tanya {p.judul}</Tombol></div>
              </div>
            </article>
          ))}
        </div>
      </div>
      </section>

      <section id="cabang" className="ombak bg-biru text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-16 lg:px-8 lg:py-24">
          <FotoParalaks src="/images/gedung.jpg" alt="Gedung bertingkat dengan taman di depannya" sizes="(min-width: 1024px) 580px, 100vw" className="aspect-[4/3] rounded-2xl lg:aspect-auto lg:h-full" />
          <div>
            <p className="font-medium text-white/95">Lebih suka belajar offline?</p>
            <Judul teks="Temukan cabang Mendunia.id *di kotamu*" terang className="mt-2" />
            <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {cabang.map((c) => (
                <li key={c} data-muncul="naik"><a href={wa(`Halo Admin, saya mau tanya cabang ${c}.`)} className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 font-semibold text-tinta hover:bg-kuning"><MapPin aria-hidden className="size-5 shrink-0 text-biru" />{c}</a></li>
              ))}
            </ul>
            <p className="mt-6 text-white/95">Dan kota-kota besar lainnya. Pilih kota untuk bertanya lewat WhatsApp.</p>
          </div>
        </div>
      </section>
    </>
  );
}
