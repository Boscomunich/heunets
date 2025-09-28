import { apiClient } from "@/api-config";
import { useAuth } from "@/auth-context";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router";
import { toast } from "sonner";

export function DashboardNavbar() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await apiClient.post("/auth/logout");
    toast("You’ve been logged out");
    navigate("/login");
  };

  return (
    <nav className="w-full bg-gray-200 border-b border-border/40 px-4 py-3 flex items-center justify-between">
      <div className="text-lg font-semibold">My Dashboard</div>

      {user && (
        <div className="flex items-center gap-4">
          <div className="text-sm text-muted-foreground text-right">
            <p className="font-medium">{user.name}</p>
            <p className="text-xs capitalize">{user.role}</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleLogout}
            className="h-8"
          >
            Logout
          </Button>
        </div>
      )}
    </nav>
  );
}
