import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { ITArea } from "@/lib/areas";

export function AreaCard({ area, inDashboard = false }: { area: ITArea; inDashboard?: boolean }) {
  const Icon = area.icon;
  const inner = (
    <>
      <div className="flex items-start justify-between">
        <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-primary/25 to-cyan/15 text-cyan ring-1 ring-cyan/20">
          <Icon className="size-5.5" />
        </span>
        <ArrowUpRight className="size-4 text-muted-foreground transition-colors group-hover:text-cyan" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-foreground">{area.name}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{area.short}</p>
    </>
  );
  const cls = "surface surface-interactive group block h-full p-5";
  return inDashboard ? (
    <Link to="/painel/areas/$slug" params={{ slug: area.slug }} className={cls}>{inner}</Link>
  ) : (
    <Link to="/areas/$slug" params={{ slug: area.slug }} className={cls}>{inner}</Link>
  );
}
