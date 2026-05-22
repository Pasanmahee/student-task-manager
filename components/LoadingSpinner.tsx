import { Loader2 } from "lucide-react";

export function LoadingSpinner({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="card flex min-h-[220px] flex-col items-center justify-center gap-3 border-blue-100 bg-blue-50/60 p-8 text-center text-blue-800">
      <Loader2 className="h-8 w-8 animate-spin" aria-hidden="true" />
      <p className="text-sm font-semibold">{label}</p>
    </div>
  );
}
