import { createFileRoute } from "@tanstack/react-router";
import { TEACHERS_ENABLED } from "@/lib/features";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { format } from "date-fns";
import { toast } from "sonner";
import { Search } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useUserId, type AppRole } from "@/hooks/use-auth";
import { ListSkeleton, PageHeader } from "@/components/common/ui-bits";
import { UserAvatar } from "@/components/layout/DashboardShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

export const Route = createFileRoute("/_authenticated/admin/usuarios")({
  head: () => ({ meta: [{ title: "Usuários — OrientaTI" }, { name: "robots", content: "noindex" }] }),
  component: Users,
});

function Users() {
  const me = useUserId();
  const qc = useQueryClient();
  const [q, setQ] = useState("");
  const { data, isLoading } = useQuery({
    queryKey: ["admin", "users"],
    queryFn: async () => {
      const [p, r] = await Promise.all([
        supabase.from("profiles").select("*").order("created_at", { ascending: false }),
        supabase.from("user_roles").select("user_id, role"),
      ]);
      if (p.error) throw p.error;
      if (r.error) throw r.error;
      return (p.data ?? []).map((u) => ({ ...u, roles: (r.data ?? []).filter((x) => x.user_id === u.id).map((x) => x.role as AppRole) }));
    },
  });
  const refresh = () => qc.invalidateQueries({ queryKey: ["admin"] });

  const setRole = async (id: string, role: AppRole, grant: boolean) => {
    const { error } = await supabase.rpc("admin_set_role", { _user_id: id, _role: role, _grant: grant });
    if (error) return toast.error(error.message);
    toast.success("Permissões atualizadas.");
    refresh();
  };
  const setStatus = async (id: string, status: "active" | "suspended") => {
    const { error } = await supabase.from("profiles").update({ status }).eq("id", id);
    if (error) return toast.error("Não foi possível alterar o status.");
    toast.success(status === "suspended" ? "Usuário suspenso." : "Usuário reativado.");
    refresh();
  };

  const term = q.toLowerCase();
  const rows = (data ?? []).filter((u) => !term || u.full_name.toLowerCase().includes(term) || (u.email ?? "").toLowerCase().includes(term));

  return (
    <div>
      <PageHeader eyebrow="Administração" title="Gerenciar usuários" description="Funções, suspensões e acesso docente." />
      <div className="relative mb-4 max-w-sm"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><Input className="pl-9" placeholder="Buscar por nome ou e-mail" value={q} onChange={(e) => setQ(e.target.value)} /></div>
      {isLoading ? <ListSkeleton /> : (
        <div className="surface overflow-x-auto">
          <Table>
            <TableHeader><TableRow><TableHead>Usuário</TableHead><TableHead>Funções</TableHead><TableHead>Status</TableHead><TableHead>Cadastro</TableHead><TableHead className="text-right">Ações</TableHead></TableRow></TableHeader>
            <TableBody>
              {rows.map((u) => (
                <TableRow key={u.id}>
                  <TableCell><div className="flex items-center gap-3"><UserAvatar name={u.full_name} avatar={u.avatar_url} className="size-8" /><div><p className="font-medium text-foreground">{u.full_name}</p><p className="text-xs text-muted-foreground">{u.email}</p></div></div></TableCell>
                  <TableCell><div className="flex flex-wrap gap-1">{u.roles.map((r) => <Badge key={r} variant={r === "admin" ? "warning" : r === "teacher" ? "blue" : "cyan"}>{r === "admin" ? "Admin" : r === "teacher" ? "Professor" : "Aluno"}</Badge>)}</div></TableCell>
                  <TableCell>{u.status === "active" ? <Badge variant="success">Ativo</Badge> : <Badge variant="danger">Suspenso</Badge>}</TableCell>
                  <TableCell className="text-muted-foreground">{format(new Date(u.created_at), "dd/MM/yyyy")}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap justify-end gap-1">
                      {TEACHERS_ENABLED && <Button size="sm" variant="ghost" onClick={() => setRole(u.id, "teacher", !u.roles.includes("teacher"))}>{u.roles.includes("teacher") ? "Remover professor" : "Tornar professor"}</Button>}
                      {u.id !== me && <Button size="sm" variant="ghost" onClick={() => setRole(u.id, "admin", !u.roles.includes("admin"))}>{u.roles.includes("admin") ? "Remover admin" : "Tornar admin"}</Button>}
                      {u.id !== me && (u.status === "active" ? (
                        <AlertDialog>
                          <AlertDialogTrigger asChild><Button size="sm" variant="ghost" className="text-destructive">Suspender</Button></AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader><AlertDialogTitle>Suspender {u.full_name}?</AlertDialogTitle><AlertDialogDescription>O usuário perderá acesso aos painéis até ser reativado.</AlertDialogDescription></AlertDialogHeader>
                            <AlertDialogFooter><AlertDialogCancel>Cancelar</AlertDialogCancel><AlertDialogAction onClick={() => setStatus(u.id, "suspended")}>Suspender</AlertDialogAction></AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      ) : <Button size="sm" variant="ghost" onClick={() => setStatus(u.id, "active")}>Reativar</Button>)}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
