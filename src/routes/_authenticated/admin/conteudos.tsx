import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { EmptyState, ListSkeleton, PageHeader } from "@/components/common/ui-bits";
import { MaterialItem } from "@/components/courses/MaterialItem";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/admin/conteudos")({
  head: () => ({ meta: [{ title: "Conteúdos (admin) — OrientaTI" }, { name: "robots", content: "noindex" }] }),
  component: Contents,
});

function Contents() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ["admin", "materials"],
    queryFn: async () => {
      const { data, error } = await supabase.from("materials").select("*, courses(title)").order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });
  const remove = async (id: string) => {
    if (!window.confirm("Excluir este material?")) return;
    const { error } = await supabase.from("materials").delete().eq("id", id);
    if (error) return toast.error("Não foi possível excluir.");
    toast.success("Material removido.");
    qc.invalidateQueries({ queryKey: ["admin", "materials"] });
  };
  return (
    <div>
      <PageHeader eyebrow="Moderação" title="Gerenciar conteúdos" description="Todos os materiais publicados nos cursos." />
      {isLoading ? <ListSkeleton /> : !data?.length ? <EmptyState title="Nenhum material" /> : (
        <div className="space-y-3">
          {data.map((m) => (
            <div key={m.id}>
              <p className="mb-1 text-xs text-muted-foreground">Curso: {m.courses?.title}</p>
              <MaterialItem m={m} actions={<Button size="icon" variant="ghost" aria-label="Excluir" onClick={() => remove(m.id)}><Trash2 className="text-destructive" /></Button>} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
