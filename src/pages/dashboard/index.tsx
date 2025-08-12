import React from "react";
import Dashboard from "@/components/dashboard/dashboard";
import WeeklyStats from "@/components/dashboard/weekly-stats";
import CalendarView from "@/components/dashboard/calendar-view";
import FullExportButton from "@/components/dashboard/full-export-button";

// Enhanced dashboard page with new weekly stats and calendar features
export default function DashboardPage() {
  return (
    <div className="py-6">
      <div className="container mx-auto flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Trading Dashboard</h1>
        <div className="flex space-x-2">
          <FullExportButton />
        </div>
      </div>
      <Dashboard />
    </div>
  );
}