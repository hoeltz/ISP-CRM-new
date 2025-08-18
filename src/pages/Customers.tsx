import React from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import Sidebar from "../components/layout/Sidebar";
import DataTable from "../components/shared/DataTable";

const Customers = () => {
  const customersData = [
    {
      id: "1",
      name: "John Doe",
      email: "john@example.com",
      phone: "+62 812 3456 7890",
      status: "Active",
      plan: "Premium Fiber 100Mbps",
      amount: "Rp 450.000",
      joinDate: "2024-01-15",
      address: "Jl. Sudirman No. 123, Jakarta",
      lastPayment: "2024-03-01",
    },
    {
      id: "2",
      name: "Jane Smith",
      email: "jane@example.com",
      phone: "+62 812 3456 7891",
      status: "Active",
      plan: "Standard Fiber 50Mbps",
      amount: "Rp 350.000",
      joinDate: "2024-02-20",
      address: "Jl. Thamrin No. 456, Jakarta",
      lastPayment: "2024-03-05",
    },
    {
      id: "3",
      name: "Bob Johnson",
      email: "bob@example.com",
      phone: "+62 812 3456 7892",
      status: "Suspended",
      plan: "Basic Fiber 25Mbps",
      amount: "Rp 250.000",
      joinDate: "2024-03-10",
      address: "Jl. Gatot Subroto No. 789, Jakarta",
      lastPayment: "2024-01-15",
    },
  ];

  const customersColumns = [
    { id: "name", header: "Customer Name", accessorKey: "name" },
    { id: "email", header: "Email", accessorKey: "email" },
    { id: "phone", header: "Phone", accessorKey: "phone" },
    {
      id: "status",
      header: "Status",
      accessorKey: "status",
      cell: (value: string) => {
        const color =
          value === "Active"
            ? "bg-green-100 text-green-800"
            : value === "Suspended"
              ? "bg-red-100 text-red-800"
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
    { id: "plan", header: "Current Plan", accessorKey: "plan" },
    { id: "amount", header: "Monthly Fee", accessorKey: "amount" },
    { id: "joinDate", header: "Join Date", accessorKey: "joinDate" },
    { id: "lastPayment", header: "Last Payment", accessorKey: "lastPayment" },
  ];

  return (
    <TooltipProvider>
      <div className="flex h-screen bg-gray-50">
        <Sidebar />
        <main className="flex-1 overflow-auto">
          <div className="p-6">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Customer Management
              </h1>
              <p className="text-gray-600">
                Manage existing customers and their subscriptions
              </p>
            </div>

            <div className="space-y-8">
              <div className="bg-white rounded-xl border shadow-sm">
                <DataTable
                  data={customersData}
                  columns={customersColumns}
                  title="Active Customers"
                  description="Manage customer accounts and subscriptions"
                />
              </div>
            </div>
          </div>
        </main>
      </div>
    </TooltipProvider>
  );
};

export default Customers;
