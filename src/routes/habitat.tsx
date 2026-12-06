import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { HABITATS } from "@/lib/content";

export const Route = createFileRoute("/habitat")({
  component: HabitatPage,
  head: () => ({ meta: [{ title: "Habitat — Rimba" }] }),
});

function HabitatPage() {
  const [open, setOpen] = useState(HABITATS[0]?.id ?? "hujan");
  const current = HABITATS.find((h) => h.id === open) ?? HABITATS[0];

  return (
    <div className="flex flex-col gap-8">
      <header className="max-w-2xl">
        <p className="text-xs tracking-widest text-clay uppercase">03 · Habitat</p>
        <h1 className="mt-2 font-display text-4xl text-ink italic md:text-5xl">
          Empat sistem, bukan empat poster.
        </h1>
        <p className="mt-3 text-mist">
          Foto berlesen, kredit di bawah setiap plat. Spesies Semenanjung dan
          Borneo tidak dicampur tanpa label.
        </p>
      </header>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {HABITATS.map((habitat) => {
          const on = habitat.id === current?.id;
          return (
            <button
              key={habitat.id}
              type="button"
              onClick={() => setOpen(habitat.id)}
              className={`min-h-11 shrink-0 rounded-full border px-4 text-sm ${on ? "border-leaf bg-leaf text-paper" : "border-line bg-card text-ink"}`}
            >
              {habitat.name}
            </button>
          );
        })}
      </div>

      {current && (
        <article className="flex flex-col gap-5">
          <figure className="overflow-hidden rounded-2xl border border-line bg-card">
            <img
              src={current.image}
              alt={current.alt}
              className="aspect-video w-full object-cover"
            />
            <figcaption className="flex flex-wrap items-baseline justify-between gap-2 px-4 py-3 text-xs text-mist">
              <span className="tracking-widest uppercase">
                {current.plate} · {current.place}
              </span>
              <span>
                <a className="underline" href={current.href} target="_blank" rel="noreferrer">
                  {current.credit}
                </a>
                {" · "}
                <a className="underline" href={current.licenseHref} target="_blank" rel="noreferrer">
                  {current.license}
                </a>
              </span>
            </figcaption>
          </figure>

          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-display text-3xl text-ink italic">{current.name}</h2>
            <p className="text-sm text-clay">Tekanan {current.pressure.toLowerCase()}</p>
          </div>
          <p className="max-w-2xl text-lg text-ink">{current.lede}</p>
          <p className="max-w-2xl text-mist">{current.matters}</p>

          <ul className="grid gap-3 md:grid-cols-3">
            {current.species.map((species) => (
              <li key={species.latin} className="rounded-2xl border border-line bg-card p-4">
                <p className="text-ink">{species.name}</p>
                <p className="text-sm text-mist italic">{species.latin}</p>
                <p className="mt-2 text-sm text-ink">{species.status}</p>
              </li>
            ))}
          </ul>

          <div className="grid gap-3 md:grid-cols-2">
            <section className="rounded-2xl border border-line bg-card p-4">
              <h3 className="text-xs tracking-widest text-clay uppercase">Ancaman</h3>
              <p className="mt-2 text-ink">{current.threat}</p>
            </section>
            <section className="rounded-2xl border border-line bg-card p-4">
              <h3 className="text-xs tracking-widest text-leaf uppercase">Tindakan pelajar</h3>
              <p className="mt-2 text-ink">{current.action}</p>
            </section>
          </div>
        </article>
      )}
    </div>
  );
}
