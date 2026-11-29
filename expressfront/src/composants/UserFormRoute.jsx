import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { roleHomePath } from "../utils/auth";
import Ajoutpatient from "./Ajoutpatient";
import RequireAuth from "./RequireAuth";

export default function UserFormRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();
  const isEditing = new URLSearchParams(location.search).has("userId");

  if (loading) return <p className="p-8 text-center">Vérification de la session...</p>;
  if (!user && isEditing) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  if (user && !isEditing && user.role?.toLowerCase() !== "admin") {
    return <Navigate to={roleHomePath(user.role)} replace />;
  }
  if (isEditing) {
    return (
      <RequireAuth roles={["admin", "patient"]}>
        <Ajoutpatient />
      </RequireAuth>
    );
  }
  return <Ajoutpatient />;
}
