"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type UIState = {
  sidebarOpen: boolean;
  density: "cozy" | "compact" | "comfortable";
  currency: "USD" | "EUR" | "GBP";
  setSidebar: (v: boolean)=>void;
  toggleSidebar: ()=>void;
  setDensity: (d: UIState["density"])=>void;
  setCurrency: (c: UIState["currency"])=>void;
};

export const useUI = create<UIState>()(persist((set)=> ({
  sidebarOpen: true,
  density: "cozy",
  currency: "USD",
  setSidebar: (v)=> set({ sidebarOpen: v }),
  toggleSidebar: ()=> set(s=> ({ sidebarOpen: !s.sidebarOpen })),
  setDensity: (d)=> set({ density: d }),
  setCurrency: (c)=> set({ currency: c }),
}), { name: "ui-store" }));
