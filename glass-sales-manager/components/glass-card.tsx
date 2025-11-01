import { cn } from "@/lib/cn";
import * as React from "react";
export function GlassCard({ children, className, as: Tag = "div", ...props } : React.ComponentPropsWithoutRef<"div"> & { as?: any }){
  return <Tag className={cn("card", className)} {...props}>{children}</Tag>;
}
