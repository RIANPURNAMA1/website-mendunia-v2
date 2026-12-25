// Isi dari dokumen "Versi Jepang (JP/ID)". Kata di antara *bintang* pada judul diberi warna.
// BELUM LENGKAP, isi lalu tampilannya muncul otomatis: nama founder, email, nomor izin LPK, tingkat kelulusan.
export const lengkapi = {
  namaFounder: "",
  fotoFounder: "",
  email: "",
  nomorIzinLpk: "",
  tingkatKelulusan: "",
};

export const id = {
  bahasa: "id" as "id" | "ja",
  subLogo: "LPK Mendunia · Jepang",
  menuLabel: "Menu", tutupLabel: "Tutup", siswa: "Untuk calon siswa", grup: ["Program", "Lembaga"],
  menu: [["Shin-Gi-Tai", "#shingitai"], ["Tentang kami", "#tentang"], ["Kurikulum", "#kurikulum"], ["Jaringan", "#jaringan"], ["Bidang kerja", "#bidang"], ["Alur", "#alur"]],
  hero: {
    fotoBuka: "Perbesar foto", fotoTutup: "Tutup foto",
    garis: "mendidik",
    label: "LPK Mendunia · Pendidikan untuk kerja di Jepang",
    judul: ["Kami tidak hanya mengirim orang.", "Kami mendidik mereka."],
    isi: "Satu standar pendidikan di delapan cabang, dari nol sampai lulus JFT-Basic A2 dan siap bekerja di Jepang.",
    tombol1: "Minta company profile", tombol2: "Konsultasi kerja sama",
    alt: "Siswa LPK Mendunia berkemeja putih dan dasi merah belajar bahasa Jepang di kelas",
    program: "Mendunia Shin-Gi-Tai Program",
  },
  angka: [["2,000+", "siswa telah kami didik"], ["1 + 8", "kantor pusat + 8 cabang"], ["4 bulan", "menuju JFT-Basic A2"], ["6 bidang", "kaigo, makanan, pertanian, dll."]],
  tentang: {
    judul: "Tentang *LPK Mendunia*",
    isi: ["LPK Mendunia adalah lembaga pelatihan kerja resmi di bawah PT Indonesia Sukses Mendunia, berpusat di Cianjur, Jawa Barat.", "Kami mendidik calon tenaga kerja Indonesia agar siap bekerja dan hidup di Jepang: bahasanya, cara kerjanya, dan sikapnya."],
    tegas: "Ukuran keberhasilan kami bukan berapa orang yang berangkat, tetapi seberapa siap mereka saat tiba di tempat kerja.",
    sambutan: "Sambutan founder",
    kutipan: "Kami percaya keberhasilan di Jepang dimulai dari pendidikan yang sungguh-sungguh. Karena itu setiap siswa kami belajar dengan kurikulum yang sama, dibina dengan disiplin yang sama, dan dipersiapkan dengan standar yang sama, di cabang mana pun mereka belajar. Kami ingin perusahaan di Jepang menerima rekan kerja yang siap, bukan sekadar pekerja yang datang.",
    jabatan: "Founder & Direktur",
    alt: "Satu angkatan siswa LPK Mendunia berseragam biru",
  },
  sgt: {
    judul: "Mendunia *Shin-Gi-Tai Program*",
    isi: "Dalam budaya Jepang, shin-gi-tai berarti keseimbangan hati, keterampilan, dan tubuh. Kami menjadikannya kerangka pembinaan setiap siswa.",
    pilar: [
      ["心", "Shin · hati", "Pembinaan rohani dan kedisiplinan: tepat waktu, tata krama, kebersihan, dan tanggung jawab dalam kegiatan sehari-hari."],
      ["技", "Gi · keterampilan", "Kurikulum bahasa Jepang standar dengan target JFT-Basic A2, ditambah pengenalan budaya kerja Jepang dan bekal dasar bidang kerja."],
      ["体", "Tai · tubuh", "Latihan fisik rutin untuk membangun stamina dan kesehatan, agar siap dengan ritme kerja di Jepang."],
    ],
    penutup: "Bahasa saja tidak cukup. Kami menyiapkan orangnya secara utuh.",
  },
  kurikulum: {
    judul: "Satu standar pendidikan, *delapan cabang*",
    program: "Program 4 bulan",
    tahap: [["Bulan 1", "Dasar"], ["Bulan 2", "Pondasi"], ["Bulan 3", "Lanjutan"], ["JFT-Basic", "A2"]],
    lulus: "Tingkat kelulusan JFT-Basic A2",
    poin: ["Kurikulum disusun oleh kantor pusat dan dipakai sama persis di semua cabang.", "Target sejak hari pertama: lulus JFT-Basic level A2, syarat bahasa untuk Tokutei Ginou (SSW).", "Program 4 bulan dari nol sampai siap tes. Sebagian siswa sudah lulus di bulan ketiga.", "Siapa pun pengajarnya dan di cabang mana pun siswanya belajar, hasil yang dituju sama."],
  },
  jaringan: {
    judul: "Jaringan *pendidikan kami*",
    isi: "Berpusat di Cianjur, dengan delapan cabang aktif di Jawa Barat, Jawa Tengah, Jawa Timur, dan Kepulauan Riau. Semua cabang memakai kurikulum dan standar yang sama.",
    wilayah: [["Jawa Barat", ["Cianjur · kantor pusat", "Cianjur · 2 cabang"]], ["Jawa Tengah", ["Pati", "Kendal", "Wonosobo"]], ["Jawa Timur", ["Bojonegoro", "Tulungagung"]], ["Kepulauan Riau", ["Batam"]]] as [string, string[]][],
    mitra: "LPK mitra utama",
    mitraIsi: "Selain delapan cabang, kami bekerja sama erat dengan dua LPK mitra utama.",
    mitraNama: [["LPK Wargi Sakura", "Sukaluyu, Cianjur, Jawa Barat"], ["LPK ISAMI", "Bandung Barat, Jawa Barat"]],
  },
  bidang: {
    judul: "Bidang kerja *lulusan kami*",
    isi: "Lulusan kami dipersiapkan untuk bekerja di bidang-bidang berikut.",
    daftar: [["介護", "Perawatan lansia"], ["飲食料品製造業", "Pengolahan makanan & minuman"], ["農業", "Pertanian"], ["ビルクリーニング", "Kebersihan gedung"], ["外食業", "Restoran & layanan makanan"], ["建設", "Konstruksi"]],
    lain: "Butuh bidang lain? Hubungi kami untuk diskusi.", tautan: "Hubungi kami",
  },
  legal: {
    judul: "Legalitas", nomor: "Nomor izin",
    baris: [["Status LPK", "Lembaga pelatihan kerja (LPK) resmi berizin."], ["Status SO", "Izin sebagai Sending Organization (SO) saat ini sedang dalam proses."], ["Penempatan", "Penempatan kerja ke Jepang dilakukan bersama P3MI (perusahaan penempatan pekerja migran Indonesia) resmi yang berizin."], ["Peran kami", "Fokus kami adalah pendidikan dan pembinaan, agar setiap kandidat yang diproses benar-benar siap."]],
  },
  alur: {
    judul: "Alur *kerja sama*",
    langkah: [["Konsultasi", "Kebutuhan bidang, jumlah orang, dan jadwal."], ["Seleksi & wawancara", "Seleksi kandidat dan wawancara (bisa online)."], ["Pendidikan & pembinaan", "Dengan Mendunia Shin-Gi-Tai Program."], ["Dokumen & keberangkatan", "Diurus bersama P3MI mitra resmi."], ["Mulai bekerja", "Mulai bekerja di perusahaan Anda."]],
  },
  kontak: {
    judul: "Mari bicarakan *kebutuhan tenaga kerja* Anda",
    isi: "Kami siap mengirimkan company profile dan menjawab pertanyaan Anda.",
    alamat: ["Alamat", "Cianjur, Jawa Barat, Indonesia"],
    form: { perusahaan: "Nama perusahaan", nama: "Nama penanggung jawab", email: "Email", telepon: "Nomor telepon", bidang: "Bidang yang dibutuhkan", pesan: "Pesan", lainnya: "Bidang lain", kirim: "Kirim lewat WhatsApp", catatan: "Tombol ini membuka WhatsApp dengan isi formulir yang sudah tersusun." },
  },
  kaki: "LPK Mendunia · Pendidikan untuk kerja di Jepang",
};

