import React from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import Sidebar from "../components/layout/Sidebar";
import DataTable from "../components/shared/DataTable";

const UserData = () => {
  const userData = [
    {
      id: "1",
      username: "john.doe",
      fullName: "John Doe",
      email: "john@example.com",
      status: "Active",
      plan: "Premium",
      dataUsage: "45.2 GB",
      dataLimit: "100 GB",
      lastLogin: "2024-03-15 09:30",
      ipAddress: "192.168.100.15",
    },
    {
      id: "2",
      username: "jane.smith",
      fullName: "Jane Smith",
      email: "jane@example.com",
      status: "Active",
      plan: "Standard",
      dataUsage: "28.7 GB",
      dataLimit: "50 GB",
      lastLogin: "2024-03-15 08:45",
      ipAddress: "192.168.100.22",
    },
    {
      id: "3",
      username: "bob.johnson",
      fullName: "Bob Johnson",
      email: "bob@example.com",
      status: "Suspended",
      plan: "Basic",
      dataUsage: "15.3 GB",
      dataLimit: "25 GB",
      lastLogin: "2024-03-10 14:20",
      ipAddress: "N/A",
    },
  ];

  const userColumns = [
    { id: "username", header: "Username", accessorKey: "username" },
    { id: "fullName", header: "Full Name", accessorKey: "fullName" },
    { id: "email", header: "Email", accessorKey: "email" },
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
    { id: "plan", header: "Plan", accessorKey: "plan" },
    { id: "dataUsage", header: "Data Usage", accessorKey: "dataUsage" },
    { id: "dataLimit", header: "Data Limit", accessorKey: "dataLimit" },
    { id: "lastLogin", header: "Last Login", accessorKey: "lastLogin" },
    { id: "ipAddress", header: "IP Address", accessorKey: "ipAddress" },
  ];

  return (
    <TooltipProvider>
      <div className="flex h-screen bg-gray-50">
        <Sidebar />
        <main className="flex-1 overflow-auto">
          <div className="p-6">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                User Data Management
              </h1>
              <p className="text-gray-600">
                Monitor user accounts, data usage, and access control
              </p>
            </div>

            <div className="space-y-8">
              <div className="bg-white rounded-xl border shadow-sm">
                <DataTable
                  data={userData}
                  columns={userColumns}
                  title="User Accounts"
                  description="Manage user accounts and monitor data usage"
                />
              </div>
            </div>
          </div>
        </main>
      </div>
    </TooltipProvider>
  );
};

export default UserData;
