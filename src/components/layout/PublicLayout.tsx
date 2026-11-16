import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { Button } from "@/components/ui/button";
import { useAuth, homeForRoles } from "@/hooks/use-auth";

const NAV = [
  { to: "/areas", label: "Áreas de TI" },
  { to: "/cursos", label: "Cursos" },
  { to: "/sobre", label: "Sobre" },
  { to: "/contato", label: "Contato" },
] as const;

export function PublicHeader() {
  const { user, roles } = useAuth();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground" activeProps={{ className: "text-foreground" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          {user ? (
            <Button asChild variant="hero"><Link to={homeForRoles(roles)}>Ir para o painel</Link></Button>
          ) : (
            <>
              <Button asChild variant="ghost"><Link to="/auth" search={{ mode: "login" }}>Entrar</Link></Button>
              <Button asChild variant="hero"><Link to="/auth" search={{ mode: "signup" }}>Criar conta</Link></Button>
            </>
          )}
        </div>
        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setOpen((o) => !o)} aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:bg-card hover:text-foreground">{n.label}</Link>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              {user ? (
                <Button asChild variant="hero" className="col-span-2"><Link to={homeForRoles(roles)}>Ir para o painel</Link></Button>
              ) : (
                <>
                  <Button asChild variant="outline"><Link to="/auth" search={{ mode: "login" }}>Entrar</Link></Button>
                  <Button asChild variant="hero"><Link to="/auth" search={{ mode: "signup" }}>Criar conta</Link></Button>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export function PublicFooter() {
  return (
    <footer className="border-t border-border/60 bg-background-2/50">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            Descubra seu caminho na tecnologia. Orientação de carreira, aprendizagem e desenvolvimento profissional para estudantes de TI.
          </p>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold text-foreground">Plataforma</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/sobre" className="hover:text-foreground">Sobre a OrientaTI</Link></li>
            <li><Link to="/areas" className="hover:text-foreground">Áreas de TI</Link></li>
            <li><Link to="/cursos" className="hover:text-foreground">Cursos</Link></li>
            <li><Link to="/contato" className="hover:text-foreground">Contato</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold text-foreground">Conta</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/auth" search={{ mode: "login" }} className="hover:text-foreground">Login</Link></li>
            <li><Link to="/auth" search={{ mode: "signup" }} className="hover:text-foreground">Cadastro</Link></li>
            <li><Link to="/privacidade" className="hover:text-foreground">Política de privacidade</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} OrientaTI · Projeto educacional
      </div>
    </footer>
  );
}

export function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader />
      <main className="flex-1">{children}</main>
      <PublicFooter />
    </div>
  );
}
