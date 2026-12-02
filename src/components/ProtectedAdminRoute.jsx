import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedAdminRoute() {
  const isAdminLoggedIn = localStorage.getItem("adminLoggedIn") === "true";

  return isAdminLoggedIn ? <Outlet /> : <Navigate to="/admin/login" replace />;
}
