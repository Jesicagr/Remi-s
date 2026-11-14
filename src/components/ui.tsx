import { Icon } from "./Icon";
import { money, num } from "@/lib/format";

export function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`min-w-0 rounded-2xl border border-outline-variant/60 bg-surface-container-low p-space-md shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}

export function SectionTitle({
  icon,
  children,
  right,
}: {
  icon?: string;
  children: React.ReactNode;
  right?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-2 mb-space-sm">
      <h2 className="flex items-center gap-1.5 text-headline-sm font-bold text-on-surface tracking-tight">
        {icon && <Icon name={icon} className="text-primary text-xl" />}
        {children}
      </h2>
      {right}
    </div>
  );
}

export function Kpi({
  label,
  value,
  sub,
  icon,
  tone = "default",
}: {
  label: string;
  value: string;
  sub?: string;
  icon?: string;
  tone?: "default" | "primary" | "tertiary" | "amber" | "error";
}) {
  const toneText = {
    default: "text-on-surface",
    primary: "text-primary",
    tertiary: "text-tertiary",
    amber: "text-warning",
    error: "text-error",
  }[tone];
  const toneIcon = {
    default: "text-on-surface-variant",
    primary: "text-primary",
    tertiary: "text-tertiary",
    amber: "text-warning",
    error: "text-error",
  }[tone];

  return (
    <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-outline-variant/70 bg-surface-container-low p-space-md shadow-sm transition-colors hover:border-outline-variant">
      <div className="mb-space-sm flex items-center justify-between gap-2">
        <span className="text-label-sm uppercase tracking-wider text-on-surface-variant">
          {label}
        </span>
        {icon && (
          <span className="rounded-lg bg-surface-container p-1">
            <Icon name={icon} className={`text-[18px] ${toneIcon}`} />
          </span>
        )}
      </div>
      <div>
        <div
          className={`font-mono text-metric-display-mobile font-bold tracking-tight tabular-nums lg:text-metric-display ${toneText}`}
        >
          {value}
        </div>
        {sub && (
          <p className="mt-1 text-body-sm text-on-surface-variant">{sub}</p>
        )}
      </div>
    </div>
  );
}

/** Fila de la liquidacion (etiqueta - valor) */
export function LiqRow({
  label,
  value,
  dot,
  highlight = false,
  sub,
}: {
  label: string;
  value: number;
  dot?: string;
  highlight?: boolean;
  sub?: string;
}) {
  return (
    <div
      className={`flex items-center justify-between rounded-xl px-space-xs py-2 ${
        highlight
          ? "border border-primary/30 bg-primary/10"
          : ""
      }`}
    >
      <div className="flex items-center gap-2">
        {dot && (
          <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
        )}
        <span
          className={`text-body-md ${
            highlight ? "font-semibold text-on-surface" : "text-on-surface"
          }`}
        >
          {label}
        </span>
        {sub && (
          <span className="text-label-sm text-on-surface-variant">{sub}</span>
        )}
      </div>
      <span
        className={`text-body-lg font-bold tabular-nums ${
          highlight ? "text-primary" : "text-on-surface"
        }`}
      >
        {money(value)}
      </span>
    </div>
  );
}

export function Bar({
  value,
  max,
  className = "bg-primary",
}: {
  value: number;
  max: number;
  className?: string;
}) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-surface-container-highest">
      <div
        className={`h-full rounded-full ${className}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export function KmBadge({ ocupados, libres }: { ocupados: number; libres: number }) {
  const total = ocupados + libres;
  const po = total > 0 ? (ocupados / total) * 100 : 0;
  const pl = total > 0 ? 100 - po : 0;
  return (
    <div className="space-y-1.5">
      <div className="flex h-3.5 w-full items-center overflow-hidden rounded-full border border-outline-variant/60 bg-surface-container-highest p-[2px]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary to-primary/70"
          style={{ width: `${po}%` }}
          title={`${num(ocupados)} km ocupados`}
        />
        <div
          className="ml-0.5 h-full rounded-full bg-surface-variant"
          style={{ width: `${pl}%` }}
          title={`${num(libres)} km libres`}
        />
      </div>
      <div className="flex justify-between text-label-sm text-on-surface-variant px-0.5">
        <span className="flex items-center gap-1 text-primary">
          <span className="w-2 h-2 rounded-full bg-primary inline-block" />
          {num(ocupados)} km ocupados ({Math.round(po)}%)
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-surface-variant inline-block" />
          {num(libres)} km libres ({Math.round(pl)}%)
        </span>
      </div>
    </div>
  );
}
