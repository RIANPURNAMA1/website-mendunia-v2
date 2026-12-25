import { lembaga } from "@/data/seo";

export default function DataLembaga() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(lembaga).replace(/</g, "\\u003c") }} />;
}
