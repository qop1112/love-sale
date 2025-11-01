import { cn } from "@/lib/cn";
export function Brand({ collapsed = false }: { collapsed?: boolean }){
  return (
    <div className={cn("flex items-center gap-2 font-semibold tracking-wide")}>
      <div aria-hidden className="size-6 rounded-md bg-white/10 ring-1 ring-white/20"></div>
      {!collapsed && <span>Glass Sales</span>}
    </div>
  );
}
