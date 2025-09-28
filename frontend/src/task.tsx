import { useAuth } from "./auth-context";
import ContributorDashboard from "./dashboards/contributor";
import VolunteerDashboard from "./dashboards/volunteer";

export default function TaskPage() {
  const { user } = useAuth();
  if (user?.role === "contributor") {
    return <ContributorDashboard />;
  }
  return <VolunteerDashboard />;
}
