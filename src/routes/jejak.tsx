import { createFileRoute } from "@tanstack/react-router";
import { advice, band, compute, GRID_KG, type FootprintInput } from "@/lib/footprint";
import { useRimba } from "@/lib/store";

export const Route = createFileRoute("/jejak")({
  component: JejakPage,
  head: () => ({ meta: [{ title: "Jejak karbon — Rimba" }] }),
});

const FIELDS: {
  key: keyof FootprintInput;
  label: string;
  group: string;
  min: number;
  max: number;
  step: number;
  unit: string;
}[] = [
  { key: "motor", label: "Motosikal", group: "Bergerak, seminggu", min: 0, max: 150, step: 5, unit: "km" },
  { key: "kereta", label: "Kereta atau Grab", group: "Bergerak, seminggu", min: 0, max: 150, step: 5, unit: "km" },
  { key: "bas", label: "Bas", group: "Bergerak, seminggu", min: 0, max: 150, step: 5, unit: "km" },
  { key: "rel", label: "LRT, MRT atau KTM", group: "Bergerak, seminggu", min: 0, max: 150, step: 5, unit: "km" },
  { key: "lembu", label: "Daging lembu", group: "Makan, seminggu", min: 0, max: 14, step: 1, unit: "hidangan" },
  { key: "ayam", label: "Ayam", group: "Makan, seminggu", min: 0, max: 14, step: 1, unit: "hidangan" },
  { key: "ikan", label: "Ikan", group: "Makan, seminggu", min: 0, max: 14, step: 1, unit: "hidangan" },
  { key: "sayur", label: "Lauk tumbuhan", group: "Makan, seminggu", min: 0, max: 14, step: 1, unit: "hidangan" },
  { key: "kwh", label: "Elektrik rumah atau bilik", group: "Rumah, sebulan", min: 40, max: 600, step: 10, unit: "kWh" },
];

function JejakPage() {
  const input = useRimba((s) => s.input);
  const setField = useRimba((s) => s.setField);
  const resetInput = useRimba((s) => s.resetInput);
  const result = compute(input);
  const level = band(result.tonnes);
  const tips = advice(input, result.parts);
  const maxKg = Math.max(...result.parts.map((p) => p.kgYear), 1);

  const groups = [...new Set(FIELDS.map((f) => f.group))];

  return (
    <div className="flex flex-col gap-8">
      <header className="max-w-2xl">
        <p className="text-xs tracking-widest text-clay uppercase">01 · Jejak</p>
        <h1 className="mt-2 font-display text-4xl text-ink italic md:text-5xl">
          Tiga bahagian yang anda kawal.
        </h1>
        <p className="mt-3 text-mist">
          Perjalanan, makanan, dan elektrik. Bukan inventori negara — purata
          Malaysia sekitar 7–8 tan seorang setahun merangkumi barang dan industri
          juga. Sasaran iklim peribadi yang sering disebut ialah sekitar 2.5 tan.
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-[1fr_1.2fr]">
        <div className="rounded-2xl border border-line bg-card p-5">
          <p className="text-xs tracking-widest text-mist uppercase">{level.label}</p>
          <p className="mt-2 font-display text-5xl text-ink tabular-nums italic">
            {result.tonnes.toFixed(2)}
          </p>
          <p className="text-sm text-mist">tan CO₂e setahun, tiga bahagian ini</p>
          <p className="mt-3 text-sm text-ink">{level.note}</p>
          <p className="mt-4 text-sm text-mist tabular-nums">
            {Math.round(result.weekKg)} kg seminggu
          </p>
          <ul className="mt-5 flex flex-col gap-3">
            {result.parts.map((part) => (
              <li key={part.key}>
                <div className="flex items-baseline justify-between text-sm">
                  <span>{part.label}</span>
                  <span className="tabular-nums text-mist">
                    {(part.kgYear / 1000).toFixed(2)} tan
                  </span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-line">
                  <div
                    className={`h-2 rounded-full ${part.key === "makan" ? "bg-clay" : part.key === "rumah" ? "bg-ink" : "bg-leaf"}`}
                    style={{ width: `${Math.max(4, (part.kgYear / maxKg) * 100)}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={resetInput}
            className="mt-5 text-sm text-leaf underline"
          >
            Kembali ke contoh pelajar
          </button>
        </div>

        <div className="flex flex-col gap-6">
          {groups.map((group) => (
            <fieldset key={group} className="rounded-2xl border border-line bg-card p-5">
              <legend className="px-1 text-xs tracking-widest text-mist uppercase">
                {group}
              </legend>
              <div className="mt-2 flex flex-col gap-4">
                {FIELDS.filter((f) => f.group === group).map((field) => (
                  <label key={field.key} className="block">
                    <span className="flex items-baseline justify-between gap-3 text-sm">
                      <span>{field.label}</span>
                      <span className="tabular-nums text-ink">
                        {input[field.key]} {field.unit}
                      </span>
                    </span>
                    <input
                      className="mt-2 w-full"
                      type="range"
                      min={field.min}
                      max={field.max}
                      step={field.step}
                      value={input[field.key]}
                      onChange={(e) => setField(field.key, Number(e.target.value))}
                    />
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-display text-3xl text-ink italic">Apa yang patut diubah dulu</h2>
        <ol className="mt-4 flex flex-col gap-3">
          {tips.map((tip) => (
            <li key={tip} className="rounded-2xl border border-line bg-card px-4 py-3 text-ink">
              {tip}
            </li>
          ))}
        </ol>
      </section>

      <details className="rounded-2xl border border-line bg-card px-4 py-3">
        <summary className="text-sm text-ink">Bagaimana angka ini dikira</summary>
        <div className="mt-3 flex flex-col gap-2 text-sm text-mist">
          <p>
            Faktor anggaran pendidikan, bukan audit makmal. Motosikal 0.085 kg/km,
            kereta 0.17, bas 0.07, rel 0.035. Hidangan: lembu 5.5 kg, ayam 1.4,
            ikan 1.1, tumbuhan 0.5. Elektrik didarab {GRID_KG} kg/kWh — dalam julat
            grid Semenanjung — kemudian 12 bulan.
          </p>
          <p>
            Susunan magnitud makanan mengikut kajian kitaran hayat yang biasa
            dipetik (daging ruminan jauh di atas ayam dan tumbuhan). Hidangan
            dianggarkan satu pinggan, bukan sekilo daging.
          </p>
        </div>
      </details>
    </div>
  );
}
