import { wa } from "@/data/site";

export default function TombolWa() {
  return (
    <a href={wa()} target="_blank" rel="noopener noreferrer" aria-label="Chat WhatsApp" className="group fixed right-5 bottom-5 z-30 flex items-center gap-3">
      <span className="hidden rounded-full bg-white text-tinta px-4 py-2 text-sm shadow-md group-hover:block">Mau Tanya Program? Chat Kami!</span>
      <span className="grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-md">
        <svg viewBox="0 0 24 24" className="size-9" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinejoin="round">
          <path d="m3 21 1.300-4.700A9 9 0 1 1 7.800 19.800L3 21Z" />
          <path fill="currentColor" stroke="none" d="M8.700 7.300c.3 0 .6 0 .8.500l.7 1.700c.1.300 0 .500-.700 1.300.8 1.500 2 2.600 3.600 3.300.8-.900.9-1.100 1.300-.900l1.700.8c.4.200.4.400.3.900-.2 1-1.300 1.700-2.300 1.600-3.600-.5-6.700-3.500-7.200-6.900-.1-1 .8-2.300 1.800-2.300Z" />
        </svg>
      </span>
    </a>
  );
}
