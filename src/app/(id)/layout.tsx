import type { Metadata } from "next";
import DataLembaga from "@/components/DataLembaga";
import { SITUS } from "@/data/seo";
import { fonts } from "../fonts";
import "../globals.css";

export const metadata: Metadata = { metadataBase: new URL(SITUS) };

export default function LayoutId({ children }: { children: React.ReactNode }) {
  return <html lang="id" className={fonts}><body className="bg-white font-sans text-tinta">{children}<DataLembaga /></body></html>;
}
