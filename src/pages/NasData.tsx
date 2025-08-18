import React from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import Sidebar from "../components/layout/Sidebar";
import DataTable from "../components/shared/DataTable";

const NasData = () => {
  const nasData = [
    {
      id: "1",
      nasName: "NAS-JKT-01",
      ipAddress: "192.168.1.10",
      location: "Jakarta Pusat",
      status: "Online",
      connectedUsers: "245",
      maxUsers: "500",
      uptime: "99.8%",
      lastUpdate: "2024-03-15 10:30",
    },
    {
      id: "2",
      nasName: "NAS-JKT-02",
      ipAddress: "192.168.1.11",
      location: "Jakarta Selatan",
      status: "Online",
      connectedUsers: "189",
      maxUsers: "300",
      uptime: "99.5%",
      lastUpdate: "2024-03-15 10:28",
    },
    {
      id: "3",
      nasName: "NAS-JKT-03",
      ipAddress: "192.168.1.12",
      location: "Jakarta Utara",
      status: "Maintenance",
      connectedUsers: "0",
      maxUsers: "400",
      uptime: "95.2%",
      lastUpdate: "2024-03-15 08:15",
    },
  ];

  const nasColumns = [
    { id: "nasName", header: "NAS Name", accessorKey: "nasName" },
    { id: "ipAddress", header: "IP Address", accessorKey: "ipAddress" },
    { id: "location", header: "Location", accessorKey: "location" },
    {
      id: "status",
      header: "Status",
      accessorKey: "status",
      cell: (value: string) => {
        const color =
          value === "Online"
            ? "bg-green-100 text-green-800"
            : value === "Offline"
              ? "bg-red-100 text-red-800"
              : "bg-yellow-100 text-yellow-800";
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
      id: "connectedUsers",
      header: "Connected Users",
      accessorKey: "connectedUsers",
    },
    { id: "maxUsers", header: "Max Users", accessorKey: "maxUsers" },
    { id: "uptime", header: "Uptime", accessorKey: "uptime" },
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
                NAS Data Management
              </h1>
              <p className="text-gray-600">
                Monitor and manage Network Access Server infrastructure
              </p>
            </div>

            <div className="space-y-8">
              <div className="bg-white rounded-xl border shadow-sm">
                <DataTable
                  data={nasData}
                  columns={nasColumns}
                  title="NAS Infrastructure"
                  description="Network Access Server status and monitoring"
                />
              </div>
            </div>
          </div>
        </main>
      </div>
    </TooltipProvider>
  );
};

export default NasData;
