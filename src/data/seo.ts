import type { Metadata } from "next";
import { lengkapi } from "./perusahaan";
import { sosial, WA_NOMOR } from "./site";

export const SITUS = "https://mendunia.id";

const bahasa = { id: "/", ja: "/ja", "x-default": "/" };

type Halaman = { alamat: string; judul: string; isi: string; gambar: string; alt: string; ja?: boolean; duaBahasa?: boolean };

// Judul, deskripsi, alamat resmi, dan pratinjau tautan (WhatsApp, Facebook, X) untuk satu halaman.
export function seo({ alamat, judul, isi, gambar, alt, ja = false, duaBahasa = false }: Halaman): Metadata {
  return {
    title: judul,
    description: isi,
    alternates: { canonical: alamat, ...(duaBahasa && { languages: bahasa }) },
    openGraph: {
      type: "website", siteName: "Mendunia.id", url: alamat, title: judul, description: isi,
      locale: ja ? "ja_JP" : "id_ID", ...(duaBahasa && { alternateLocale: ja ? "id_ID" : "ja_JP" }),
      images: [{ url: gambar, width: 1200, height: 630, alt }],
    },
    twitter: { card: "summary_large_image", title: judul, description: isi, images: [{ url: gambar, alt }] },
  };
}

// Data lembaga untuk Google (schema.org). Email muncul sendiri setelah diisi di perusahaan.ts.
export const lembaga = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "@id": `${SITUS}/#lembaga`,
  name: "LPK Mendunia",
  alternateName: ["Mendunia.id", "LPKメンドゥニア"],
  legalName: "PT Indonesia Sukses Mendunia",
  url: SITUS,
  logo: `${SITUS}/images/logo-biru.png`,
  image: `${SITUS}/images/bagikan-id.jpg`,
  description: "Lembaga pelatihan kerja yang mendidik siswa dari nol sampai lulus JFT-Basic A2 dan siap bekerja di Jepang.",
  address: { "@type": "PostalAddress", addressLocality: "Cianjur", addressRegion: "Jawa Barat", addressCountry: "ID" },
  telephone: `+${WA_NOMOR}`,
  contactPoint: { "@type": "ContactPoint", contactType: "customer service", telephone: `+${WA_NOMOR}`, availableLanguage: ["id"] },
  sameAs: sosial.map((s) => s.href),
  ...(lengkapi.email && { email: lengkapi.email }),
};
