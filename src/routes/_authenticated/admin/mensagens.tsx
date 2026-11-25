import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { toast } from "sonner";
import { Inbox, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { EmptyState, ListSkeleton, PageHeader } from "@/components/common/ui-bits";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/admin/mensagens")({
  head: () => ({ meta: [{ title: "Mensagens — OrientaTI" }, { name: "robots", content: "noindex" }] }),
  component: Messages,
});

function Messages() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ["admin", "messages"],
    queryFn: async () => {
      const { data, error } = await supabase.from("contact_messages").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });
  const refresh = () => qc.invalidateQueries({ queryKey: ["admin", "messages"] });
  const markRead = async (id: string) => { await supabase.from("contact_messages").update({ status: "read" }).eq("id", id); refresh(); };
  const remove = async (id: string) => {
    const { error } = await supabase.from("contact_messages").delete().eq("id", id);
    if (error) return toast.error("Não foi possível excluir.");
    toast.success("Mensagem excluída.");
    refresh();
  };
  return (
    <div>
      <PageHeader eyebrow="Administração" title="Mensagens de contato" />
      {isLoading ? <ListSkeleton /> : !data?.length ? <EmptyState icon={Inbox} title="Nenhuma mensagem" /> : (
        <div className="space-y-3">
          {data.map((m) => (
            <div key={m.id} className="surface p-5">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-semibold text-foreground">{m.subject}</p>
                {m.status === "new" ? <Badge variant="cyan">Nova</Badge> : <Badge variant="muted">Lida</Badge>}
                <span className="ml-auto text-xs text-muted-foreground">{format(new Date(m.created_at), "dd/MM/yyyy HH:mm")}</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{m.name} · <a className="text-cyan" href={`mailto:${m.email}`}>{m.email}</a></p>
              <p className="mt-3 whitespace-pre-line text-sm text-foreground/90">{m.message}</p>
              <div className="mt-3 flex gap-2">
                {m.status === "new" && <Button size="sm" variant="outline" onClick={() => markRead(m.id)}>Marcar como lida</Button>}
                <Button size="sm" variant="ghost" onClick={() => remove(m.id)}><Trash2 className="text-destructive" /> Excluir</Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
