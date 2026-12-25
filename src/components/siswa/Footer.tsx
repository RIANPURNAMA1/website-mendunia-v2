import Image from "next/image";
import { menu, sosial, wa, WA_TAMPIL } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-kaki text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-[1.6fr_1fr_1fr_1.3fr]">
          <div>
            <Image src="/images/logo-putih.png" alt="Mendunia.id" width={800} height={229} className="h-12 w-auto" />
            <Image src="/images/logo-jepang.png" alt="Mendunia Jepang Indonesia" width={400} height={400} className="mt-8 size-22" />
          </div>
          <ul className="space-y-3">{menu.map((m) => <li key={m.href}><a href={m.href} className="hover:text-kuning">{m.label}</a></li>)}</ul>
          <ul className="space-y-3">{sosial.map((s) => <li key={s.nama}><a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-kuning">{s.nama}</a></li>)}</ul>
          <a href={wa()} className="group self-start">Admin Mendunia<br /><b className="mt-1 block text-xl group-hover:text-kuning">{WA_TAMPIL}</b></a>
        </div>
        <p className="mt-14 border-t border-white/20 pt-6 text-sm text-white/90">Copyright © Mendunia.id</p>
      </div>
    </footer>
  );
}
