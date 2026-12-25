import Halaman from "@/components/perusahaan/Halaman";
import { ja } from "@/data/perusahaan";
import { seo } from "@/data/seo";

export const metadata = seo({
  alamat: "/ja", duaBahasa: true, ja: true,
  judul: "LPKメンドゥニア | 日本就労のための人材育成",
  isi: "8拠点で統一された教育基準のもと、日本語ゼロからJFT-Basic（A2レベル）合格、そして日本での就労準備まで一貫して育成します。",
  gambar: "/images/bagikan-ja.jpg", alt: "LPKメンドゥニア 日本就労のための人材育成",
});

export default function Page() {
  return <Halaman t={ja} />;
}
