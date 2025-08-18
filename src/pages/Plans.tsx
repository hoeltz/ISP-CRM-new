import React from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import Sidebar from "../components/layout/Sidebar";
import DataTable from "../components/shared/DataTable";

const Plans = () => {
  const plansData = [
    {
      id: "1",
      planName: "Basic Fiber 25Mbps",
      speed: "25 Mbps",
      price: "Rp 250.000",
      dataLimit: "Unlimited",
      status: "Active",
      subscribers: "156",
      description: "Entry-level fiber internet for home use",
      createdDate: "2024-01-01",
    },
    {
      id: "2",
      planName: "Standard Fiber 50Mbps",
      speed: "50 Mbps",
      price: "Rp 350.000",
      dataLimit: "Unlimited",
      status: "Active",
      subscribers: "289",
      description: "Standard fiber internet for families",
      createdDate: "2024-01-01",
    },
    {
      id: "3",
      planName: "Premium Fiber 100Mbps",
      speed: "100 Mbps",
      price: "Rp 450.000",
      dataLimit: "Unlimited",
      status: "Active",
      subscribers: "198",
      description: "High-speed fiber for power users",
      createdDate: "2024-01-01",
    },
    {
      id: "4",
      planName: "Business Fiber 200Mbps",
      speed: "200 Mbps",
      price: "Rp 750.000",
      dataLimit: "Unlimited",
      status: "Active",
      subscribers: "45",
      description: "Enterprise-grade fiber for businesses",
      createdDate: "2024-02-01",
    },
  ];

  const plansColumns = [
    { id: "planName", header: "Plan Name", accessorKey: "planName" },
    { id: "speed", header: "Speed", accessorKey: "speed" },
    { id: "price", header: "Monthly Price", accessorKey: "price" },
    { id: "dataLimit", header: "Data Limit", accessorKey: "dataLimit" },
    {
      id: "status",
      header: "Status",
      accessorKey: "status",
      cell: (value: string) => {
        const color =
          value === "Active"
            ? "bg-green-100 text-green-800"
            : value === "Inactive"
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
    { id: "subscribers", header: "Subscribers", accessorKey: "subscribers" },
    { id: "description", header: "Description", accessorKey: "description" },
    { id: "createdDate", header: "Created Date", accessorKey: "createdDate" },
  ];

  return (
    <TooltipProvider>
      <div className="flex h-screen bg-gray-50">
        <Sidebar />
        <main className="flex-1 overflow-auto">
          <div className="p-6">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Plans & Subscriptions
              </h1>
              <p className="text-gray-600">
                Manage internet plans and customer subscriptions
              </p>
            </div>

            <div className="space-y-8">
              <div className="bg-white rounded-xl border shadow-sm">
                <DataTable
                  data={plansData}
                  columns={plansColumns}
                  title="Internet Plans"
                  description="Manage available internet plans and pricing"
                />
              </div>
            </div>
          </div>
        </main>
      </div>
    </TooltipProvider>
  );
};

export default Plans;
