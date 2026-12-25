type Props<T extends string> = { label: string; opsi: readonly T[]; aktif: T; pilih: (t: T) => void };

export default function Pilihan<T extends string>({ label, opsi, aktif, pilih }: Props<T>) {
  return (
    <div role="group" aria-label={label} className="flex w-fit gap-1 rounded-full bg-kabut p-1">
      {opsi.map((o) => (
        <button key={o} type="button" aria-pressed={o === aktif} onClick={() => pilih(o)} className="rounded-full px-5 py-2.5 text-sm font-medium transition-colors hover:text-biru aria-pressed:bg-biru aria-pressed:text-white">
          {o}
        </button>
      ))}
    </div>
  );
}
