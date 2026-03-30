import { Outlet } from "react-router-dom";
import { DashboardLayout } from "@/components/layout";

export default function RootLayout() {
  return (
    <DashboardLayout>
      <Outlet />
    </DashboardLayout>
  );
}
