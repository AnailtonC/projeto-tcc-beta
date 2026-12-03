import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Archive, Eye, Pencil, Plus, Send, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { getArea } from "@/lib/areas";
import { ListSkeleton, PageHeader } from "@/components/common/ui-bits";
import { StatusBadge } from "@/components/courses/CourseCard";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

export const Route = createFileRoute("/_authenticated/admin/cursos/")({
  head: () => ({ meta: [{ title: "Cursos (admin) — OrientaTI" }, { name: "robots", content: "noindex" }] }),
  component: AdminCourses,
});

function AdminCourses() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ["admin", "courses"],
    queryFn: async () => {
      const { data, error } = await supabase.from("courses").select("*, lessons(id), enrollments(id)").order("updated_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });
  const refresh = () => { qc.invalidateQueries({ queryKey: ["admin"] }); qc.invalidateQueries({ queryKey: ["courses"] }); };
  const setStatus = async (id: string, status: "published" | "archived") => {
    const { error } = await supabase.from("courses").update({ status }).eq("id", id);
    if (error) return toast.error("Não foi possível alterar.");
    toast.success(status === "archived" ? "Curso arquivado (oculto dos alunos)." : "Curso publicado.");
    refresh();
  };
  const remove = async (id: string) => {
    const { error } = await supabase.from("courses").delete().eq("id", id);
    if (error) return toast.error("Não foi possível excluir.");
    toast.success("Curso excluído.");
    refresh();
  };
  return (
    <div>
      <PageHeader eyebrow="Moderação" title="Gerenciar cursos" description="Crie, edite, publique, arquive ou exclua cursos da plataforma." actions={<Button asChild variant="hero"><Link to="/admin/cursos/novo"><Plus /> Criar novo curso</Link></Button>} />
      {isLoading ? <ListSkeleton /> : (
        <div className="surface overflow-x-auto">
          <Table>
            <TableHeader><TableRow><TableHead>Curso</TableHead><TableHead>Responsável</TableHead><TableHead>Área</TableHead><TableHead>Status</TableHead><TableHead>Aulas / alunos</TableHead><TableHead>Criado em</TableHead><TableHead className="text-right">Ações</TableHead></TableRow></TableHeader>
            <TableBody>
              {(data ?? []).map((c) => (
                <TableRow key={c.id}>
                  <TableCell className="max-w-64 font-medium text-foreground"><Link to="/admin/cursos/$courseId" params={{ courseId: c.id }} className="hover:text-cyan">{c.title}</Link></TableCell>
                  <TableCell className="text-muted-foreground">{c.teacher_name}</TableCell>
                  <TableCell className="text-muted-foreground">{getArea(c.area)?.name}</TableCell>
                  <TableCell><StatusBadge status={c.status} /></TableCell>
                  <TableCell className="text-muted-foreground">{c.lessons.length} / {c.enrollments.length}</TableCell>
                  <TableCell className="whitespace-nowrap text-muted-foreground">{new Date(c.created_at).toLocaleDateString("pt-BR")}</TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-1">
                      <Button asChild size="icon" variant="ghost" aria-label="Editar"><Link to="/admin/cursos/$courseId" params={{ courseId: c.id }}><Pencil /></Link></Button>
                      <Button asChild size="icon" variant="ghost" aria-label="Visualizar"><Link to="/painel/aprendizagem/$courseId" params={{ courseId: c.id }}><Eye /></Link></Button>
                      {c.status === "published" ? <Button size="icon" variant="ghost" aria-label="Arquivar" onClick={() => setStatus(c.id, "archived")}><Archive /></Button> : <Button size="icon" variant="ghost" aria-label="Publicar" onClick={() => setStatus(c.id, "published")}><Send /></Button>}
                      <AlertDialog>
                        <AlertDialogTrigger asChild><Button size="icon" variant="ghost" aria-label="Excluir"><Trash2 className="text-destructive" /></Button></AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader><AlertDialogTitle>Excluir curso?</AlertDialogTitle><AlertDialogDescription>“{c.title}” e todo o seu conteúdo serão removidos.</AlertDialogDescription></AlertDialogHeader>
                          <AlertDialogFooter><AlertDialogCancel>Cancelar</AlertDialogCancel><AlertDialogAction onClick={() => remove(c.id)}>Excluir</AlertDialogAction></AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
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
