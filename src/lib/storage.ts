import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export type Bucket = "course-covers" | "course-materials" | "user-media";

const cache = new Map<string, { url: string; exp: number }>();

export async function getSignedUrl(bucket: Bucket, path: string, seconds = 3600) {
  const key = `${bucket}/${path}`;
  const hit = cache.get(key);
  if (hit && hit.exp > Date.now()) return hit.url;
  const { data, error } = await supabase.storage.from(bucket).createSignedUrl(path, seconds);
  if (error || !data) return null;
  cache.set(key, { url: data.signedUrl, exp: Date.now() + (seconds - 60) * 1000 });
  return data.signedUrl;
}

/** Resolves a stored value into a displayable URL. Values starting with http are used as-is. */
export function useStorageUrl(bucket: Bucket, value: string | null | undefined) {
  const [url, setUrl] = useState<string | null>(value && /^https?:\/\//.test(value) ? value : null);
  useEffect(() => {
    let alive = true;
    if (!value) return setUrl(null);
    if (/^https?:\/\//.test(value)) return setUrl(value);
    getSignedUrl(bucket, value).then((u) => alive && setUrl(u));
    return () => {
      alive = false;
    };
  }, [bucket, value]);
  return url;
}

const IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp"];

export function validateFile(file: File, kind: "image" | "pdf") {
  if (kind === "image") {
    if (!IMAGE_TYPES.includes(file.type)) return "Envie uma imagem PNG, JPG ou WEBP.";
    if (file.size > 5 * 1024 * 1024) return "A imagem deve ter no máximo 5 MB.";
  } else {
    if (file.type !== "application/pdf") return "Envie um arquivo PDF.";
    if (file.size > 20 * 1024 * 1024) return "O PDF deve ter no máximo 20 MB.";
  }
  return null;
}

export async function uploadFile(bucket: Bucket, userId: string, file: File) {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "bin";
  const path = `${userId}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from(bucket).upload(path, file, { contentType: file.type, upsert: false });
  if (error) throw error;
  return path;
}
