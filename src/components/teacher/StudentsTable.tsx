import { format } from "date-fns";
import { Users } from "lucide-react";
import { UserAvatar } from "@/components/layout/DashboardShell";
import { EmptyState } from "@/components/common/ui-bits";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export interface StudentRow {
  key: string;
  courseTitle: string;
  student: { full_name: string; email: string | null; avatar_url: string | null };
  enrolledAt: string;
  completed: number;
  total: number;
  percent: number;
  lastActivity: string | null;
}

export function StudentsTable({ rows, showCourse = true }: { rows: StudentRow[]; showCourse?: boolean }) {
  if (rows.length === 0) return <EmptyState icon={Users} title="Nenhum aluno matriculado" description="Quando alunos se inscreverem nos seus cursos publicados, eles aparecerão aqui." />;
  return (
    <div className="surface overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Aluno</TableHead>
            {showCourse && <TableHead>Curso</TableHead>}
            <TableHead>Inscrição</TableHead>
            <TableHead className="min-w-44">Progresso</TableHead>
            <TableHead>Última atividade</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.key}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <UserAvatar name={r.student.full_name} avatar={r.student.avatar_url} className="size-8" />
                  <div className="min-w-0">
                    <p className="truncate font-medium text-foreground">{r.student.full_name}</p>
                    <p className="truncate text-xs text-muted-foreground">{r.student.email}</p>
                  </div>
                </div>
              </TableCell>
              {showCourse && <TableCell className="text-muted-foreground">{r.courseTitle}</TableCell>}
              <TableCell className="text-muted-foreground">{format(new Date(r.enrolledAt), "dd/MM/yyyy")}</TableCell>
              <TableCell>
                <div className="flex items-center gap-3"><Progress value={r.percent} className="w-24" /><span className="text-sm text-foreground">{r.percent}%</span></div>
                <p className="mt-1 text-xs text-muted-foreground">{r.completed}/{r.total} aulas</p>
              </TableCell>
              <TableCell className="text-muted-foreground">{r.lastActivity ? format(new Date(r.lastActivity), "dd/MM/yyyy") : "—"}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
