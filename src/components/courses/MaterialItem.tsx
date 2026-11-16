import { ExternalLink, FileText, Link2, PlayCircle, BookMarked, PencilRuler, ScrollText, FileDown } from "lucide-react";
import { toast } from "sonner";
import type { Tables } from "@/integrations/supabase/types";
import { getSignedUrl } from "@/lib/storage";
import { Badge } from "@/components/ui/badge";

export type Material = Tables<"materials">;

export const MATERIAL_TYPES: Record<string, { label: string; icon: typeof FileText }> = {
  pdf: { label: "PDF", icon: FileDown },
  link: { label: "Link", icon: Link2 },
  video: { label: "Vídeo", icon: PlayCircle },
  text: { label: "Texto", icon: ScrollText },
  exercise: { label: "Exercício", icon: PencilRuler },
  documentation: { label: "Documentação", icon: BookMarked },
  reference: { label: "Referência", icon: FileText },
};

export function MaterialItem({ m, canOpenFiles = true, actions }: { m: Material; canOpenFiles?: boolean; actions?: React.ReactNode }) {
  const t = MATERIAL_TYPES[m.type] ?? MATERIAL_TYPES.reference;
  const Icon = t.icon;
  const openFile = async () => {
    if (!m.file_url) return;
    if (!canOpenFiles) return toast.info("Entre na sua conta para baixar arquivos.");
    const url = await getSignedUrl("course-materials", m.file_url, 600);
    if (!url) return toast.error("Não foi possível abrir o arquivo.");
    window.open(url, "_blank", "noopener,noreferrer");
  };
  return (
    <div className="flex items-start gap-3 rounded-xl border border-border bg-background-2 p-4">
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent text-cyan"><Icon className="size-4" /></span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-medium text-foreground">{m.title}</p>
          <Badge variant="muted">{t.label}</Badge>
        </div>
        {m.description && <p className="mt-1 whitespace-pre-line text-sm text-muted-foreground">{m.description}</p>}
        <div className="mt-2 flex flex-wrap gap-3 text-sm">
          {m.external_url && (
            <a href={m.external_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-cyan hover:underline">
              Abrir link <ExternalLink className="size-3.5" />
            </a>
          )}
          {m.file_url && (
            <button type="button" onClick={openFile} className="inline-flex items-center gap-1 text-cyan hover:underline">
              Baixar PDF <FileDown className="size-3.5" />
            </button>
          )}
        </div>
      </div>
      {actions}
    </div>
  );
}

/** Returns an embeddable URL for YouTube/Vimeo links, or null when embedding isn't supported. */
export function toEmbedUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtube.com")) {
      const id = u.searchParams.get("v") ?? (u.pathname.startsWith("/embed/") ? u.pathname.split("/")[2] : null);
      return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
    }
    if (u.hostname === "youtu.be") return `https://www.youtube-nocookie.com/embed/${u.pathname.slice(1)}`;
    if (u.hostname.includes("vimeo.com")) {
      const id = u.pathname.split("/").filter(Boolean).pop();
      return id && /^\d+$/.test(id) ? `https://player.vimeo.com/video/${id}` : null;
    }
  } catch {
    return null;
  }
  return null;
}
