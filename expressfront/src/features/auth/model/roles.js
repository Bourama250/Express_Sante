const validRoles = new Set(["patient", "admin", "superviseur", "agent"]);

export function normalizeRole(role) {
  const normalized = String(role ?? "")
    .trim()
    .toLowerCase()
    .replace(/^role_/, "");
  return validRoles.has(normalized) ? normalized : null;
}

export function roleHomePath(role) {
  const paths = {
    patient: "/patient",
    admin: "/admin",
    superviseur: "/sup",
    agent: "/agentsante",
  };
  return paths[normalizeRole(role)] ?? "/";
}
