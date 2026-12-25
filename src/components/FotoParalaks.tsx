import Image from "next/image";

type Props = { src: string; alt: string; sizes: string; className?: string; posisi?: string };

export default function FotoParalaks({ src, alt, sizes, className = "", posisi = "" }: Props) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div data-lapis="0.09" data-bingkai className="absolute inset-x-0 -top-[8%] h-[116%]">
        <Image src={src} alt={alt} fill sizes={sizes} className={`object-cover ${posisi}`} />
      </div>
    </div>
  );
}
