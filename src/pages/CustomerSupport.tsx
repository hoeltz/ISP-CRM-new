import React from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import Sidebar from "../components/layout/Sidebar";
import DataTable from "../components/shared/DataTable";

const CustomerSupport = () => {
  const supportData = [
    {
      id: "TKT-2024-001",
      customerName: "John Doe",
      email: "john@example.com",
      subject: "Internet Connection Issues",
      priority: "High",
      status: "In Progress",
      assignedTo: "Tech Support Team",
      createdDate: "2024-03-15",
      lastUpdate: "2024-03-15 14:30",
      category: "Technical",
    },
    {
      id: "TKT-2024-002",
      customerName: "Jane Smith",
      email: "jane@example.com",
      subject: "Billing Inquiry",
      priority: "Medium",
      status: "Resolved",
      assignedTo: "Billing Department",
      createdDate: "2024-03-14",
      lastUpdate: "2024-03-14 16:45",
      category: "Billing",
    },
    {
      id: "TKT-2024-003",
      customerName: "Bob Johnson",
      email: "bob@example.com",
      subject: "Speed Upgrade Request",
      priority: "Low",
      status: "Open",
      assignedTo: "Sales Team",
      createdDate: "2024-03-13",
      lastUpdate: "2024-03-13 10:15",
      category: "Sales",
    },
    {
      id: "TKT-2024-004",
      customerName: "Alice Brown",
      email: "alice@example.com",
      subject: "Equipment Replacement",
      priority: "High",
      status: "Closed",
      assignedTo: "Field Service",
      createdDate: "2024-03-12",
      lastUpdate: "2024-03-14 09:30",
      category: "Technical",
    },
  ];

  const supportColumns = [
    { id: "id", header: "Ticket ID", accessorKey: "id" },
    { id: "customerName", header: "Customer", accessorKey: "customerName" },
    { id: "subject", header: "Subject", accessorKey: "subject" },
    {
      id: "priority",
      header: "Priority",
      accessorKey: "priority",
      cell: (value: string) => {
        const color =
          value === "High"
            ? "bg-red-100 text-red-800"
            : value === "Medium"
              ? "bg-yellow-100 text-yellow-800"
              : "bg-green-100 text-green-800";
        return (
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${color}`}
          >
            {value}
          </span>
        );
      },
    },
    {
      id: "status",
      header: "Status",
      accessorKey: "status",
      cell: (value: string) => {
        const color =
          value === "Open"
            ? "bg-blue-100 text-blue-800"
            : value === "In Progress"
              ? "bg-yellow-100 text-yellow-800"
              : value === "Resolved"
                ? "bg-green-100 text-green-800"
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
    { id: "category", header: "Category", accessorKey: "category" },
    { id: "assignedTo", header: "Assigned To", accessorKey: "assignedTo" },
    { id: "createdDate", header: "Created Date", accessorKey: "createdDate" },
    { id: "lastUpdate", header: "Last Update", accessorKey: "lastUpdate" },
  ];

  return (
    <TooltipProvider>
      <div className="flex h-screen bg-gray-50">
        <Sidebar />
        <main className="flex-1 overflow-auto">
          <div className="p-6">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Customer Support
              </h1>
              <p className="text-gray-600">
                Manage customer support tickets and service requests
              </p>
            </div>

            <div className="space-y-8">
              <div className="bg-white rounded-xl border shadow-sm">
                <DataTable
                  data={supportData}
                  columns={supportColumns}
                  title="Support Tickets"
                  description="Track and manage customer support requests"
                />
              </div>
            </div>
          </div>
        </main>
      </div>
    </TooltipProvider>
  );
};

export default CustomerSupport;
