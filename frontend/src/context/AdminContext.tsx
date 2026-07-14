import React, { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { Product } from "../pages/admin/AdminProducts";

export interface Order {
  id: string;
  customerName: string;
  date: string;
  total: number;
  status: "Pending" | "Processing" | "Delivered" | "Cancelled";
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  totalOrders: number;
  totalSpent: number;
  joinDate: string;
}

interface AdminContextType {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  customers: Customer[];
  setCustomers: React.Dispatch<React.SetStateAction<Customer[]>>;
}

const INITIAL_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Classic Red Roses",
    category: "Bouquets",
    price: 45.0,
    stock: 24,
    description: "A beautiful arrangement of fresh red roses.",
    images: ["https://images.unsplash.com/photo-1562690868-60bbe7293e94?q=80&w=200&auto=format&fit=crop"],
  },
  {
    id: "2",
    name: "White Peonies",
    category: "Arrangements",
    price: 65.0,
    stock: 12,
    description: "Elegant white peonies in a glass vase.",
    images: ["https://images.unsplash.com/photo-1563241527-3004b7be0ffd?q=80&w=200&auto=format&fit=crop"],
  },
];

const INITIAL_ORDERS: Order[] = [
  { id: "ORD-001", customerName: "Eleanor Shellstrop", date: "2023-10-24", total: 110.0, status: "Delivered" },
  { id: "ORD-002", customerName: "Chidi Anagonye", date: "2023-10-25", total: 45.0, status: "Processing" },
  { id: "ORD-003", customerName: "Tahani Al-Jamil", date: "2023-10-26", total: 250.0, status: "Pending" },
  { id: "ORD-004", customerName: "Jason Mendoza", date: "2023-10-26", total: 65.0, status: "Pending" },
];

const INITIAL_CUSTOMERS: Customer[] = [
  { id: "CUST-01", name: "Eleanor Shellstrop", email: "eleanor@example.com", totalOrders: 5, totalSpent: 450.0, joinDate: "2023-01-15" },
  { id: "CUST-02", name: "Chidi Anagonye", email: "chidi@example.com", totalOrders: 2, totalSpent: 90.0, joinDate: "2023-03-22" },
  { id: "CUST-03", name: "Tahani Al-Jamil", email: "tahani@example.com", totalOrders: 12, totalSpent: 2150.0, joinDate: "2022-11-05" },
];

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);

  return (
    <AdminContext.Provider
      value={{
        products,
        setProducts,
        orders,
        setOrders,
        customers,
        setCustomers,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error("useAdmin must be used within an AdminProvider");
  }
  return context;
}
