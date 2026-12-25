export const roleLabels = {
  admin: "Administrateur",
  patient: "Patient",
  superviseur: "Superviseur",
  agent: "Agent",
};

export const roleDescriptions = {
  admin: "Pilotez les utilisateurs, les services et les données opérationnelles.",
  patient: "Suivez vos rendez-vous, paiements et demandes de service.",
  superviseur: "Coordonnez les opérations et les interventions de votre équipe.",
  agent: "Consultez votre profil et les informations de votre espace.",
};

export const dashboardNavigationByRole = {
  patient: [
    { label: "Vue d’ensemble", target: "overview" },
    { label: "Mes rendez-vous", target: "appointments" },
    { label: "Mes paiements", target: "payments" },
    { label: "Mon profil", target: "profile" },
  ],
  agent: [
    { label: "Vue d’ensemble", target: "overview" },
    { label: "Mon profil", target: "profile" },
  ],
  superviseur: [
    { label: "Vue d’ensemble", target: "overview" },
    { label: "Mon profil", target: "profile" },
  ],
  admin: [
    { label: "Vue d’ensemble", target: "overview" },
    { label: "Utilisateurs", target: "users" },
    { label: "Services", target: "services" },
    { label: "Missions", target: "missions" },
    { label: "Contenu", target: "blog" },
    { label: "Réservations", target: "reservations" },
    { label: "Paiements", target: "payments" },
    { label: "Rapports", target: "reports" },
    { label: "Mon profil", target: "profile" },
  ],
};
