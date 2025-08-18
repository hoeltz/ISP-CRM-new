import React from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import Sidebar from "../components/layout/Sidebar";
import DataTable from "../components/shared/DataTable";

const SalesProspects = () => {
  const prospectsData = [
    {
      id: "1",
      name: "Sarah Johnson",
      email: "sarah.johnson@email.com",
      phone: "+62 812 3456 7891",
      status: "Hot Lead",
      plan: "Premium",
      amount: "Rp 450.000",
      contactDate: "2024-03-15",
      address: "Jl. Thamrin No. 45, Jakarta",
      source: "Website",
    },
    {
      id: "2",
      name: "Michael Chen",
      email: "michael.chen@email.com",
      phone: "+62 812 3456 7892",
      status: "Warm Lead",
      plan: "Standard",
      amount: "Rp 350.000",
      contactDate: "2024-03-14",
      address: "Jl. Sudirman No. 78, Jakarta",
      source: "Referral",
    },
    {
      id: "3",
      name: "Lisa Wong",
      email: "lisa.wong@email.com",
      phone: "+62 812 3456 7893",
      status: "Cold Lead",
      plan: "Basic",
      amount: "Rp 250.000",
      contactDate: "2024-03-13",
      address: "Jl. Gatot Subroto No. 12, Jakarta",
      source: "Social Media",
    },
  ];

  const prospectsColumns = [
    { id: "name", header: "Name", accessorKey: "name" },
    { id: "email", header: "Email", accessorKey: "email" },
    { id: "phone", header: "Phone", accessorKey: "phone" },
    {
      id: "status",
      header: "Status",
      accessorKey: "status",
      cell: (value: string) => {
        const color =
          value === "Hot Lead"
            ? "destructive"
            : value === "Warm Lead"
              ? "default"
              : "secondary";
        return (
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
              color === "destructive"
                ? "bg-red-100 text-red-800"
                : color === "default"
                  ? "bg-yellow-100 text-yellow-800"
                  : "bg-gray-100 text-gray-800"
            }`}
          >
            {value}
          </span>
        );
      },
    },
    { id: "plan", header: "Interested Plan", accessorKey: "plan" },
    { id: "source", header: "Source", accessorKey: "source" },
    { id: "contactDate", header: "Contact Date", accessorKey: "contactDate" },
  ];

  return (
    <TooltipProvider>
      <div className="flex h-screen bg-gray-50">
        <Sidebar />
        <main className="flex-1 overflow-auto">
          <div className="p-6">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Sales Prospects
              </h1>
              <p className="text-gray-600">
                Manage qualified leads and potential customers
              </p>
            </div>

            <div className="space-y-8">
              <div className="bg-white rounded-xl border shadow-sm">
                <DataTable
                  data={prospectsData}
                  columns={prospectsColumns}
                  title="Sales Prospects"
                  description="Qualified leads ready for conversion"
                />
              </div>
            </div>
          </div>
        </main>
      </div>
    </TooltipProvider>
  );
};

export default SalesProspects;
