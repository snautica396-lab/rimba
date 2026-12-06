import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { FACTS, HABITATS, CHALLENGES } from "@/lib/content";
import { band, compute } from "@/lib/footprint";
import { useRimba } from "@/lib/store";

export const Route = createFileRoute("/")({
  component: Home,
});

const PATHS = [
  {
    n: "01",
    to: "/jejak",
    title: "Jejak karbon",
    text: "Motosikal, lauk, dan bil elektrik — dikira, bukan diandaikan.",
  },
  {
    n: "02",
    to: "/asing",
    title: "Asing sisa",
    text: "Dua belas barang. Empat tong. Setiap salah ada sebabnya.",
  },
  {
    n: "03",
    to: "/habitat",
    title: "Empat habitat",
    text: "Hujan, bakau, karang, gambut. Spesies, ancaman, satu tindakan.",
  },
] as const;

function Home() {
  const input = useRimba((s) => s.input);
  const tuned = useRimba((s) => s.tuned);
  const best = useRimba((s) => s.best);
  const checks = useRimba((s) => s.checks);
  const result = compute(input);
  const level = band(result.tonnes);
  const done = CHALLENGES.filter((c) => checks[c.id]).length;

  return (
    <div className="flex flex-col gap-10">
      <section className="max-w-2xl">
        <p className="text-xs tracking-widest text-clay uppercase">Stesen lapangan</p>
        <h1 className="mt-2 font-display text-4xl leading-tight text-ink italic md:text-6xl">
          Kelestarian yang boleh dikira.
        </h1>
        <p className="mt-4 max-w-xl text-lg text-mist">
          Rimba untuk pelajar di Malaysia. Kira jejak tiga bahagian hidup, latih
          asing sampah mengikut amalan sebenar, dan baca empat habitat yang
          menanggung negara ini.
        </p>
      </section>

      <figure className="overflow-hidden rounded-2xl border border-line bg-card">
        <img
          src={HABITATS[0].image}
          alt={HABITATS[0].alt}
          className="aspect-video w-full object-cover"
        />
        <figcaption className="flex flex-wrap items-baseline justify-between gap-2 px-4 py-3 text-xs text-mist">
          <span className="tracking-widest uppercase">
            {HABITATS[0].plate} · {HABITATS[0].place}
          </span>
          <a href={HABITATS[0].href} className="underline" target="_blank" rel="noreferrer">
            {HABITATS[0].credit} · {HABITATS[0].license}
          </a>
        </figcaption>
      </figure>

      <section className="grid gap-3 md:grid-cols-3">
        {PATHS.map((path) => (
          <Link
            key={path.to}
            to={path.to}
            className="flex flex-col rounded-2xl border border-line bg-card p-5 transition-colors hover:border-leaf"
          >
            <span className="text-xs tracking-widest text-clay">{path.n}</span>
            <span className="mt-3 font-display text-2xl text-ink italic">{path.title}</span>
            <span className="mt-2 flex-1 text-sm text-mist">{path.text}</span>
            <span className="mt-4 inline-flex items-center gap-1 text-sm text-leaf">
              Buka <ArrowRight className="size-4" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </section>

      <section className="grid gap-6 rounded-2xl border border-line bg-card p-5 md:grid-cols-[1.2fr_1fr] md:p-6">
        <div>
          <p className="text-xs tracking-widest text-mist uppercase">Buku log</p>
          <p className="mt-2 font-display text-4xl text-ink tabular-nums italic">
            {result.tonnes.toFixed(2)}{" "}
            <span className="text-xl not-italic text-mist">tan / tahun</span>
          </p>
          <p className="mt-2 text-sm text-ink">
            {level.label}. {tuned ? level.note : "Angka ini masih contoh pelajar — laraskan di Jejak."}
          </p>
        </div>
        <dl className="grid grid-cols-3 gap-3 text-sm">
          <div>
            <dt className="text-mist">Asing</dt>
            <dd className="mt-1 font-display text-2xl text-ink tabular-nums">
              {best > 0 ? `${best}/12` : "—"}
            </dd>
          </div>
          <div>
            <dt className="text-mist">Cabaran</dt>
            <dd className="mt-1 font-display text-2xl text-ink tabular-nums">
              {done}/7
            </dd>
          </div>
          <div>
            <dt className="text-mist">Julat</dt>
            <dd className="mt-1 text-ink">{level.label}</dd>
          </div>
        </dl>
      </section>

      <section>
        <h2 className="font-display text-3xl text-ink italic">Yang patut diingat</h2>
        <dl className="mt-4 divide-y divide-line border-y border-line">
          {FACTS.map((fact) => (
            <div key={fact.k} className="grid gap-1 py-4 md:grid-cols-[12rem_1fr] md:gap-6">
              <dt className="text-sm text-clay">{fact.k}</dt>
              <dd className="text-ink">{fact.v}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
