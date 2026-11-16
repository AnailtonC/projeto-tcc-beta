import { getArea } from "@/lib/areas";
import { useStorageUrl } from "@/lib/storage";
import { cn } from "@/lib/utils";
import { BookOpen } from "lucide-react";

export function CourseCover({ cover, area, title, className }: { cover?: string | null; area: string; title: string; className?: string }) {
  const url = useStorageUrl("course-covers", cover);
  const a = getArea(area);
  const Icon = a?.icon ?? BookOpen;
  if (url) {
    return <img src={url} alt={`Capa do curso ${title}`} className={cn("h-36 w-full object-cover", className)} loading="lazy" />;
  }
  return (
    <div className={cn("relative flex h-36 w-full items-center justify-center overflow-hidden bg-background-2", className)} aria-hidden>
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="absolute -right-8 -top-10 size-40 rounded-full bg-primary/25 blur-2xl" />
      <div className="absolute -bottom-12 -left-6 size-36 rounded-full bg-cyan/20 blur-2xl" />
      <Icon className="relative size-12 text-cyan" strokeWidth={1.6} />
    </div>
  );
}
