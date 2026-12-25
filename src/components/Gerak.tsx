"use client";

import { useEffect } from "react";

// data-muncul="kiri | naik | putar | gambar": muncul saat digulir, bergantian dengan saudaranya.
// data-lapis="0.1": parallax. Positif = tertinggal (jauh), negatif = mendahului (dekat).
// data-bingkai: gerak parallax dibatasi agar foto selalu menutup bingkainya.
export default function Gerak() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Hanya elemen di luar layar yang disembunyikan, jadi tidak ada kedipan dan aman tanpa JavaScript.
    const jeda = new Set<ReturnType<typeof setTimeout>>();
    const tampilkan = (el: HTMLElement) => {
      pengamat.unobserve(el);
      el.dataset.tampil = "";
      const id = setTimeout(() => {
        delete el.dataset.siap;
        delete el.dataset.tampil;
        el.style.removeProperty("--jeda");
        jeda.delete(id);
      }, 1800);
      jeda.add(id);
    };
    const pengamat = new IntersectionObserver(
      (isi) => isi.forEach((e) => e.isIntersecting && tampilkan(e.target as HTMLElement)),
      { rootMargin: "0px 0px -8% 0px" },
    );
    const muncul = [...document.querySelectorAll<HTMLElement>("[data-muncul]")].filter((el) => el.getBoundingClientRect().top > innerHeight);
    muncul.forEach((el) => {
      const saudara = [...(el.parentElement?.children ?? [])].filter((s) => s.hasAttribute("data-muncul"));
      el.style.setProperty("--jeda", `${Math.min(saudara.indexOf(el), 6) * 90}ms`);
      el.dataset.siap = "";
      pengamat.observe(el);
    });

    const lapis = [...document.querySelectorAll<HTMLElement>("[data-lapis]")].map((el) => ({
      el, laju: Number(el.dataset.lapis), acuan: 0, batas: Infinity, kini: 0,
    }));
    let bingkai = 0;
    const gambar = () => {
      bingkai = 0;
      let bergerak = false;
      const skala = innerWidth < 768 ? 0.6 : 1;
      for (const l of lapis) {
        const jarak = scrollY - l.acuan;
        if (Math.abs(jarak) > innerHeight * 1.5) continue;
        const tujuan = Math.max(-l.batas, Math.min(l.batas, jarak * l.laju * skala));
        l.kini += (tujuan - l.kini) * 0.14;
        if (Math.abs(tujuan - l.kini) < 0.1) l.kini = tujuan;
        else bergerak = true;
        l.el.style.transform = `translate3d(0, ${l.kini.toFixed(2)}px, 0)`;
      }
      if (bergerak) minta();
    };
    const minta = () => { bingkai ||= requestAnimationFrame(gambar); };
    const ukur = () => {
      for (const l of lapis) {
        const r = l.el.getBoundingClientRect();
        // Elemen di layar pertama diam di tempatnya saat halaman belum digulir.
        l.acuan = Math.max(0, r.top - l.kini + scrollY + r.height / 2 - innerHeight / 2);
        if ("bingkai" in l.el.dataset && l.el.parentElement) l.batas = (r.height - l.el.parentElement.offsetHeight) / 2;
      }
      minta();
    };
    const gulir = () => {
      minta();
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) {
        muncul.forEach((el) => { if (el.getBoundingClientRect().bottom > 0 && "siap" in el.dataset && !("tampil" in el.dataset)) tampilkan(el); });
      }
    };
    const perubahan = new ResizeObserver(ukur);
    perubahan.observe(document.body);
    addEventListener("scroll", gulir, { passive: true });
    addEventListener("resize", ukur);

    return () => {
      pengamat.disconnect();
      perubahan.disconnect();
      removeEventListener("scroll", gulir);
      removeEventListener("resize", ukur);
      cancelAnimationFrame(bingkai);
      jeda.forEach(clearTimeout);
      muncul.forEach((el) => { delete el.dataset.siap; delete el.dataset.tampil; });
      lapis.forEach((l) => { l.el.style.transform = ""; });
    };
  }, []);

  return null;
}
