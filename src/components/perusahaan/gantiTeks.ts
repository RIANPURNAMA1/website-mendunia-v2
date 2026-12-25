// Mengganti teks di layar satu per satu dari atas ke bawah, tanpa pernah kosong.
// Caranya: React menukar seluruh teks sekaligus, teks lama langsung dipasang lagi sebelum layar digambar,
// lalu tiap teks disapu dari kiri ke kanan menjadi teks baru sesuai gilirannya.

// Kecepatan (milidetik): lama satu teks berganti, jarak antar teks, dan batas total jarak itu.
const LAMA_SAPUAN = 900;
const JEDA = 130;
const JEDA_TOTAL = 2400;

// Mulai pelan, lalu melambat lagi di akhir.
const lembut = (p: number) => (1 - Math.cos(Math.PI * p)) / 2;

type Giliran = { atas: number; kiri: number; langkah: (p: number) => void };

const terlihat = (el: Element) => {
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.bottom > 0 && r.top < innerHeight && el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
};

function semuaTeks() {
  const hasil: Text[] = [];
  const jalan = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (jalan.nextNode()) {
    const n = jalan.currentNode as Text;
    if (n.data.trim() && !n.parentElement?.closest("[data-tetap], option, dialog, script, style")) hasil.push(n);
  }
  return hasil;
}

export async function gantiTeks(tukar: () => void) {
  const lama = new Map<Text, { teks: string; atas: number; kiri: number }>();
  const letak = new Map<Node, { induk: Node; berikut: Node | null }>();
  const kelas = new Map<HTMLElement, string>();
  for (const n of semuaTeks()) {
    const el = n.parentElement!;
    if (!terlihat(el)) continue;
    const r = el.getBoundingClientRect();
    lama.set(n, { teks: n.data, atas: r.top, kiri: r.left });
    for (let x: Node = n; x.parentNode && x !== document.body && !letak.has(x); x = x.parentNode) {
      letak.set(x, { induk: x.parentNode, berikut: x.nextSibling });
      if (x instanceof HTMLElement) kelas.set(x, x.className);
    }
  }
  // Patokan supaya bagian yang sedang dibaca tidak bergeser.
  const patokan = scrollY > 0 ? [...lama].filter(([n, l]) => l.atas >= 0 && n.parentElement?.closest("main, footer")).map(([n, l]) => ({ el: n.parentElement!, atas: l.atas })) : [];

  tukar();

  const antrean: Giliran[] = [];
  for (const [n, { teks, atas, kiri }] of lama) {
    if (n.isConnected) {
      const baru = n.data;
      if (baru === teks) continue;
      n.data = teks;
      antrean.push({ atas, kiri, langkah: (p) => { n.data = p >= 1 ? baru : baru.slice(0, Math.round(p * baru.length)) + teks.slice(Math.round(p * teks.length)); } });
      continue;
    }
    // Potongan teks yang tidak ada di bahasa baru: dipasang lagi sementara, dilepas pada gilirannya.
    let akar: Node = n;
    while (letak.has(akar) && !letak.get(akar)!.induk.isConnected) akar = letak.get(akar)!.induk;
    const tempat = letak.get(akar);
    if (!tempat) continue;
    if (!akar.isConnected) tempat.induk.insertBefore(akar, tempat.berikut?.parentNode === tempat.induk ? tempat.berikut : null);
    antrean.push({ atas, kiri, langkah: (p) => { if (p >= 1) akar.parentNode?.removeChild(akar); else n.data = teks.slice(Math.round(p * teks.length)); } });
  }
  // Potongan teks yang baru ada di bahasa baru, di dalam elemen yang sedang terlihat.
  for (const n of semuaTeks()) {
    const el = n.parentElement!;
    if (lama.has(n) || !(kelas.has(el) || (el.parentElement && kelas.has(el.parentElement))) || !terlihat(el)) continue;
    const baru = n.data;
    const r = el.getBoundingClientRect();
    n.data = "";
    antrean.push({ atas: r.top, kiri: r.left, langkah: (p) => { n.data = baru.slice(0, Math.round(p * baru.length)); } });
  }
  // Ukuran huruf berbeda tiap bahasa (judul), jadi kelasnya ikut menunggu giliran.
  for (const [el, asal] of kelas) {
    const baru = el.className;
    if (!el.isConnected || baru === asal || el.closest("header")) continue;
    const r = el.getBoundingClientRect();
    el.className = asal;
    let sudah = false;
    antrean.push({ atas: r.top, kiri: r.left, langkah: (p) => { if (!sudah && p > 0) { sudah = true; el.className = baru; } } });
  }

  const p = patokan.find(({ el }) => el.isConnected);
  if (p) scrollBy({ top: p.el.getBoundingClientRect().top - p.atas, behavior: "instant" });

  antrean.sort((a, b) => a.atas - b.atas || a.kiri - b.kiri);
  const jeda = Math.min(JEDA, JEDA_TOTAL / Math.max(1, antrean.length));
  try {
    const bingkai = () => Promise.race([new Promise((r) => requestAnimationFrame(r)), new Promise((r) => setTimeout(r, 200))]);
    await bingkai();
    await bingkai();
    const mulai = performance.now();
    let selesai = 0;
    while (selesai < antrean.length) {
      const waktu = performance.now() - mulai;
      for (let i = selesai; i < antrean.length && waktu >= i * jeda; i++) antrean[i].langkah(waktu >= i * jeda + LAMA_SAPUAN ? 1 : lembut((waktu - i * jeda) / LAMA_SAPUAN));
      while (selesai < antrean.length && waktu >= selesai * jeda + LAMA_SAPUAN) selesai++;
      await bingkai();
    }
  } finally {
    antrean.forEach((g) => g.langkah(1));
  }
}
