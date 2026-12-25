"use client";

import { Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";

type Props = { src: string; alt: string; keterangan: string; buka: string; tutup: string };

// Foto kecil yang bisa diklik untuk dibuka besar. Memakai <dialog>, jadi tombol Esc dan fokus diurus browser.
export default function FotoBesar({ src, alt, keterangan, buka, tutup }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <figure className="a-letup group/foto relative rounded-2xl bg-white p-2 text-tinta shadow-[0_20px_45px_-15px_rgb(0_30_60/.6)]">
        <div className="relative overflow-hidden rounded-xl">
          <Image src={src} alt={alt} width={2000} height={1500} sizes="260px" className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover/foto:scale-105" />
          <span aria-hidden className="absolute top-2 right-2 grid size-8 place-items-center rounded-full bg-kuning text-black transition-transform duration-300 group-hover/foto:scale-110"><Maximize2 className="size-4" /></span>
        </div>
        <figcaption className="px-1.5 pt-2 pb-1 text-[11px] leading-snug font-semibold sm:text-[13px]">{keterangan}</figcaption>
        <button type="button" aria-haspopup="dialog" aria-label={`${buka}: ${keterangan}`} onClick={() => dialog.current?.showModal()} className="absolute inset-0 cursor-zoom-in rounded-2xl" />
      </figure>

      <dialog ref={dialog} aria-label={keterangan} onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }} className="modal-foto m-auto w-[min(94vw,calc(80dvh*4/3),1200px)] max-w-none overflow-hidden rounded-[20px] bg-white text-tinta md:rounded-[28px]">
        <div className="p-2 md:p-3">
          <Image src={src} alt={alt} width={2000} height={1500} sizes="(min-width: 1280px) 1200px, 94vw" className="aspect-[4/3] w-full rounded-[14px] bg-kabut object-cover md:rounded-[20px]" />
          <p className="px-2 pt-3 pb-2 font-judul font-semibold md:text-lg">{keterangan}</p>
        </div>
        <button type="button" aria-label={tutup} onClick={() => dialog.current?.close()} className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-kuning text-black transition-colors hover:bg-biru hover:text-white md:top-6 md:right-6"><X aria-hidden /></button>
      </dialog>
    </>
  );
}
