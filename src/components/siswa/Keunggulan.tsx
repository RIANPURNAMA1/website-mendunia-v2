import { BookOpenCheck, Clock, ShieldCheck, Wallet } from "lucide-react";
import { Ikon, Judul } from "@/components/Bagian";
import { garansi, keunggulan } from "@/data/site";

const ikon = [Clock, Wallet, BookOpenCheck, ShieldCheck];

export default function Keunggulan() {
  return (
    <section id="tentang" className="bg-kabut">
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-16 lg:px-8 lg:pt-24">
        <Judul teks="Kenapa harus ikut Kelas *di Mendunia.id*" className="mx-auto max-w-xl text-center" />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[...keunggulan, garansi].map((k, i) => (
            <li key={k.judul} data-muncul="putar" className="flex flex-col items-center rounded-[20px] bg-white px-6 pt-8 pb-9 text-center shadow-[0_18px_40px_-26px_rgb(0_80_138/.55)]">
              <Ikon ikon={ikon[i]} className={`size-20 ${i === 3 ? "bg-kuning text-black" : "bg-biru text-white"}`} />
              <h3 className="mt-6 text-lg leading-snug font-semibold">{k.judul}</h3><p className="mt-3 text-sm leading-[1.75] text-abu">{k.isi}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
