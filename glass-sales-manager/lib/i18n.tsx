"use client";
import React from "react";
type Locale = "en" | "ar";
const dictionaries: Record<Locale, Record<string,string>> = {
  en: {
    dashboard: "Dashboard",
    orders: "Orders",
    products: "Products",
    customers: "Customers",
    reports: "Reports",
    settings: "Settings",
    search: "Search…",
    new: "New",
    close: "Close",
  },
  ar: {
    dashboard: "لوحة القيادة",
    orders: "الطلبات",
    products: "المنتجات",
    customers: "العملاء",
    reports: "التقارير",
    settings: "الإعدادات",
    search: "ابحث…",
    new: "جديد",
    close: "إغلاق",
  }
};

type Ctx = {
  locale: Locale;
  dir: "ltr" | "rtl";
  t: (k: string)=>string;
  setLocale: (l: Locale)=>void;
};
export const I18nContext = React.createContext<Ctx>({
  locale: "en",
  dir: "ltr",
  t: (k)=>k,
  setLocale: ()=>{},
});

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = React.useState<Locale>(() => (typeof window !== "undefined" ? (localStorage.getItem("locale") as Locale) || "en" : "en"));
  const dir = locale === "ar" ? "rtl" : "ltr";
  React.useEffect(()=>{
    localStorage.setItem("locale", locale);
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);
  const t = React.useCallback((k:string) => dictionaries[locale][k] ?? k, [locale]);
  return <I18nContext.Provider value={{ locale, dir, t, setLocale }}>{children}</I18nContext.Provider>;
}
export function useI18n(){ return React.useContext(I18nContext); }