export type Isi = typeof id;

export const ja: Isi = {
  bahasa: "ja",
  subLogo: "LPKメンドゥニア",
  menuLabel: "メニュー", tutupLabel: "閉じる", siswa: "", grup: ["プログラム", "学校案内"],
  menu: [["心技体プログラム", "#shingitai"], ["私たちについて", "#tentang"], ["教育内容", "#kurikulum"], ["拠点", "#jaringan"], ["対応分野", "#bidang"], ["受け入れの流れ", "#alur"]],
  hero: {
    fotoBuka: "写真を拡大", fotoTutup: "写真を閉じる",
    garis: "育てます",
    label: "LPKメンドゥニア・日本就労のための人材育成機関",
    judul: ["送り出すだけではありません。", "私たちは、育てます。"],
    isi: "8拠点で統一された教育基準のもと、日本語ゼロからJFT-Basic（A2レベル）合格、そして日本での就労準備まで一貫して育成します。",
    tombol1: "会社案内を請求する", tombol2: "提携のご相談",
    alt: "教室で日本語を学ぶLPKメンドゥニアの訓練生",
    program: "Mendunia 心技体プログラム",
  },
  angka: [["2,000+", "名以上の育成実績"], ["1 + 8", "本部1拠点＋支部8拠点"], ["約4か月", "JFT-Basic（A2）合格を目標"], ["6分野", "介護・食品製造・農業ほか"]],
  tentang: {
    judul: "*LPKメンドゥニア*について",
    isi: ["LPKメンドゥニアは、PT Indonesia Sukses Mendunia が運営する、インドネシアの正式な許可を受けた職業訓練機関（LPK）です。本部は西ジャワ州チアンジュールにあります。", "日本で働き、暮らすために必要な日本語、仕事の進め方、そして心構えを身につけた人材を育成しています。"],
    tegas: "私たちが大切にしているのは、送り出した人数ではなく、職場に着いたその日からどれだけ準備ができているかです。",
    sambutan: "創業者メッセージ",
    kutipan: "日本での活躍は、真剣な教育から始まると私たちは考えています。そのため、どの拠点で学ぶ訓練生も、同じカリキュラム、同じ規律、同じ基準のもとで育成しています。日本の企業の皆さまに、ただ来日した人材ではなく、すぐに共に働ける仲間をお届けしたいと考えています。",
    jabatan: "創業者・代表取締役",
    alt: "青い制服を着たLPKメンドゥニアの訓練生の集合写真",
  },
  sgt: {
    judul: "Mendunia *心技体プログラム*",
    isi: "「心技体」とは、心・技・体の三つが調和してこそ本来の力を発揮できるという日本の考え方です。私たちはこの考え方を、すべての訓練生の育成の柱としています。",
    pilar: [
      ["心", "しん・こころ", "精神面の教育と規律。時間厳守、礼儀、整理整頓、責任感を日々の生活の中で身につけます。"],
      ["技", "ぎ・わざ", "JFT-Basic（A2レベル）合格を目標とした統一日本語カリキュラムに加え、日本の職場文化や各分野の基礎を学びます。"],
      ["体", "たい・からだ", "定期的な体力トレーニングにより、日本の仕事のリズムに対応できる体力と健康を養います。"],
    ],
    penutup: "日本語だけでは十分ではありません。私たちは「人」そのものを育てます。",
  },
  kurikulum: {
    judul: "8拠点、*ひとつの教育基準。*",
    program: "約4か月の育成ステップ",
    tahap: [["1か月目", "入門"], ["2か月目", "基礎"], ["3か月目", "応用"], ["JFT-Basic", "A2"]],
    lulus: "JFT-Basic（A2）合格率",
    poin: ["カリキュラムは本部が作成し、全拠点で同じ内容・同じ基準で実施しています。", "入校初日からの目標は、特定技能の日本語要件であるJFT-Basic（A2レベル）の合格です。", "日本語未経験の状態から約4か月で受験レベルに到達します。3か月目で合格する訓練生もいます。", "どの拠点・どの講師のもとで学んでも、目指す到達点は同じです。"],
  },
  jaringan: {
    judul: "育成*ネットワーク*",
    isi: "西ジャワ州チアンジュールの本部を中心に、西ジャワ州・中部ジャワ州・東ジャワ州・リアウ諸島州に8つの支部を展開しています。すべての支部で同じカリキュラムと基準を採用しています。",
    wilayah: [["西ジャワ州", ["チアンジュール本部", "チアンジュール支部 ×2"]], ["中部ジャワ州", ["パティ支部", "ケンダル支部", "ウォノソボ支部"]], ["東ジャワ州", ["ボジョネゴロ支部", "トゥルンアグン支部"]], ["リアウ諸島州", ["バタム支部"]]],
    mitra: "主要提携LPK",
    mitraIsi: "8つの支部に加え、2つの主要提携LPKと緊密に連携しています。",
    mitraNama: [["LPKワルギ・サクラ", "西ジャワ州\u200bチアンジュール県"], ["LPKイサミ", "西ジャワ州\u200b西バンドン県"]],
  },
  bidang: {
    judul: "対応分野",
    isi: "当校の修了生は、主に以下の分野での就労に向けて育成しています。",
    daftar: [["介護", "Kaigo"], ["飲食料品製造業", "Food manufacturing"], ["農業", "Agriculture"], ["ビルクリーニング", "Building cleaning"], ["外食業", "Food service"], ["建設", "Construction"]],
    lain: "その他の分野についても、お気軽にご相談ください。", tautan: "お問い合わせ",
  },
  legal: {
    judul: "法的要件・*認可*", nomor: "許可番号",
    baris: [["LPK認可", "インドネシアの正式な許可を受けた職業訓練機関（LPK）です。"], ["送出機関（SO）", "送出機関（SO）としての許可は、現在申請手続き中です。"], ["送り出し", "日本への送り出しは、インドネシア政府の許可を受けた正規の海外労働者派遣会社（P3MI）と連携して行っています。"], ["当校の役割", "当校は教育と育成に専念し、送り出す一人ひとりが確かな準備を整えているよう努めています。"]],
  },
  alur: {
    judul: "受け入れまでの*流れ*",
    langkah: [["ご相談", "分野、人数、時期などのご希望を伺います。"], ["選考・面接", "候補者の選考・面接（オンライン対応可）。"], ["教育・育成", "Mendunia心技体プログラムによる教育・育成。"], ["書類・渡航準備", "提携する正規のP3MIと共に手続きを進めます。"], ["就労開始", "貴社での就労開始。"]],
  },
  kontak: {
    judul: "人材の受け入れについて、*お気軽にご相談ください*",
    isi: "会社案内の送付やご質問への回答など、丁寧に対応いたします。",
    alamat: ["本部所在地", "インドネシア・西ジャワ州チアンジュール"],
    form: { perusahaan: "貴社名", nama: "ご担当者名", email: "メールアドレス", telepon: "電話番号", bidang: "ご希望の分野", pesan: "お問い合わせ内容", lainnya: "その他", kirim: "WhatsAppで送信する", catatan: "ボタンを押すと、入力内容が記載されたWhatsAppが開きます。" },
  },
  kaki: "LPKメンドゥニア ― 日本就労のための人材育成",
};

// Huruf unik di versi Jepang, untuk memuat fontnya sebelum bahasa diganti.
export const hurufJa = [...new Set(JSON.stringify(ja))].join("");
