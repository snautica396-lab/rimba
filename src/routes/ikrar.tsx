import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CHALLENGES, SERAHAN } from "@/lib/content";
import { useRimba } from "@/lib/store";

export const Route = createFileRoute("/ikrar")({
  component: IkrarPage,
  head: () => ({ meta: [{ title: "Ikrar — Rimba" }] }),
});

function IkrarPage() {
  const checks = useRimba((s) => s.checks);
  const toggleCheck = useRimba((s) => s.toggleCheck);
  const pledges = useRimba((s) => s.pledges);
  const addPledge = useRimba((s) => s.addPledge);
  const removePledge = useRimba((s) => s.removePledge);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);
  const done = CHALLENGES.filter((c) => checks[c.id]).length;

  async function copySerahan() {
    try {
      await navigator.clipboard.writeText(SERAHAN);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex flex-col gap-10">
      <header className="max-w-2xl">
        <p className="text-xs tracking-widest text-clay uppercase">04 · Ikrar</p>
        <h1 className="mt-2 font-display text-4xl text-ink italic md:text-5xl">
          Seminggu yang boleh ditanda.
        </h1>
        <p className="mt-3 text-mist">
          Cabaran dan ikrar disimpan pada peranti ini sahaja. {done} daripada 7
          selesai.
        </p>
      </header>

      <ul className="flex flex-col gap-2">
        {CHALLENGES.map((item) => {
          const on = Boolean(checks[item.id]);
          return (
            <li key={item.id}>
              <label
                className={`flex min-h-14 cursor-pointer items-start gap-3 rounded-2xl border px-4 py-3 ${on ? "border-leaf bg-card" : "border-line bg-card"}`}
              >
                <input
                  type="checkbox"
                  className="mt-1 size-5"
                  checked={on}
                  onChange={() => toggleCheck(item.id)}
                />
                <span>
                  <span className="block text-ink">{item.title}</span>
                  <span className="block text-sm text-mist">{item.detail}</span>
                </span>
              </label>
            </li>
          );
        })}
      </ul>

      <section className="rounded-2xl border border-line bg-card p-5">
        <h2 className="font-display text-3xl text-ink italic">Ikrar ringkas</h2>
        <form
          className="mt-4 flex flex-col gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            const n = name.trim().slice(0, 40);
            const t = text.trim().slice(0, 180);
            if (!n || !t) return;
            addPledge(n, t);
            setText("");
          }}
        >
          <label className="text-sm text-ink">
            Nama
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={40}
              className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-3 text-ink"
            />
          </label>
          <label className="text-sm text-ink">
            Satu ayat
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={180}
              placeholder="Minggu ini saya bawa bekas minum sendiri."
              className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-3 text-ink"
            />
          </label>
          <button
            type="submit"
            className="min-h-12 rounded-full bg-leaf px-4 text-paper disabled:opacity-50"
            disabled={!name.trim() || !text.trim()}
          >
            Simpan ikrar
          </button>
        </form>
        <ul className="mt-4 flex flex-col gap-3">
          {pledges.length === 0 && (
            <li className="text-sm text-mist">Belum ada ikrar pada peranti ini.</li>
          )}
          {pledges.map((pledge) => (
            <li key={pledge.id} className="border-t border-line pt-3">
              <p className="text-ink">{pledge.text}</p>
              <p className="mt-1 flex items-center justify-between text-sm text-mist">
                <span>{pledge.name}</span>
                <button
                  type="button"
                  className="text-clay"
                  onClick={() => removePledge(pledge.id)}
                >
                  Buang
                </button>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-line bg-card p-5">
        <h2 className="font-display text-3xl text-ink italic">Untuk ketua kumpulan</h2>
        <ol className="mt-3 flex list-decimal flex-col gap-2 pl-5 text-sm text-ink">
          <li>Terbitkan aplikasi ini dan salin pautannya.</li>
          <li>
            Dalam Google Sites, buat laman, sematkan pautan atau letak butang ke
            aplikasi, kemudian tekan Publish.
          </li>
          <li>
            E-mel taha@ukm.edu.my sebelum Khamis, 24 Disember 2026, 5 petang.
            Isi nama, nombor matriks dan fakulti.
          </li>
        </ol>
        <textarea
          readOnly
          value={SERAHAN}
          className="mt-4 h-72 w-full resize-y rounded-xl border border-line bg-paper p-3 text-sm text-ink"
        />
        <button
          type="button"
          onClick={copySerahan}
          className="mt-3 min-h-11 rounded-full border border-line px-4 text-sm text-ink"
        >
          {copied ? "Disalin" : "Salin teks e-mel"}
        </button>
      </section>
    </div>
  );
}
