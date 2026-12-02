import { createFileRoute, redirect } from "@tanstack/react-router";
import { BookOpen, FilePlus2, FileStack, LayoutDashboard, ListVideo, Settings, UserRound, Users } from "lucide-react";
import { DashboardShell, type NavItem } from "@/components/layout/DashboardShell";
import { fetchRoles } from "@/hooks/use-auth";
import { TEACHERS_ENABLED } from "@/lib/features";

const NAV: NavItem[] = [
  { to: "/professor", label: "Visão geral", icon: LayoutDashboard, exact: true },
  { to: "/professor/cursos", label: "Meus cursos", icon: BookOpen, exact: true },
  { to: "/professor/cursos/novo", label: "Criar curso", icon: FilePlus2 },
  { to: "/professor/aulas", label: "Aulas", icon: ListVideo },
  { to: "/professor/materiais", label: "Materiais", icon: FileStack },
  { to: "/professor/alunos", label: "Alunos", icon: Users },
  { to: "/professor/perfil", label: "Perfil", icon: UserRound },
  { to: "/professor/configuracoes", label: "Configurações", icon: Settings },
];

export const Route = createFileRoute("/_authenticated/professor")({
  beforeLoad: async ({ context }) => {
    if (!TEACHERS_ENABLED) throw redirect({ to: "/painel" });
    const roles = await fetchRoles(context.userId);
    if (!roles.includes("teacher")) throw redirect({ to: "/painel/configuracoes" });
  },
  component: () => <DashboardShell items={NAV} label="Painel do professor" home="/professor" />,
});
