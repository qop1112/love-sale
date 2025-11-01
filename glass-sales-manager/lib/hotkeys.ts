"use client";
import * as React from "react";
import { useRouter, usePathname } from "next/navigation";

export function useHotkeys(opts: {
  openSearch: ()=>void;
  closeAll: ()=>void;
  newAction: ()=>void;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [gPressed, setGPressed] = React.useState<number | null>(null);
  React.useEffect(()=>{
    function onKeyDown(e: KeyboardEvent){
      if ((e.target as HTMLElement)?.tagName === "INPUT" || (e.target as HTMLElement)?.tagName === "TEXTAREA" || (e.target as HTMLElement)?.getAttribute("role")==="textbox") {
        if (e.key === "/" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); opts.openSearch(); }
        return;
      }
      if (e.key === "/") { e.preventDefault(); opts.openSearch(); }
      if (e.key.toLowerCase() === "g") { setGPressed(Date.now()); return; }
      if (gPressed && Date.now() - gPressed < 1000) {
        const k = e.key.toLowerCase();
        if (k === "d") router.push("/");
        if (k === "o") router.push("/orders");
        if (k === "p") router.push("/products");
        if (k === "c") router.push("/customers");
        if (k === "r") router.push("/reports");
        setGPressed(null);
      }
      if (e.key.toLowerCase() === "n") { e.preventDefault(); opts.newAction(); }
      if (e.key === "Escape") { opts.closeAll(); }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [gPressed, pathname]);
}
