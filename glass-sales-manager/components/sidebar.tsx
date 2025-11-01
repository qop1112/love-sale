"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUI } from "@/store/ui";
import { Brand } from "./brand";
import { cn } from "@/lib/cn";
import { LayoutDashboard, ShoppingCart, Package, Users, BarChart2, Settings } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const NAV = [
  { href: "/", labelKey: "dashboard", icon: LayoutDashboard },
  { href: "/orders", labelKey: "orders", icon: ShoppingCart },
  { href: "/products", labelKey: "products", icon: Package },
  { href: "/customers", labelKey: "customers", icon: Users },
  { href: "/reports", labelKey: "reports", icon: BarChart2 },
  { href: "/settings", labelKey: "settings", icon: Settings },
];

export function Sidebar(){
  const pathname = usePathname();
  const { sidebarOpen } = useUI();
  const { t } = useI18n();
  return (
    <aside aria-label="Sidebar" className={cn("glass p-3 mr-4 sticky top-4 h-[calc(100vh-2rem)] w-[250px] transition-[width] duration-200", sidebarOpen ? "w-[250px]" : "w-[72px]")}>
      <div className="flex items-center justify-between px-2 py-1">
        <Brand collapsed={!sidebarOpen} />
      </div>
      <nav className="mt-4">
        <ul className="space-y-1">
          {NAV.map(({ href, labelKey, icon: Icon })=>{
            const active = pathname === href;
            return (
              <li key={href}>
                <Link href={href} className={cn("flex items-center gap-3 rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-white/40", active ? "bg-white/10" : "hover:bg-white/5")}>
                  <Icon className="size-4 shrink-0" aria-hidden />
                  <span className={cn("truncate", !sidebarOpen && "sr-only")}>{t(labelKey)}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  )
}
