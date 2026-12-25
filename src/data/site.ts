export const WA_NOMOR = "62895391685825";
export const WA_TAMPIL = "0895 3916 85825";
export const wa = (pesan?: string) =>
  `https://wa.me/${WA_NOMOR}${pesan ? `?text=${encodeURIComponent(pesan)}` : ""}`;

export const menu = [
  { label: "Program", href: "#program" },
  { label: "Cabang", href: "#cabang" },
  { label: "Tentang", href: "#tentang" },
  { label: "Alumni", href: "#testimoni" },
  { label: "FAQ", href: "#faq" },
  { label: "Untuk perusahaan", href: "/" },
];

export const kelas = ["Kelas Online", "Kelas Offline", "Kelas Bisnis", "Kelas Spesial"];

// Rincian program diambil dari jawaban FAQ Mendunia.id.
export const program = [
  {
    judul: "Kelas Bahasa Jepang", foto: "/images/jepang.jpg", alt: "Gerbang kuil di Jepang",
    rincian: [
      ["Jalur kerja", "Tokutei Ginou"],
      ["Target tes", "JFT A2 Basic"],
      ["Pendampingan", "Sampai mendapat pekerjaan di Jepang"],
    ],
  },
];

export const cabang = ["Cianjur", "Batam", "Wonosobo", "Pati", "Kendal", "Bojonegoro", "Jember", "Bangkalan", "Tulungagung", "Banyuwangi"];

export const garansi = {
  judul: "100% Garansi Sampai Lulus & Kerja",
  isi: "Kami berikan keleluasaan bagi kamu untuk bisa terus mengikuti kelas jika kamu belum lulus tes sampai berangkat kerja",
};

export const keunggulan = [
  { judul: "Fleksibilitas", isi: "Pilihan kelas online, offline, karyawan dan bisnis" },
  { judul: "Terjangkau dan Transparan", isi: "Kami menyediakan program pelatihan yang murah dan transparan" },
  { judul: "Kurikulum dan Metode Terbukti", isi: "Kelas pelatihan dirancang dengan kurikulum yang terbukti banyak yang lulus tes dan bahkan dengan nilai Full Poin (nilai penuh)" },
];

export const sosial = [
  { nama: "Instagram", href: "https://www.instagram.com/suksesmendunia" },
  { nama: "TikTok", href: "https://www.tiktok.com/@menduniaid" },
  { nama: "Facebook", href: "https://www.facebook.com/suksesmendunia" },
  { nama: "YouTube", href: "https://youtube.com/@suksesmendunia2797" },
];

// Judul tab halaman perusahaan, juga dipakai saat bahasa diganti di tempat.
export const judulPerusahaan = {
  id: "LPK Mendunia | Pendidikan untuk kerja di Jepang",
  ja: "LPKメンドゥニア | 日本就労のための人材育成",
};
