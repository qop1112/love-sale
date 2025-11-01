"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import ordersData from "@/data/orders.json";
import productsData from "@/data/products.json";
import customersData from "@/data/customers.json";
import type { Order, Product, Customer } from "@/lib/types";

type DataState = {
  orders: Order[];
  products: Product[];
  customers: Customer[];
  upsertOrder: (o: Order)=>void;
  upsertProduct: (p: Product)=>void;
  upsertCustomer: (c: Customer)=>void;
  removeOrders: (ids: string[])=>void;
};

export const useData = create<DataState>()(persist((set, get)=> ({
  orders: ordersData as Order[],
  products: productsData as Product[],
  customers: customersData as Customer[],
  upsertOrder: (o) => set((s)=>{
    const idx = s.orders.findIndex(i=>i.id===o.id);
    if (idx>=0) s.orders[idx]=o; else s.orders.unshift(o);
    return { orders: [...s.orders] };
  }),
  upsertProduct: (p)=> set((s)=>{
    const idx = s.products.findIndex(i=>i.id===p.id);
    if (idx>=0) s.products[idx]=p; else s.products.unshift(p);
    return { products: [...s.products] };
  }),
  upsertCustomer: (c)=> set((s)=>{
    const idx = s.customers.findIndex(i=>i.id===c.id);
    if (idx>=0) s.customers[idx]=c; else s.customers.unshift(c);
    return { customers: [...s.customers] };
  }),
  removeOrders: (ids)=> set((s)=> ({ orders: s.orders.filter(o=>!ids.includes(o.id)) })),
}), { name: "data-store" }));
