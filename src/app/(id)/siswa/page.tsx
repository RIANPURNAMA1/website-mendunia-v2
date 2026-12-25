import Faq from "@/components/siswa/Faq";
import Gerak from "@/components/Gerak";
import Footer from "@/components/siswa/Footer";
import Header from "@/components/siswa/Header";
import Hero from "@/components/siswa/Hero";
import Keunggulan from "@/components/siswa/Keunggulan";
import Konsultasi from "@/components/siswa/Konsultasi";
import Program from "@/components/siswa/Program";
import Testimoni from "@/components/siswa/Testimoni";
import TombolWa from "@/components/siswa/TombolWa";
import { seo } from "@/data/seo";

export const metadata = seo({
  alamat: "/siswa",
  judul: "Kursus Bahasa Jepang untuk Kerja di Jepang | Mendunia.id",
  isi: "Kelas bahasa Jepang online dan offline. Persiapan tes JFT-Basic A2 untuk jalur Tokutei Ginou, didampingi sampai mendapat pekerjaan di Jepang.",
  gambar: "/images/bagikan-siswa.jpg", alt: "Mendunia.id, kursus bahasa Jepang untuk kerja di Jepang",
});

export default function Siswa() {
  return (
    <>
      <Header />
      <main id="atas">
        <Hero />
        <Keunggulan />
        <Program />
        <Testimoni />
        <Konsultasi />
        <Faq />
      </main>
      <Footer />
      <TombolWa />
      <Gerak />
    </>
  );
}
