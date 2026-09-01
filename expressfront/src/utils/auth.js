import { jwtDecode } from "jwt-decode";

export function getUserFromToken() {
  const token = sessionStorage.getItem("token");

  if (!token) {
    return null;
  }

  try {
    return jwtDecode(token);
  } catch (error) {
    console.error("Token invalide");
    return null;
  }
}
