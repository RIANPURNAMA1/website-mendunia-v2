import DuaBahasa from "@/components/perusahaan/DuaBahasa";
import Halaman from "@/components/perusahaan/Halaman";
import { hurufJa, id, ja } from "@/data/perusahaan";
import { seo } from "@/data/seo";
import { judulPerusahaan } from "@/data/site";

export const metadata = seo({
  alamat: "/", duaBahasa: true,
  judul: judulPerusahaan.id,
  isi: "Satu standar pendidikan di delapan cabang, dari nol sampai lulus JFT-Basic A2 dan siap bekerja di Jepang.",
  gambar: "/images/bagikan-id.jpg", alt: "LPK Mendunia, pendidikan untuk kerja di Jepang",
});

export default function Page() {
  return <DuaBahasa awal="id" id={<Halaman t={id} />} ja={<Halaman t={ja} />} hurufJa={hurufJa} />;
}
