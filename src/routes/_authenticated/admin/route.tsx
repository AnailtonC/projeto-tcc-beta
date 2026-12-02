import { createFileRoute, redirect } from "@tanstack/react-router";
import { BookOpen, FileStack, Inbox, LayoutDashboard, UserCheck, Users } from "lucide-react";
import { DashboardShell, type NavItem } from "@/components/layout/DashboardShell";
import { fetchRoles } from "@/hooks/use-auth";
import { TEACHERS_ENABLED } from "@/lib/features";

const ALL_NAV: NavItem[] = [
  { to: "/admin", label: "Estatísticas", icon: LayoutDashboard, exact: true },
  { to: "/admin/usuarios", label: "Usuários", icon: Users },
  { to: "/admin/professores", label: "Aprovar professores", icon: UserCheck },
  { to: "/admin/cursos", label: "Cursos", icon: BookOpen },
  { to: "/admin/conteudos", label: "Conteúdos", icon: FileStack },
  { to: "/admin/mensagens", label: "Mensagens", icon: Inbox },
];
const NAV = TEACHERS_ENABLED ? ALL_NAV : ALL_NAV.filter((i) => i.to !== "/admin/professores");

export const Route = createFileRoute("/_authenticated/admin")({
  beforeLoad: async ({ context }) => {
    const roles = await fetchRoles(context.userId);
    if (!roles.includes("admin")) throw redirect({ to: "/painel" });
  },
  component: () => <DashboardShell items={NAV} label="Administração" home="/admin" />,
});
