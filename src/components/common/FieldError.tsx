export function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return <p role="alert" className="text-xs font-medium text-destructive">{msg}</p>;
}
