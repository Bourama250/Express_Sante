import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { roleHomePath } from "../model/roles";

export default function OAuthSuccess() {
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    navigate(user ? roleHomePath(user.role) : "/login", { replace: true });
  }, [navigate, user]);

  return <h2>Connexion Google en cours...</h2>;
}
