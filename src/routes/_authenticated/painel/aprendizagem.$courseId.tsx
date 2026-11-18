import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Circle, Clock, LogOut, PencilRuler, User } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useUserId } from "@/hooks/use-auth";
import { useEnroll, useUnenroll } from "@/hooks/use-enroll";
import { courseDetailQuery, myLearningQuery } from "@/services/courses";
import { getArea, LEVEL_LABEL } from "@/lib/areas";
import { CourseCover } from "@/components/courses/CourseCover";
import { MaterialItem, toEmbedUrl } from "@/components/courses/MaterialItem";
import { EmptyState, ListSkeleton, Section } from "@/components/common/ui-bits";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/painel/aprendizagem/$courseId")({
  validateSearch: (s: Record<string, unknown>): { aula?: string } => ({ aula: typeof s.aula === "string" ? s.aula : undefined }),
  head: () => ({ meta: [{ title: "Curso — OrientaTI" }, { name: "robots", content: "noindex" }] }),
  component: CoursePlayer,
});

function CoursePlayer() {
  const { courseId } = Route.useParams();
  const { aula } = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const userId = useUserId();
  const qc = useQueryClient();
  const courseQ = useQuery(courseDetailQuery(courseId));
  const learningQ = useQuery(myLearningQuery(userId));
  const enroll = useEnroll(userId);
  const unenroll = useUnenroll(userId);
  const [toggling, setToggling] = useState(false);

  if (courseQ.isLoading || learningQ.isLoading) return <ListSkeleton rows={6} />;
  const course = courseQ.data;
  if (!course) {
    return <EmptyState title="Curso não encontrado" description="Ele pode ter sido removido ou não estar publicado." action={<Button asChild><Link to="/painel/aprendizagem">Voltar à central</Link></Button>} />;
  }
  const area = getArea(course.area);
  const enrolled = learningQ.data?.items.find((i) => i.course.id === course.id);
  const done = learningQ.data?.doneLessonIds ?? new Set<string>();
  const lessons = course.lessons;
  const targetId = aula ?? enrolled?.next?.id;
  const current = lessons.find((l) => l.id === targetId) ?? lessons[0];
  const currentIdx = current ? lessons.findIndex((l) => l.id === current.id) : -1;
  const completedCount = lessons.filter((l) => done.has(l.id)).length;
  const percent = lessons.length ? Math.round((completedCount / lessons.length) * 100) : 0;
  const courseMaterials = course.materials.filter((m) => !m.lesson_id);
  const lessonMaterials = current ? course.materials.filter((m) => m.lesson_id === current.id) : [];
  const embed = toEmbedUrl(current?.video_url);

  const goTo = (id: string) => navigate({ search: { aula: id } });

  const toggleDone = async () => {
    if (!current) return;
    setToggling(true);
    const isDone = done.has(current.id);
    const { error } = isDone
      ? await supabase.from("lesson_progress").delete().eq("student_id", userId).eq("lesson_id", current.id)
      : await supabase.from("lesson_progress").insert({ student_id: userId, lesson_id: current.id, course_id: course.id });
    setToggling(false);
    if (error) return toast.error("Não foi possível atualizar o progresso.");
    await qc.invalidateQueries({ queryKey: ["me", "learning"] });
    if (!isDone) {
      toast.success("Aula concluída!");
      const next = lessons[currentIdx + 1];
      if (next) goTo(next.id);
      else if (completedCount + 1 === lessons.length) toast.success("Parabéns! Você concluiu o curso. 🎉");
    }
  };

  return (
    <div className="space-y-6">
      <Button asChild variant="ghost" size="sm"><Link to="/painel/aprendizagem"><ArrowLeft /> Central de aprendizagem</Link></Button>

      <div className="surface overflow-hidden">
        <div className="grid md:grid-cols-[280px_1fr]">
          <CourseCover cover={course.cover_url} area={course.area} title={course.title} className="h-full min-h-40" />
          <div className="p-6">
            <div className="mb-3 flex flex-wrap gap-1.5">
              <Badge variant="cyan">{area?.name}</Badge>
              <Badge variant="muted">{LEVEL_LABEL[course.level]}</Badge>
              {course.is_free ? <Badge variant="success">Gratuito</Badge> : <Badge variant="warning">{course.price_label || "Pago"}</Badge>}
              {course.is_demo && <Badge variant="muted">Demonstrativo</Badge>}
            </div>
            <h1 className="text-2xl font-bold text-foreground">{course.title}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{course.description}</p>
            <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><User className="size-3.5" />{course.teacher_name}</span>
              <span className="inline-flex items-center gap-1.5"><BookOpen className="size-3.5" />{lessons.length} aulas</span>
              {course.workload_hours && <span className="inline-flex items-center gap-1.5"><Clock className="size-3.5" />{course.workload_hours}h</span>}
            </div>
            {enrolled ? (
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <div className="min-w-48 flex-1">
                  <div className="mb-1.5 flex justify-between text-xs"><span className="text-muted-foreground">{completedCount} de {lessons.length} aulas</span><span className="font-semibold text-foreground">{percent}%</span></div>
                  <Progress value={percent} />
                </div>
                <AlertDialog>
                  <AlertDialogTrigger asChild><Button variant="ghost" size="sm"><LogOut /> Sair do curso</Button></AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Sair deste curso?</AlertDialogTitle>
                      <AlertDialogDescription>Sua inscrição será cancelada. O progresso das aulas fica salvo caso você volte.</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancelar</AlertDialogCancel>
                      <AlertDialogAction onClick={() => unenroll.mutate(course.id)}>Sair do curso</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            ) : (
              <Button variant="hero" className="mt-5" onClick={() => enroll.mutate(course.id)} disabled={enroll.isPending || course.status !== "published"}>
                {enroll.isPending ? "Inscrevendo..." : "Inscrever-se no curso"}
              </Button>
            )}
          </div>
        </div>
      </div>

      {!enrolled ? (
        <div className="grid gap-6 lg:grid-cols-2">
          {course.objectives.length > 0 && (
            <Section title="Objetivos">
              <ul className="space-y-2">{course.objectives.map((o) => <li key={o} className="flex gap-2 text-sm text-muted-foreground"><CheckCircle2 className="mt-0.5 size-4 text-cyan" />{o}</li>)}</ul>
            </Section>
          )}
          <Section title="Aulas do curso" description="Inscreva-se para acessar o conteúdo completo.">
            <ol className="space-y-2">{lessons.map((l, i) => <li key={l.id} className="flex gap-3 rounded-lg bg-background-2 p-3 text-sm"><span className="font-mono text-cyan">{String(i + 1).padStart(2, "0")}</span><span className="text-foreground">{l.title}</span></li>)}</ol>
          </Section>
        </div>
      ) : lessons.length === 0 ? (
        <EmptyState title="Este curso ainda não tem aulas" description="O professor está preparando o conteúdo." />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
          <aside className="surface h-fit p-3 lg:sticky lg:top-24">
            <p className="px-2 pb-2 pt-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Aulas</p>
            <ol className="space-y-1">
              {lessons.map((l, i) => (
                <li key={l.id}>
                  <button onClick={() => goTo(l.id)} className={cn("flex w-full items-start gap-2.5 rounded-lg p-2.5 text-left text-sm transition-colors", current?.id === l.id ? "bg-accent text-foreground" : "text-muted-foreground hover:bg-background-2 hover:text-foreground")}>
                    {done.has(l.id) ? <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" /> : <Circle className="mt-0.5 size-4 shrink-0" />}
                    <span><span className="font-mono text-xs text-cyan">{i + 1}.</span> {l.title}</span>
                  </button>
                </li>
              ))}
            </ol>
          </aside>
          {current && (
            <div className="space-y-6">
              <article className="surface p-6 sm:p-8">
                <p className="font-mono text-xs text-cyan">Aula {currentIdx + 1} de {lessons.length}</p>
                <h2 className="mt-1 text-2xl font-bold text-foreground">{current.title}</h2>
                {current.description && <p className="mt-1 text-muted-foreground">{current.description}</p>}
                {embed && (
                  <div className="mt-6 aspect-video overflow-hidden rounded-xl border border-border">
                    <iframe src={embed} title={`Vídeo: ${current.title}`} className="h-full w-full" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                  </div>
                )}
                {!embed && current.video_url && (
                  <a href={current.video_url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm text-cyan hover:underline">Assistir vídeo da aula ↗</a>
                )}
                <div className="mt-6 whitespace-pre-line leading-relaxed text-foreground/90">{current.content || "Esta aula ainda não possui conteúdo em texto."}</div>
                {current.exercise && (
                  <div className="mt-8 rounded-xl border border-cyan/30 bg-cyan/5 p-5">
                    <p className="flex items-center gap-2 font-semibold text-foreground"><PencilRuler className="size-4 text-cyan" /> Exercício</p>
                    <p className="mt-2 whitespace-pre-line text-sm text-muted-foreground">{current.exercise}</p>
                  </div>
                )}
                {lessonMaterials.length > 0 && (
                  <div className="mt-8 space-y-3">
                    <p className="font-semibold text-foreground">Materiais da aula</p>
                    {lessonMaterials.map((m) => <MaterialItem key={m.id} m={m} />)}
                  </div>
                )}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
                  <Button variant="outline" disabled={currentIdx <= 0} onClick={() => goTo(lessons[currentIdx - 1].id)}><ArrowLeft /> Anterior</Button>
                  <Button variant={done.has(current.id) ? "outline" : "success"} onClick={toggleDone} disabled={toggling}>
                    <CheckCircle2 /> {done.has(current.id) ? "Marcar como não concluída" : "Marcar como concluída"}
                  </Button>
                  <Button variant="outline" disabled={currentIdx >= lessons.length - 1} onClick={() => goTo(lessons[currentIdx + 1].id)}>Próxima <ArrowRight /></Button>
                </div>
              </article>
              {courseMaterials.length > 0 && (
                <Section title="Materiais do curso">
                  <div className="space-y-3">{courseMaterials.map((m) => <MaterialItem key={m.id} m={m} />)}</div>
                </Section>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
