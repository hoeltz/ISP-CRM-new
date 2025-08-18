import React from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import Sidebar from "../components/layout/Sidebar";
import AnalyticsOverview from "../components/dashboard/AnalyticsOverview";
import DataTable from "../components/shared/DataTable";

const Dashboard = () => {
  return (
    <TooltipProvider>
      <div className="flex h-screen bg-gray-50">
        <Sidebar />
        <main className="flex-1 overflow-auto">
          <div className="p-6">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Customer Dashboard Management
              </h1>
              <p className="text-gray-600">
                Monitor your ISP operations and customer metrics
              </p>
            </div>

            <div className="space-y-8">
              <AnalyticsOverview />

              <div className="bg-white rounded-xl border shadow-sm">
                <DataTable
                  title="Recent Customers"
                  description="Overview of your customer base with quick actions"
                />
              </div>
            </div>
          </div>
        </main>
      </div>
    </TooltipProvider>
  );
};

export default Dashboard;
