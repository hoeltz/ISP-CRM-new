import React from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import Sidebar from "../components/layout/Sidebar";
import DataTable from "../components/shared/DataTable";

const Invoices = () => {
  const invoicesData = [
    {
      id: "INV-2024-001",
      customerName: "John Doe",
      email: "john@example.com",
      amount: "Rp 450.000",
      status: "Paid",
      dueDate: "2024-03-15",
      paidDate: "2024-03-10",
      plan: "Premium Fiber 100Mbps",
      invoiceDate: "2024-02-15",
    },
    {
      id: "INV-2024-002",
      customerName: "Jane Smith",
      email: "jane@example.com",
      amount: "Rp 350.000",
      status: "Paid",
      dueDate: "2024-03-20",
      paidDate: "2024-03-18",
      plan: "Standard Fiber 50Mbps",
      invoiceDate: "2024-02-20",
    },
    {
      id: "INV-2024-003",
      customerName: "Bob Johnson",
      email: "bob@example.com",
      amount: "Rp 250.000",
      status: "Overdue",
      dueDate: "2024-03-10",
      paidDate: "-",
      plan: "Basic Fiber 25Mbps",
      invoiceDate: "2024-02-10",
    },
    {
      id: "INV-2024-004",
      customerName: "Alice Brown",
      email: "alice@example.com",
      amount: "Rp 450.000",
      status: "Pending",
      dueDate: "2024-03-25",
      paidDate: "-",
      plan: "Premium Fiber 100Mbps",
      invoiceDate: "2024-02-25",
    },
  ];

  const invoicesColumns = [
    { id: "id", header: "Invoice ID", accessorKey: "id" },
    { id: "customerName", header: "Customer", accessorKey: "customerName" },
    { id: "email", header: "Email", accessorKey: "email" },
    { id: "plan", header: "Plan", accessorKey: "plan" },
    { id: "amount", header: "Amount", accessorKey: "amount" },
    {
      id: "status",
      header: "Status",
      accessorKey: "status",
      cell: (value: string) => {
        const color =
          value === "Paid"
            ? "bg-green-100 text-green-800"
            : value === "Overdue"
              ? "bg-red-100 text-red-800"
              : value === "Pending"
                ? "bg-yellow-100 text-yellow-800"
                : "bg-gray-100 text-gray-800";
        return (
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${color}`}
          >
            {value}
          </span>
        );
      },
    },
    { id: "invoiceDate", header: "Invoice Date", accessorKey: "invoiceDate" },
    { id: "dueDate", header: "Due Date", accessorKey: "dueDate" },
    { id: "paidDate", header: "Paid Date", accessorKey: "paidDate" },
  ];

  return (
    <TooltipProvider>
      <div className="flex h-screen bg-gray-50">
        <Sidebar />
        <main className="flex-1 overflow-auto">
          <div className="p-6">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Invoice Management
              </h1>
              <p className="text-gray-600">
                Track and manage customer invoices and payments
              </p>
            </div>

            <div className="space-y-8">
              <div className="bg-white rounded-xl border shadow-sm">
                <DataTable
                  data={invoicesData}
                  columns={invoicesColumns}
                  title="Customer Invoices"
                  description="Manage billing and payment tracking"
                />
              </div>
            </div>
          </div>
        </main>
      </div>
    </TooltipProvider>
  );
};

export default Invoices;
