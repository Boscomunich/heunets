import { Navigate, Outlet } from "react-router";
import { useAuth } from "./auth-context";
import { DashboardNavbar } from "./dashboards/navbar";

export default function Layout() {
  const { user, loading } = useAuth();

  if (!user && !loading) {
    return <Navigate to="login" />;
  }

  return (
    <div>
      <DashboardNavbar />
      <Outlet />
    </div>
  );
}
