import type { ReactNode } from "react";
import { Clock, User } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { getArea, LEVEL_LABEL } from "@/lib/areas";
import { CourseCover } from "./CourseCover";

export type Course = Tables<"courses">;

export function CourseCard({ course, progress, footer, statusBadge }: { course: Course; progress?: number; footer?: ReactNode; statusBadge?: boolean }) {
  const area = getArea(course.area);
  return (
    <article className="surface surface-interactive flex h-full flex-col overflow-hidden">
      <CourseCover cover={course.cover_url} area={course.area} title={course.title} />
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex flex-wrap gap-1.5">
          <Badge variant="cyan">{area?.name ?? course.area}</Badge>
          <Badge variant="muted">{LEVEL_LABEL[course.level] ?? course.level}</Badge>
          {course.is_free ? <Badge variant="success">Gratuito</Badge> : <Badge variant="warning">{course.price_label || "Pago"}</Badge>}
          {statusBadge && <StatusBadge status={course.status} />}
          {course.is_demo && <Badge variant="muted">Demonstrativo</Badge>}
        </div>
        <h3 className="line-clamp-2 text-base font-semibold text-foreground">{course.title}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">{course.description}</p>
        <div className="mt-auto pt-4">
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5"><User className="size-3.5" />{course.teacher_name || "Professor(a)"}</span>
            {course.workload_hours && <span className="inline-flex items-center gap-1.5"><Clock className="size-3.5" />{course.workload_hours}h</span>}
          </div>
          {typeof progress === "number" && (
            <div className="mt-4">
              <div className="mb-1.5 flex justify-between text-xs"><span className="text-muted-foreground">Progresso</span><span className="font-semibold text-foreground">{progress}%</span></div>
              <Progress value={progress} />
            </div>
          )}
          {footer && <div className="mt-4">{footer}</div>}
        </div>
      </div>
    </article>
  );
}

export function StatusBadge({ status }: { status: string }) {
  if (status === "published") return <Badge variant="success">Publicado</Badge>;
  if (status === "archived") return <Badge variant="danger">Arquivado</Badge>;
  return <Badge variant="warning">Rascunho</Badge>;
}
