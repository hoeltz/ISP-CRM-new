import React from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import Sidebar from "../components/layout/Sidebar";
import DataTable from "../components/shared/DataTable";

const Suspects = () => {
  const suspectsData = [
    {
      id: "1",
      name: "David Wilson",
      email: "david.wilson@email.com",
      phone: "+62 812 3456 7894",
      status: "New Lead",
      source: "Website Form",
      interest: "Home Internet",
      contactDate: "2024-03-16",
      address: "Jl. Kemang No. 89, Jakarta",
      notes: "Interested in fiber internet package",
    },
    {
      id: "2",
      name: "Maria Garcia",
      email: "maria.garcia@email.com",
      phone: "+62 812 3456 7895",
      status: "Contacted",
      source: "Social Media",
      interest: "Business Internet",
      contactDate: "2024-03-15",
      address: "Jl. Senayan No. 45, Jakarta",
      notes: "Small business owner looking for reliable connection",
    },
    {
      id: "3",
      name: "Robert Kim",
      email: "robert.kim@email.com",
      phone: "+62 812 3456 7896",
      status: "Follow Up",
      source: "Referral",
      interest: "Premium Package",
      contactDate: "2024-03-14",
      address: "Jl. Menteng No. 67, Jakarta",
      notes: "Referred by existing customer",
    },
  ];

  const suspectsColumns = [
    { id: "name", header: "Name", accessorKey: "name" },
    { id: "email", header: "Email", accessorKey: "email" },
    { id: "phone", header: "Phone", accessorKey: "phone" },
    {
      id: "status",
      header: "Status",
      accessorKey: "status",
      cell: (value: string) => {
        const color =
          value === "New Lead"
            ? "bg-blue-100 text-blue-800"
            : value === "Contacted"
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
    { id: "source", header: "Source", accessorKey: "source" },
    { id: "interest", header: "Interest", accessorKey: "interest" },
    { id: "contactDate", header: "Contact Date", accessorKey: "contactDate" },
    { id: "notes", header: "Notes", accessorKey: "notes" },
  ];

  return (
    <TooltipProvider>
      <div className="flex h-screen bg-gray-50">
        <Sidebar />
        <main className="flex-1 overflow-auto">
          <div className="p-6">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Suspects Management
              </h1>
              <p className="text-gray-600">
                Track and manage potential customers and leads
              </p>
            </div>

            <div className="space-y-8">
              <div className="bg-white rounded-xl border shadow-sm">
                <DataTable
                  data={suspectsData}
                  columns={suspectsColumns}
                  title="Suspects List"
                  description="Potential customers and leads requiring follow-up"
                />
              </div>
            </div>
          </div>
        </main>
      </div>
    </TooltipProvider>
  );
};

export default Suspects;
