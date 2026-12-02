import { Link, Outlet, useNavigate, type LinkProps } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import { Ban, LogOut, Menu, Shield, GraduationCap, Presentation, type LucideIcon } from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { supabase } from "@/integrations/supabase/client";
import { TEACHERS_ENABLED } from "@/lib/features";
import { useAuth } from "@/hooks/use-auth";
import { useStorageUrl } from "@/lib/storage";
import { cn } from "@/lib/utils";

export interface NavItem {
  to: NonNullable<LinkProps["to"]>;
  label: string;
  icon: LucideIcon;
  exact?: boolean;
}

export function initials(name?: string | null) {
  return (name || "?").split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]?.toUpperCase()).join("");
}

export function useSignOut() {
  const qc = useQueryClient();
  const navigate = useNavigate();
  return async () => {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", search: { mode: "login" }, replace: true });
  };
}

function NavList({ items, onNavigate }: { items: NavItem[]; onNavigate?: () => void }) {
  return (
    <nav className="flex flex-col gap-0.5" aria-label="Menu do painel">
      {items.map((item) => (
        <Link
          key={item.to}
          to={item.to}
          onClick={onNavigate}
          activeOptions={{ exact: item.exact }}
          className="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/75 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          activeProps={{ className: "bg-sidebar-accent text-sidebar-accent-foreground [&>svg]:text-cyan" }}
        >
          <item.icon className="size-4.5 shrink-0" />
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export function UserAvatar({ name, avatar, className }: { name?: string | null; avatar?: string | null; className?: string }) {
  const url = useStorageUrl("user-media", avatar);
  return (
    <Avatar className={cn("size-9 ring-1 ring-border", className)}>
      {url && <AvatarImage src={url} alt="" />}
      <AvatarFallback className="bg-accent text-xs font-semibold text-foreground">{initials(name)}</AvatarFallback>
    </Avatar>
  );
}

function UserMenu() {
  const { profile, user, roles } = useAuth();
  const signOut = useSignOut();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-2.5 rounded-full p-0.5 pr-2 transition-colors hover:bg-card" aria-label="Menu da conta">
        <UserAvatar name={profile?.full_name} avatar={profile?.avatar_url} />
        <span className="hidden max-w-[140px] truncate text-sm font-medium text-foreground sm:block">{profile?.full_name || user?.email}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel>
          <p className="truncate text-sm">{profile?.full_name}</p>
          <p className="truncate text-xs font-normal text-muted-foreground">{user?.email}</p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild><Link to="/painel"><GraduationCap /> Painel do aluno</Link></DropdownMenuItem>
        {TEACHERS_ENABLED && roles.includes("teacher") && <DropdownMenuItem asChild><Link to="/professor"><Presentation /> Painel do professor</Link></DropdownMenuItem>}
        {roles.includes("admin") && <DropdownMenuItem asChild><Link to="/admin"><Shield /> Administração</Link></DropdownMenuItem>}
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={signOut} className="text-destructive focus:text-destructive"><LogOut /> Sair</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function DashboardShell({ items, label, home, footer }: { items: NavItem[]; label: string; home: "/painel" | "/professor" | "/admin"; footer?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const { profile } = useAuth();
  const signOut = useSignOut();

  if (profile?.status === "suspended") {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="surface max-w-md p-8 text-center">
          <Ban className="mx-auto size-10 text-destructive" />
          <h1 className="mt-4 text-xl font-bold text-foreground">Conta suspensa</h1>
          <p className="mt-2 text-sm text-muted-foreground">Sua conta foi suspensa por um administrador. Entre em contato com a equipe para mais informações.</p>
          <div className="mt-6 flex justify-center gap-2">
            <Button asChild variant="outline"><Link to="/contato">Contato</Link></Button>
            <Button onClick={signOut}>Sair</Button>
          </div>
        </div>
      </div>
    );
  }

  const sidebar = (onNavigate?: () => void) => (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center px-5"><Logo to={home} /></div>
      <p className="px-6 pb-2 pt-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{label}</p>
      <div className="flex-1 overflow-y-auto px-3 pb-4"><NavList items={items} onNavigate={onNavigate} /></div>
      {footer && <div className="border-t border-sidebar-border p-4">{footer}</div>}
    </div>
  );

  return (
    <div className="min-h-screen">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-sidebar-border bg-sidebar lg:block">{sidebar()}</aside>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-72 border-sidebar-border bg-sidebar p-0">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          {sidebar(() => setOpen(false))}
        </SheetContent>
      </Sheet>
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-border/60 bg-background/80 px-4 backdrop-blur-xl sm:px-6">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(true)} aria-label="Abrir menu"><Menu /></Button>
            <span className="text-sm text-muted-foreground lg:hidden">{label}</span>
          </div>
          <UserMenu />
        </header>
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
