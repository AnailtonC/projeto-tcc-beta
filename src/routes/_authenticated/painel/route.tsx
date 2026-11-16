import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, ClipboardList, Compass, FolderGit2, LayoutDashboard, Library, Linkedin, Settings, Trophy, UserRound } from "lucide-react";
import { DashboardShell, type NavItem } from "@/components/layout/DashboardShell";
import { Button } from "@/components/ui/button";

const NAV: NavItem[] = [
  { to: "/painel", label: "Visão geral", icon: LayoutDashboard, exact: true },
  { to: "/painel/perfil", label: "Meu perfil", icon: UserRound },
  { to: "/painel/teste", label: "Teste de carreira", icon: ClipboardList },
  { to: "/painel/resultado", label: "Resultado", icon: Trophy },
  { to: "/painel/areas", label: "Explorar áreas", icon: Compass },
  { to: "/painel/aprendizagem", label: "Central de aprendizagem", icon: Library },
  { to: "/painel/cursos", label: "Meus cursos", icon: BookOpen },
  { to: "/painel/linkedin", label: "Carreira & LinkedIn", icon: Linkedin },
  { to: "/painel/portfolio", label: "Portfólio", icon: FolderGit2 },
  { to: "/painel/configuracoes", label: "Configurações", icon: Settings },
];

export const Route = createFileRoute("/_authenticated/painel")({
  component: () => (
    <DashboardShell
      items={NAV}
      label="Painel do aluno"
      home="/painel"
      footer={
        <div className="rounded-xl border border-cyan/25 bg-cyan/5 p-4">
          <p className="text-sm font-semibold text-foreground">Ainda em dúvida?</p>
          <p className="mt-1 text-xs text-muted-foreground">Faça o teste e descubra áreas compatíveis com você.</p>
          <Button asChild size="sm" variant="hero" className="mt-3 w-full"><Link to="/painel/teste">Fazer teste</Link></Button>
        </div>
      }
    />
  ),
});
