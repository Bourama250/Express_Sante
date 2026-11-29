import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { normalizeRole, roleHomePath } from "../utils/auth";

export default function RequireAuth({ roles, children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <p className="p-8 text-center">Vérification de la session...</p>;
  }
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  if (roles && !roles.includes(normalizeRole(user.role))) {
    return <Navigate to={roleHomePath(user.role)} replace />;
  }
  return children;
}
