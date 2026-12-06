import { create } from "zustand";
import { persist } from "zustand/middleware";
import { DEFAULT_INPUT, type FootprintInput } from "@/lib/footprint";

export type Pledge = { id: string; name: string; text: string; at: number };

type RimbaState = {
  input: FootprintInput;
  tuned: boolean;
  best: number;
  checks: Record<string, boolean>;
  pledges: Pledge[];
  setField: (key: keyof FootprintInput, value: number) => void;
  resetInput: () => void;
  setBest: (score: number) => void;
  toggleCheck: (id: string) => void;
  addPledge: (name: string, text: string) => void;
  removePledge: (id: string) => void;
};

export const useRimba = create<RimbaState>()(
  persist(
    (set) => ({
      input: DEFAULT_INPUT,
      tuned: false,
      best: 0,
      checks: {},
      pledges: [],
      setField: (key, value) =>
        set((s) => ({ tuned: true, input: { ...s.input, [key]: value } })),
      resetInput: () => set({ input: DEFAULT_INPUT, tuned: false }),
      setBest: (score) => set((s) => ({ best: Math.max(s.best, score) })),
      toggleCheck: (id) =>
        set((s) => ({ checks: { ...s.checks, [id]: !s.checks[id] } })),
      addPledge: (name, text) =>
        set((s) => ({
          pledges: [
            {
              id: `${Date.now()}-${s.pledges.length}`,
              name,
              text,
              at: Date.now(),
            },
            ...s.pledges,
          ].slice(0, 8),
        })),
      removePledge: (id) =>
        set((s) => ({ pledges: s.pledges.filter((p) => p.id !== id) })),
    }),
    { name: "rimba-v1" },
  ),
);
