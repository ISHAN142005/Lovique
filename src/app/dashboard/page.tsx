import React from "react";
import { CreatorDashboardClient } from "@/components/dashboard/CreatorDashboardClient";

export const metadata = {
  title: "Creator Dashboard",
  description: "Manage your LOVIQUE drafts, published digital gifts, privacy locks, and shareable links.",
};

export default function DashboardPage() {
  return <CreatorDashboardClient />;
}
