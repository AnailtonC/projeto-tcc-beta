import { Link } from "@tanstack/react-router";
import { Compass } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ className, to = "/" }: { className?: string; to?: "/" | "/painel" | "/professor" | "/admin" }) {
  return (
    <Link to={to} className={cn("group inline-flex items-center gap-2.5", className)} aria-label="OrientaTI — início">
      <span className="grid size-9 place-items-center rounded-xl bg-gradient-brand shadow-glow transition-transform group-hover:rotate-12">
        <Compass className="size-5 text-primary-foreground" strokeWidth={2.4} />
      </span>
      <span className="font-display text-lg font-bold tracking-tight text-foreground">
        Orienta<span className="text-gradient-brand">TI</span>
      </span>
    </Link>
  );
}
