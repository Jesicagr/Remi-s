"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Icon } from "./Icon";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import type { Rol } from "@/lib/types";

const NAV: { href: string; label: string; icon: string; roles: Rol[] }[] = [
  { href: "/cargar", label: "Cargar", icon: "edit_note", roles: ["chofer", "duenio"] },
  { href: "/turno", label: "Mi turno", icon: "schedule", roles: ["chofer"] },
  { href: "/recaudacion", label: "Métricas", icon: "insights", roles: ["duenio"] },
  { href: "/gastos", label: "Gastos", icon: "local_gas_station", roles: ["duenio"] },
  { href: "/choferes", label: "Choferes", icon: "badge", roles: ["duenio"] },
  { href: "/equipo", label: "Equipo", icon: "groups", roles: ["duenio"] },
];

export function AppShell({
  children,
  demo,
  rol,
  nombre,
}: {
  children: React.ReactNode;
  demo: boolean;
  rol: Rol;
  nombre: string | null;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const nav = NAV.filter((item) => item.roles.includes(rol));

  async function logout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-outline-variant/60 bg-surface/85 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-space-sm px-gutter-mobile py-space-sm">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary shadow-sm">
              <Icon name="local_taxi" className="text-[20px]" />
            </div>
            <div className="min-w-0 leading-tight">
              <div className="flex items-center gap-2">
                <h1 className="truncate text-headline-sm font-bold tracking-tight text-on-surface">
                  Remi&apos;s
                </h1>
                {demo && (
                  <span className="hidden sm:inline-flex items-center rounded-md border border-tertiary/30 bg-tertiary/10 px-2 py-0.5 text-label-sm font-bold text-tertiary">
                    Demo
                  </span>
                )}
              </div>
              <p className="truncate text-label-sm font-medium text-on-surface-variant">
                Control de turnos &amp; flota
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="inline-flex max-w-[9rem] items-center gap-1.5 rounded-full border border-outline-variant/70 bg-surface-container px-2.5 py-1 text-label-sm font-semibold text-on-surface">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              <span className="truncate">
                {nombre ?? (rol === "duenio" ? "Dueño" : "Chofer")}
              </span>
            </span>
            {isSupabaseConfigured() && (
              <button
                onClick={logout}
                title="Cerrar sesión"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-outline-variant/70 bg-surface-container text-on-surface-variant transition-colors hover:text-on-surface active:scale-95"
              >
                <Icon name="logout" className="text-[17px]" />
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-gutter-mobile py-space-md pb-32">
        {children}
      </main>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 p-3 pb-5">
        <nav className="pointer-events-auto mx-auto flex w-full max-w-2xl items-center justify-between gap-1 overflow-x-auto rounded-2xl border border-outline-variant/70 bg-surface-container-lowest/90 px-2 py-1.5 shadow-2xl backdrop-blur-2xl">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1.5 transition-all duration-150 active:scale-95 ${
                  active
                    ? "border border-primary/30 bg-primary/15 text-primary"
                    : "border border-transparent text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
                }`}
              >
                <Icon name={item.icon} fill={active} className="text-[20px]" />
                <span
                  className={`w-full truncate text-center text-[10px] leading-none ${
                    active ? "font-bold" : "font-medium"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}
