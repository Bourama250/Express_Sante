import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminEntityDialog from "../composants/AdminEntityDialog";
import PatientBookingsPanel from "../composants/PatientBookingsPanel";
import { useAuth } from "../auth/AuthContext";
import { apiFetch } from "../utils/api";
import AdminDashboard from "./dashboard/AdminDashboard";
import DashboardShell from "./dashboard/DashboardShell";

export default function Dashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const role = user?.role?.toLowerCase() ?? "patient";
  const panelByRole = {
    admin: {
      title: "Tableau de bord Administrateur",
      accent: "bg-violet-50 text-violet-700",
      cards: [
        {
          title: "Utilisateurs",
          badge: "Live",
          text: "Vue globale sur les patients, agents et superviseurs.",
        },
        {
          title: "Services",
          badge: "Gestion",
          text: "Gestion des prestations et des contenus de service.",
        },
        {
          title: "Rendez-vous",
          badge: "Programmes",
          text: "Suivi des réservations et des horaires planifiés.",
        },
        {
          title: "Alertes",
          badge: "Urgent",
          text: "Notifications administratives et événements critiques.",
        },
      ],
    },
    patient: {
      title: "Tableau de bord Patient",
      accent: "bg-cyan-50 text-cyan-700",
      cards: [
        {
          title: "Mes rendez-vous",
          badge: "À venir",
          text: "Consultation des prochaines réservations et disponibilité.",
        },
        {
          title: "Mes services",
          badge: "Suivi",
          text: "Résumé des services réservés pour votre suivi.",
        },
        {
          title: "Historique",
          badge: "Archive",
          text: "Retrouver les anciennes demandes et visites effectuées.",
        },
        {
          title: "Réservation rapide",
          badge: "Action",
          text: "Lancement rapide d’une nouvelle demande de service.",
        },
      ],
    },
    superviseur: {
      title: "Tableau de bord Superviseur",
      accent: "bg-amber-50 text-amber-700",
      cards: [
        {
          title: "Supervision",
          badge: "Equipe",
          text: "Pilotage des performances et de la qualité d’exécution.",
        },
        {
          title: "Agents",
          badge: "Suivi",
          text: "Mise en place du contrôle et de l’organisation des agents.",
        },
        {
          title: "Planification",
          badge: "Agenda",
          text: "Analyse des plannings et des charges assignées.",
        },
        {
          title: "Signalements",
          badge: "Contrôle",
          text: "Centralisation des incidents et des alertes à traiter.",
        },
      ],
    },
    agent: {
      title: "Tableau de bord Agent",
      accent: "bg-emerald-50 text-emerald-700",
      cards: [
        {
          title: "Agenda",
          badge: "Jour",
          text: "Planning des prises en charge et des interventions à réaliser.",
        },
        {
          title: "Patients assignés",
          badge: "Liste",
          text: "Vue rapide des patients et de leurs informations utiles.",
        },
        {
          title: "Paiements",
          badge: "Traitement",
          text: "Suivi des paiements et des validations de réservation.",
        },
        {
          title: "Notes",
          badge: "Dossier",
          text: "Prise de notes, rappels et suivi opérationnel.",
        },
      ],
    },
  };

  const activePanel = panelByRole[role];

  // Manage admin user and service list state and load status.
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [usersError, setUsersError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("none");

  const [services, setServices] = useState([]);
  const [loadingServices, setLoadingServices] = useState(false);
  const [servicesError, setServicesError] = useState(null);
  const [serviceSearchQuery, setServiceSearchQuery] = useState("");
  const [serviceSortOrder, setServiceSortOrder] = useState("none");

  const [currentUserProfile, setCurrentUserProfile] = useState(null);
  const [currentUserLoading, setCurrentUserLoading] = useState(false);
  const [currentUserError, setCurrentUserError] = useState(null);

  const [missions, setMissions] = useState([]);
  const [loadingMissions, setLoadingMissions] = useState(false);
  const [missionsError, setMissionsError] = useState(null);

  const [blogs, setBlogs] = useState([]);
  const [loadingBlogs, setLoadingBlogs] = useState(false);
  const [blogsError, setBlogsError] = useState(null);
  const [activeDialog, setActiveDialog] = useState(null);

  const [reservations, setReservations] = useState([]);
  const [loadingReservations, setLoadingReservations] = useState(false);
  const [reservationsError, setReservationsError] = useState(null);

  const [paiements, setPaiements] = useState([]);
  const [loadingPaiements, setLoadingPaiements] = useState(false);
  const [paiementsError, setPaiementsError] = useState(null);

  const [rapports, setRapports] = useState([]);
  const [loadingRapports, setLoadingRapports] = useState(false);
  const [rapportsError, setRapportsError] = useState(null);

  const filteredUsers = users
    .filter((user) => {
      const fullName =
        `${user.nom ?? user.lastName ?? ""} ${user.prenom ?? user.firstName ?? ""}`.toLowerCase();
      return fullName.includes(searchQuery.trim().toLowerCase());
    })
    .sort((a, b) => {
      if (sortOrder === "none") return 0;
      const roleA = (a.role ?? "").toString().toLowerCase();
      const roleB = (b.role ?? "").toString().toLowerCase();
      if (roleA === roleB) return 0;
      return sortOrder === "asc"
        ? roleA < roleB
          ? -1
          : 1
        : roleA > roleB
          ? -1
          : 1;
    });

  const filteredServices = services
    .filter((service) => {
      const serviceName = (service.nom ?? service.Nom ?? "").toLowerCase();
      return serviceName.includes(serviceSearchQuery.trim().toLowerCase());
    })
    .sort((a, b) => {
      if (serviceSortOrder === "none") return 0;
      const serviceA = (a.nom ?? a.Nom ?? "").toString().toLowerCase();
      const serviceB = (b.nom ?? b.Nom ?? "").toString().toLowerCase();
      if (serviceA === serviceB) return 0;
      return serviceSortOrder === "asc"
        ? serviceA < serviceB
          ? -1
          : 1
        : serviceA > serviceB
          ? -1
          : 1;
    });

  useEffect(() => {
    const fetchUsers = async () => {
      setLoadingUsers(true);
      setUsersError(null);

      try {
        const response = await apiFetch("http://localhost:8081/express/users");

        if (!response.ok) {
          throw new Error(`Erreur de chargement (${response.status})`);
        }

        const data = await response.json();
        const normalizedUsers = Array.isArray(data) ? data : [];
        setUsers(normalizedUsers);

      } catch (error) {
        setUsersError(
          error.message || "Impossible de charger les utilisateurs.",
        );
      } finally {
        setLoadingUsers(false);
      }
    };

    const fetchCurrentUserProfile = async () => {
      if (!user?.id) {
        setCurrentUserError("Utilisateur non identifié.");
        return;
      }

      setCurrentUserLoading(true);
      setCurrentUserError(null);

      try {
        const response = await apiFetch(
          `http://localhost:8081/express/user/${encodeURIComponent(user.id)}`,
        );

        if (!response.ok) {
          throw new Error(`Erreur de chargement (${response.status})`);
        }

        setCurrentUserProfile(await response.json());
      } catch (error) {
        setCurrentUserError(
          error.message || "Impossible de charger votre profil.",
        );
      } finally {
        setCurrentUserLoading(false);
      }
    };

    const fetchServices = async () => {
      setLoadingServices(true);
      setServicesError(null);

      try {
        const response = await apiFetch(
          "http://localhost:8081/express/service",
        );

        if (!response.ok) {
          throw new Error(`Erreur de chargement (${response.status})`);
        }

        const data = await response.json();
        setServices(Array.isArray(data) ? data : []);
      } catch (error) {
        setServicesError(
          error.message || "Impossible de charger les services.",
        );
      } finally {
        setLoadingServices(false);
      }
    };

    const fetchMissions = async () => {
      setLoadingMissions(true);
      setMissionsError(null);

      try {
        const response = await apiFetch(
          "http://localhost:8081/express/mission",
        );

        if (!response.ok) {
          throw new Error(`Erreur de chargement (${response.status})`);
        }

        const data = await response.json();
        setMissions(Array.isArray(data) ? data : []);
      } catch (error) {
        setMissionsError(
          error.message || "Impossible de charger les missions.",
        );
      } finally {
        setLoadingMissions(false);
      }
    };

    const fetchBlogs = async () => {
      setLoadingBlogs(true);
      setBlogsError(null);
      try {
        const response = await apiFetch("http://localhost:8081/express/blog");
        if (!response.ok) throw new Error(`Erreur de chargement (${response.status})`);
        const data = await response.json();
        setBlogs(Array.isArray(data) ? data : []);
      } catch (error) {
        setBlogsError(error.message || "Impossible de charger les articles.");
      } finally {
        setLoadingBlogs(false);
      }
    };

    const fetchReservations = async () => {
      setLoadingReservations(true);
      setReservationsError(null);

      try {
        const response = await apiFetch(
          "http://localhost:8081/express/reservation",
        );

        if (!response.ok) {
          throw new Error(`Erreur de chargement (${response.status})`);
        }

        const data = await response.json();
        setReservations(Array.isArray(data) ? data : []);
      } catch (error) {
        setReservationsError(
          error.message || "Impossible de charger les réservations.",
        );
      } finally {
        setLoadingReservations(false);
      }
    };

    const fetchPaiements = async () => {
      setLoadingPaiements(true);
      setPaiementsError(null);

      try {
        const response = await apiFetch(
          "http://localhost:8081/express/paiement",
        );

        if (!response.ok) {
          throw new Error(`Erreur de chargement (${response.status})`);
        }

        const data = await response.json();
        setPaiements(Array.isArray(data) ? data : []);
      } catch (error) {
        setPaiementsError(
          error.message || "Impossible de charger les paiements.",
        );
      } finally {
        setLoadingPaiements(false);
      }
    };

    const fetchRapports = async () => {
      setLoadingRapports(true);
      setRapportsError(null);

      try {
        const response = await apiFetch(
          "http://localhost:8081/express/rapport",
        );

        if (!response.ok) {
          throw new Error(`Erreur de chargement (${response.status})`);
        }

        const data = await response.json();
        setRapports(Array.isArray(data) ? data : []);
      } catch (error) {
        setRapportsError(
          error.message || "Impossible de charger les rapports.",
        );
      } finally {
        setLoadingRapports(false);
      }
    };

    if (role === "admin") fetchUsers();
    fetchCurrentUserProfile();

    if (role === "admin") {
      fetchServices();
      fetchMissions();
      fetchBlogs();
      fetchReservations();
      fetchPaiements();
      fetchRapports();
    }
  }, [role, user?.id]);

  const getUserId = (user) => user.id ?? user._id ?? user.userId ?? null;
  const getServiceId = (service) =>
    service.id ?? service._id ?? service.serviceId ?? null;
  const getMissionId = (mission) =>
    mission.id ?? mission._id ?? mission.missionId ?? null;
  const getReservationId = (reservation) =>
    reservation.id ?? reservation._id ?? reservation.reservationId ?? null;
  const getPaiementId = (paiement) =>
    paiement.id ?? paiement._id ?? paiement.paiementId ?? null;
  const getRapportId = (rapport) =>
    rapport.id ?? rapport._id ?? rapport.rapportId ?? null;

  const handleEditUser = (user) => {
    const userId = getUserId(user);
    if (!userId) {
      console.error("Impossible de modifier : id utilisateur manquant", user);
      return;
    }

    setActiveDialog({ type: "user", item: user });
  };

  const handleEditCurrentUser = (user) => {
    const userId = getUserId(user);
    if (!userId) {
      console.error("Impossible de modifier : id utilisateur manquant", user);
      return;
    }

    navigate(`/add?userId=${encodeURIComponent(userId)}`);
  };

  const handleDeleteUser = async (user) => {
    const userId = getUserId(user);
    if (!userId) {
      console.error("Impossible de supprimer : id utilisateur manquant", user);
      return;
    }

    const confirmed = window.confirm(
      `Confirmer la suppression de l'utilisateur ${user.prenom ?? user.firstName ?? ""} ${user.nom ?? user.lastName ?? ""} ?`,
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await apiFetch(
        `http://localhost:8081/express/user/${encodeURIComponent(userId)}`,
        {
          method: "DELETE",
        },
      );

      if (!response.ok) {
        throw new Error(`Erreur de suppression (${response.status})`);
      }

      setUsers((prevUsers) =>
        prevUsers.filter((existingUser) => getUserId(existingUser) !== userId),
      );
    } catch (error) {
      console.error("Erreur lors de la suppression de l'utilisateur :", error);
      setUsersError(error.message || "Impossible de supprimer l'utilisateur.");
    }
  };

  const handleEditService = (service) => {
    const serviceId = getServiceId(service);
    if (!serviceId) {
      console.error("Impossible de modifier : id service manquant", service);
      return;
    }

    setActiveDialog({ type: "service", item: service });
  };

  const handleDeleteService = async (service) => {
    const serviceId = getServiceId(service);
    if (!serviceId) {
      console.error("Impossible de supprimer : id service manquant", service);
      return;
    }

    const confirmed = window.confirm(
      `Confirmer la suppression du service ${service.nom ?? service.Nom ?? ""} ?`,
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await apiFetch(
        `http://localhost:8081/express/service/${encodeURIComponent(serviceId)}`,
        {
          method: "DELETE",
        },
      );

      if (!response.ok) {
        throw new Error(`Erreur de suppression (${response.status})`);
      }

      setServices((prevServices) =>
        prevServices.filter(
          (existingService) => getServiceId(existingService) !== serviceId,
        ),
      );
    } catch (error) {
      console.error("Erreur lors de la suppression du service :", error);
      setServicesError(error.message || "Impossible de supprimer le service.");
    }
  };

  const handleEditMission = (mission) => {
    const missionId = getMissionId(mission);
    if (!missionId) {
      console.error("Impossible de modifier : id mission manquant", mission);
      return;
    }

    setActiveDialog({ type: "mission", item: mission });
  };

  const handleDeleteMission = async (mission) => {
    const missionId = getMissionId(mission);
    if (!missionId) {
      console.error("Impossible de supprimer : id mission manquant", mission);
      return;
    }

    const confirmed = window.confirm(
      `Confirmer la suppression de la mission ${mission.nom ?? mission.title ?? ""} ?`,
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await apiFetch(
        `http://localhost:8081/express/mission/${encodeURIComponent(missionId)}`,
        {
          method: "DELETE",
        },
      );

      if (!response.ok) {
        throw new Error(`Erreur de suppression (${response.status})`);
      }

      setMissions((prevMissions) =>
        prevMissions.filter(
          (existingMission) => getMissionId(existingMission) !== missionId,
        ),
      );
    } catch (error) {
      console.error("Erreur lors de la suppression de la mission :", error);
      setMissionsError(error.message || "Impossible de supprimer la mission.");
    }
  };

  const handleEditBlog = (blog) => {
    setActiveDialog({ type: "blog", item: blog });
  };

  const handleDeleteBlog = async (blog) => {
    if (!blog.id) return;
    if (!window.confirm(`Confirmer la suppression de l’article « ${blog.titre ?? ""} » ?`)) {
      return;
    }
    try {
      const response = await apiFetch(
        `http://localhost:8081/express/blog/${encodeURIComponent(blog.id)}`,
        { method: "DELETE" },
      );
      if (!response.ok) {
        const details = await response.json().catch(() => null);
        throw new Error(details?.message || `Erreur de suppression (${response.status})`);
      }
      setBlogs((existing) => existing.filter((entry) => entry.id !== blog.id));
    } catch (error) {
      setBlogsError(error.message || "Impossible de supprimer l’article.");
    }
  };

  const handleEntitySaved = (savedEntity, isEditing) => {
    const updateCollection = (setter, getId) => {
      setter((existing) =>
        isEditing
          ? existing.map((entry) =>
              getId(entry) === getId(savedEntity) ? savedEntity : entry,
            )
          : [savedEntity, ...existing],
      );
    };
    if (activeDialog?.type === "user") updateCollection(setUsers, getUserId);
    if (activeDialog?.type === "service") updateCollection(setServices, getServiceId);
    if (activeDialog?.type === "mission") updateCollection(setMissions, getMissionId);
    if (activeDialog?.type === "blog") updateCollection(setBlogs, (blog) => blog.id);
  };

  const handleEditReservation = (reservation) => {
    const reservationId = getReservationId(reservation);
    if (!reservationId) {
      console.error(
        "Impossible de modifier : id réservation manquant",
        reservation,
      );
      return;
    }

    navigate(`/reservation?reservationId=${encodeURIComponent(reservationId)}`);
  };

  const handleDeleteReservation = async (reservation) => {
    const reservationId = getReservationId(reservation);
    if (!reservationId) {
      console.error(
        "Impossible de supprimer : id réservation manquant",
        reservation,
      );
      return;
    }

    const confirmed = window.confirm(
      `Confirmer la suppression de la réservation ${reservation.client ?? reservation.nom ?? ""} ?`,
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await apiFetch(
        `http://localhost:8081/express/reservation/${encodeURIComponent(reservationId)}`,
        {
          method: "DELETE",
        },
      );

      if (!response.ok) {
        throw new Error(`Erreur de suppression (${response.status})`);
      }

      setReservations((prevReservations) =>
        prevReservations.filter(
          (existingReservation) =>
            getReservationId(existingReservation) !== reservationId,
        ),
      );
    } catch (error) {
      console.error("Erreur lors de la suppression de la réservation :", error);
      setReservationsError(
        error.message || "Impossible de supprimer la réservation.",
      );
    }
  };

  const handleEditPaiement = (paiement) => {
    const paiementId = getPaiementId(paiement);
    if (!paiementId) {
      console.error("Impossible de modifier : id paiement manquant", paiement);
      return;
    }

    navigate(`/paiement?paiementId=${encodeURIComponent(paiementId)}`);
  };

  const handleDeletePaiement = async (paiement) => {
    const paiementId = getPaiementId(paiement);
    if (!paiementId) {
      console.error("Impossible de supprimer : id paiement manquant", paiement);
      return;
    }

    const confirmed = window.confirm(
      `Confirmer la suppression du paiement ${paiement.montant ?? paiement.amount ?? ""} ?`,
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await apiFetch(
        `http://localhost:8081/express/paiement/${encodeURIComponent(paiementId)}`,
        {
          method: "DELETE",
        },
      );

      if (!response.ok) {
        throw new Error(`Erreur de suppression (${response.status})`);
      }

      setPaiements((prevPaiements) =>
        prevPaiements.filter(
          (existingPaiement) => getPaiementId(existingPaiement) !== paiementId,
        ),
      );
    } catch (error) {
      console.error("Erreur lors de la suppression du paiement :", error);
      setPaiementsError(
        error.message || "Impossible de supprimer le paiement.",
      );
    }
  };

  const handleEditRapport = (rapport) => {
    const rapportId = getRapportId(rapport);
    if (!rapportId) {
      console.error("Impossible de modifier : id rapport manquant", rapport);
      return;
    }

    navigate(`/rapport?rapportId=${encodeURIComponent(rapportId)}`);
  };

  const handleDeleteRapport = async (rapport) => {
    const rapportId = getRapportId(rapport);
    if (!rapportId) {
      console.error("Impossible de supprimer : id rapport manquant", rapport);
      return;
    }

    const confirmed = window.confirm(
      `Confirmer la suppression du rapport ${rapport.titre ?? rapport.title ?? ""} ?`,
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await apiFetch(
        `http://localhost:8081/express/rapport/${encodeURIComponent(rapportId)}`,
        {
          method: "DELETE",
        },
      );

      if (!response.ok) {
        throw new Error(`Erreur de suppression (${response.status})`);
      }

      setRapports((prevRapports) =>
        prevRapports.filter(
          (existingRapport) => getRapportId(existingRapport) !== rapportId,
        ),
      );
    } catch (error) {
      console.error("Erreur lors de la suppression du rapport :", error);
      setRapportsError(error.message || "Impossible de supprimer le rapport.");
    }
  };

  return (
    <>
      <DashboardShell
        role={role}
        title={activePanel.title}
        accent={activePanel.accent}
        cards={activePanel.cards}
        currentUser={currentUserProfile}
        currentUserLoading={currentUserLoading}
        currentUserError={currentUserError}
        onEditCurrentUser={handleEditCurrentUser}
      >
        {role === "admin" && (
          <AdminDashboard
            users={filteredUsers}
            onCreateEntity={(type) => setActiveDialog({ type, item: null })}
            onEditUser={handleEditUser}
            onDeleteUser={handleDeleteUser}
            loadingUsers={loadingUsers}
            usersError={usersError}
            searchQuery={searchQuery}
            onSearchQueryChange={setSearchQuery}
            sortOrder={sortOrder}
            onSortOrderChange={setSortOrder}
            services={filteredServices}
            onEditService={handleEditService}
            onDeleteService={handleDeleteService}
            loadingServices={loadingServices}
            servicesError={servicesError}
            serviceSearchQuery={serviceSearchQuery}
            onServiceSearchQueryChange={setServiceSearchQuery}
            serviceSortOrder={serviceSortOrder}
            onServiceSortOrderChange={setServiceSortOrder}
            missions={missions}
            onEditMission={handleEditMission}
            onDeleteMission={handleDeleteMission}
            loadingMissions={loadingMissions}
            missionsError={missionsError}
            blogs={blogs}
            onEditBlog={handleEditBlog}
            onDeleteBlog={handleDeleteBlog}
            loadingBlogs={loadingBlogs}
            blogsError={blogsError}
            reservations={reservations}
            onEditReservation={handleEditReservation}
            onDeleteReservation={handleDeleteReservation}
            loadingReservations={loadingReservations}
            reservationsError={reservationsError}
            paiements={paiements}
            onEditPaiement={handleEditPaiement}
            onDeletePaiement={handleDeletePaiement}
            loadingPaiements={loadingPaiements}
            paiementsError={paiementsError}
            rapports={rapports}
            onEditRapport={handleEditRapport}
            onDeleteRapport={handleDeleteRapport}
            loadingRapports={loadingRapports}
            rapportsError={rapportsError}
          />
        )}
        {role === "patient" && <PatientBookingsPanel />}
      </DashboardShell>
      {role === "admin" && activeDialog && (
        <AdminEntityDialog
          type={activeDialog.type}
          item={activeDialog.item}
          onClose={() => setActiveDialog(null)}
          onSaved={handleEntitySaved}
        />
      )}
    </>
  );
}
