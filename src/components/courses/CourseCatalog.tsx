import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, SearchX } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { AREAS, LEVEL_LABEL } from "@/lib/areas";
import { CourseCard, type Course } from "./CourseCard";
import { EmptyState } from "@/components/common/ui-bits";

export function CourseCatalog({ courses, inDashboard = false, progressByCourse, initialArea }: { courses: Course[]; inDashboard?: boolean; progressByCourse?: Record<string, number>; initialArea?: string }) {
  const [q, setQ] = useState("");
  const [area, setArea] = useState(initialArea ?? "all");
  const [level, setLevel] = useState("all");
  const [price, setPrice] = useState("all");

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return courses.filter((c) =>
      (!term || c.title.toLowerCase().includes(term) || c.description.toLowerCase().includes(term) || c.teacher_name.toLowerCase().includes(term)) &&
      (area === "all" || c.area === area) &&
      (level === "all" || c.level === level) &&
      (price === "all" || (price === "free" ? c.is_free : !c.is_free)),
    );
  }, [courses, q, area, level, price]);

  const reset = () => { setQ(""); setArea("all"); setLevel("all"); setPrice("all"); };

  return (
    <div>
      <div className="surface mb-6 grid gap-3 p-4 md:grid-cols-[1fr_200px_160px_150px]">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar por título, tema ou professor..." className="pl-9" aria-label="Buscar cursos" />
        </div>
        <Select value={area} onValueChange={setArea}>
          <SelectTrigger aria-label="Filtrar por área"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as áreas</SelectItem>
            {AREAS.map((a) => <SelectItem key={a.slug} value={a.slug}>{a.name}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={level} onValueChange={setLevel}>
          <SelectTrigger aria-label="Filtrar por nível"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os níveis</SelectItem>
            {Object.entries(LEVEL_LABEL).map(([k, v]) => <SelectItem key={k} value={k}>{v}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={price} onValueChange={setPrice}>
          <SelectTrigger aria-label="Filtrar por preço"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Gratuitos e pagos</SelectItem>
            <SelectItem value="free">Gratuitos</SelectItem>
            <SelectItem value="paid">Pagos</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <p className="mb-4 text-sm text-muted-foreground">{filtered.length} {filtered.length === 1 ? "curso encontrado" : "cursos encontrados"}</p>
      {filtered.length === 0 ? (
        <EmptyState icon={SearchX} title="Nenhum curso encontrado" description="Tente ajustar a busca ou os filtros." action={<Button variant="outline" onClick={reset}>Limpar filtros</Button>} />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <Link key={c.id} to={inDashboard ? "/painel/aprendizagem/$courseId" : "/cursos/$courseId"} params={{ courseId: c.id }} className="block">
              <CourseCard course={c} progress={progressByCourse?.[c.id]} />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
