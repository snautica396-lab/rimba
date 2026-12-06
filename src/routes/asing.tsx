import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BINS, WASTE, type BinId } from "@/lib/content";
import { useRimba } from "@/lib/store";

export const Route = createFileRoute("/asing")({
  component: AsingPage,
  head: () => ({ meta: [{ title: "Asing sisa — Rimba" }] }),
});

function shuffle<T>(list: T[]): T[] {
  const next = [...list];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = next[i];
    next[i] = next[j]!;
    next[j] = tmp!;
  }
  return next;
}

function rank(score: number) {
  if (score === 12) return "Penjaga stesen";
  if (score >= 9) return "Perantis lapangan";
  if (score >= 6) return "Pemerhati";
  return "Baru sampai";
}

function AsingPage() {
  const best = useRimba((s) => s.best);
  const setBest = useRimba((s) => s.setBest);
  const [phase, setPhase] = useState<"ready" | "play" | "done">("ready");
  const [deck, setDeck] = useState(() => WASTE);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [pick, setPick] = useState<BinId | null>(null);

  const item = deck[index];

  function start() {
    setDeck(shuffle(WASTE));
    setIndex(0);
    setScore(0);
    setStreak(0);
    setPick(null);
    setPhase("play");
  }

  function choose(bin: BinId) {
    if (!item || pick) return;
    const ok = bin === item.bin;
    const nextScore = ok ? score + 1 : score;
    setPick(bin);
    setScore(nextScore);
    setStreak(ok ? streak + 1 : 0);
    if (index === deck.length - 1) setBest(nextScore);
  }

  function next() {
    if (index >= deck.length - 1) {
      setPhase("done");
      return;
    }
    setIndex(index + 1);
    setPick(null);
  }

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-6">
      <header>
        <p className="text-xs tracking-widest text-clay uppercase">02 · Asing</p>
        <h1 className="mt-2 font-display text-4xl text-ink italic md:text-5xl">
          Tong yang betul, dengan sebab.
        </h1>
        <p className="mt-3 text-mist">
          Bukan semua plastik dikitar semula di Malaysia. Bersih lawan kotor
          mengubah jawapan. Rekod anda: {best > 0 ? `${best}/12` : "belum ada"}.
        </p>
      </header>

      {phase === "ready" && (
        <div className="rounded-2xl border border-line bg-card p-5">
          <ul className="grid grid-cols-2 gap-3 text-sm">
            {BINS.map((bin) => (
              <li key={bin.id} className="rounded-xl border border-line px-3 py-3">
                <p className="text-ink">{bin.label}</p>
                <p className="text-mist">{bin.hint}</p>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={start}
            className="mt-5 min-h-12 w-full rounded-full bg-leaf px-4 text-paper"
          >
            Mula 12 item
          </button>
        </div>
      )}

      {phase === "play" && item && (
        <>
          <article className="rounded-2xl border border-line bg-card p-6">
            <p className="text-xs tracking-widest text-clay uppercase">
              Item {index + 1} / {deck.length}
              {streak >= 2 ? ` · berturut ${streak}` : ""}
            </p>
            <h2 className="mt-2 font-display text-4xl text-ink italic">{item.name}</h2>
            <p className="mt-1 text-mist">{item.detail}</p>
          </article>

          <div className="grid grid-cols-2 gap-3">
            {BINS.map((bin) => {
              const chosen = pick === bin.id;
              const right = pick !== null && bin.id === item.bin;
              const tone = right
                ? "border-leaf text-leaf"
                : chosen
                  ? "border-clay text-clay"
                  : "border-line text-ink";
              return (
                <button
                  key={bin.id}
                  type="button"
                  disabled={pick !== null}
                  onClick={() => choose(bin.id)}
                  className={`min-h-16 rounded-2xl border bg-card px-3 py-3 text-left ${tone}`}
                >
                  <span className="block text-base">{bin.label}</span>
                  <span className="block text-xs text-mist">{bin.hint}</span>
                </button>
              );
            })}
          </div>

          {pick && (
            <div className="rounded-2xl border border-line bg-card p-4">
              <p className="text-sm text-ink">
                {pick === item.bin ? "Betul." : `Salah. Tong yang tepat: ${BINS.find((b) => b.id === item.bin)?.label}.`}
              </p>
              <p className="mt-2 text-sm text-mist">{item.why}</p>
              <button
                type="button"
                onClick={next}
                className="mt-4 min-h-11 rounded-full bg-ink px-4 text-sm text-paper"
              >
                {index === deck.length - 1 ? "Lihat keputusan" : "Seterusnya"}
              </button>
            </div>
          )}
        </>
      )}

      {phase === "done" && (
        <div className="rounded-2xl border border-line bg-card p-6">
          <p className="text-xs tracking-widest text-clay uppercase">{rank(score)}</p>
          <p className="mt-2 font-display text-5xl text-ink tabular-nums italic">
            {score}/12
          </p>
          <p className="mt-2 text-mist">
            {score === 12
              ? "Semua tong tepat. Itu jarang pada percubaan pertama."
              : "Ulang dan baca ayat yang muncul selepas jawapan salah. Itu bahagian pembelajaran."}
          </p>
          <button
            type="button"
            onClick={start}
            className="mt-5 min-h-12 rounded-full bg-leaf px-5 text-paper"
          >
            Cuba lagi
          </button>
        </div>
      )}
    </div>
  );
}
