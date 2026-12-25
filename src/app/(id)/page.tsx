import Halaman from "@/components/perusahaan/Halaman";
import { id } from "@/data/perusahaan";
import { seo } from "@/data/seo";

export const metadata = seo({
  alamat: "/", duaBahasa: true,
  judul: "LPK Mendunia | Pendidikan untuk kerja di Jepang",
  isi: "Satu standar pendidikan di delapan cabang, dari nol sampai lulus JFT-Basic A2 dan siap bekerja di Jepang.",
  gambar: "/images/bagikan-id.jpg", alt: "LPK Mendunia, pendidikan untuk kerja di Jepang",
});

export default function Page() {
  return <Halaman t={id} />;
}
