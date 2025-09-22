import { NavbarDash } from "@/components/navbarDashboard";
import { useAuthStore } from "@/store/store";
import { Navigate, Outlet } from "react-router-dom";

function Dhashboard() {
  const { user } = useAuthStore();

  if (user === null) {
    return (
      <Navigate to={`/auth/landing?returnTo=${location.pathname}`} replace={true} />
    );
  }
  return (
    <div>
      <NavbarDash/>
      <Outlet />
    </div>
  );
}

export default Dhashboard;