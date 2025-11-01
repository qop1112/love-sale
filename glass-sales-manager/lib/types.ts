export type OrderStatus = "Pending" | "Processing" | "Shipped" | "Delivered" | "Cancelled";
export type SalesChannel = "Web" | "Store" | "Marketplace";

export interface Order {
  id: string;
  orderNo: string;
  date: string; // ISO
  customerId: string;
  customerName: string;
  status: OrderStatus;
  channel: SalesChannel;
  itemCount: number;
  subtotal: number;
  tax: number;
  total: number;
  currency: "USD" | "EUR" | "GBP";
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  price: number;
  currency: "USD" | "EUR" | "GBP";
  stock: number;
  reorderPoint: number;
  status: "Active" | "Draft" | "Discontinued";
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  lifetimeValue: number;
  lastOrderDate: string; // ISO
  totalOrders: number;
  notes?: string;
}

export interface KPI {
  label: string;
  value: string | number;
  delta?: number;
}

export type Density = "cozy" | "compact" | "comfortable";
