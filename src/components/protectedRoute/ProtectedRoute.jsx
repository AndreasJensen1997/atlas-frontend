// ===== IMPORTS =====
import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute() {

    // ===== DERIVED VALUES =====
    const token = localStorage.getItem("token");

    // ===== RENDER =====
    if (!token) {
        return <Navigate to="/login" replace />;
    }
    return <Outlet />;
}

export default ProtectedRoute;
