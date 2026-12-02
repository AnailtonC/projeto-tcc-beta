import { createFileRoute, redirect } from "@tanstack/react-router";
import { TEACHERS_ENABLED } from "@/lib/features";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { toast } from "sonner";
import { Check, UserCheck, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { EmptyState, ListSkeleton, PageHeader } from "@/components/common/ui-bits";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/admin/professores")({
  head: () => ({ meta: [{ title: "Aprovar professores — OrientaTI" }, { name: "robots", content: "noindex" }] }),
  beforeLoad: () => {
    if (!TEACHERS_ENABLED) throw redirect({ to: "/admin" });
  },
  component: Applications,
});

function Applications() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ["admin", "applications"],
    queryFn: async () => {
      const { data, error } = await supabase.from("teacher_applications").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      const ids = [...new Set((data ?? []).map((a) => a.user_id))];
      const { data: profs } = ids.length ? await supabase.from("profiles").select("id, full_name, email").in("id", ids) : { data: [] };
      const m = new Map((profs ?? []).map((p) => [p.id, p]));
      return (data ?? []).map((a) => ({ ...a, profile: m.get(a.user_id) }));
    },
  });
  const review = async (id: string, approve: boolean) => {
    const note = approve ? null : window.prompt("Motivo (opcional):") ?? null;
    const { error } = await supabase.rpc("review_teacher_application", { _application_id: id, _approve: approve, _note: note ?? undefined });
    if (error) return toast.error(error.message);
    toast.success(approve ? "Professor aprovado!" : "Solicitação recusada.");
    qc.invalidateQueries({ queryKey: ["admin"] });
  };
  return (
    <div>
      <PageHeader eyebrow="Administração" title="Aprovar professores" description="Analise as solicitações de acesso docente." />
      {isLoading ? <ListSkeleton /> : !data?.length ? <EmptyState icon={UserCheck} title="Nenhuma solicitação" /> : (
        <div className="space-y-3">
          {data.map((a) => (
            <div key={a.id} className="surface flex flex-col gap-4 p-5 md:flex-row md:items-start">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2"><p className="font-semibold text-foreground">{a.profile?.full_name ?? "Usuário"}</p><span className="text-sm text-muted-foreground">{a.profile?.email}</span>
                  <Badge variant={a.status === "pending" ? "warning" : a.status === "approved" ? "success" : "danger"}>{a.status === "pending" ? "Pendente" : a.status === "approved" ? "Aprovado" : "Recusado"}</Badge></div>
                {a.expertise && <p className="mt-2 text-sm text-cyan">{a.expertise}</p>}
                <p className="mt-2 whitespace-pre-line text-sm text-muted-foreground">{a.professional_bio}</p>
                <p className="mt-2 text-xs text-muted-foreground">Enviado em {format(new Date(a.created_at), "dd/MM/yyyy HH:mm")}</p>
              </div>
              {a.status === "pending" && <div className="flex gap-2"><Button variant="success" onClick={() => review(a.id, true)}><Check /> Aprovar</Button><Button variant="outline" onClick={() => review(a.id, false)}><X /> Recusar</Button></div>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
