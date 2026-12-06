import { Link, useRouterState } from "@tanstack/react-router";
import { Compass, Footprints, Recycle, ScrollText, Trees } from "lucide-react";
import type { ReactNode } from "react";

const NAV = [
  { to: "/", label: "Nadi", icon: Compass },
  { to: "/jejak", label: "Jejak", icon: Footprints },
  { to: "/asing", label: "Asing", icon: Recycle },
  { to: "/habitat", label: "Habitat", icon: Trees },
  { to: "/ikrar", label: "Ikrar", icon: ScrollText },
] as const;

function isOn(pathname: string, to: string) {
  if (to === "/") return pathname === "/";
  return pathname === to || pathname.startsWith(`${to}/`);
}

export function Shell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
          <Link to="/" className="flex items-baseline gap-2">
            <span className="font-display text-3xl leading-none text-ink italic">Rimba</span>
            <span className="hidden text-xs tracking-widest text-mist uppercase sm:inline">
              Makmal lestari
            </span>
          </Link>
          <nav className="hidden items-center gap-1 md:flex">
            {NAV.map((item) => {
              const on = isOn(pathname, item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`rounded-full px-3 py-2 text-sm ${on ? "bg-leaf text-paper" : "text-mist"}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl px-4 pt-6 pb-28 md:pb-16">{children}</main>
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-card pb-[env(safe-area-inset-bottom)] md:hidden">
        <div className="mx-auto flex max-w-5xl">
          {NAV.map((item) => {
            const on = isOn(pathname, item.to);
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex min-h-14 flex-1 flex-col items-center justify-center gap-1 text-xs ${on ? "text-leaf" : "text-mist"}`}
              >
                <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
