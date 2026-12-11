import { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "express-sante-language";
const LanguageContext = createContext(null);

const phrasePairs = [
  ["Home", "Accueil"],
  ["Services", "Services"],
  ["How it works", "Comment ça marche"],
  ["About", "À propos"],
  ["Contact", "Contact"],
  ["Login", "Connexion"],
  ["Logout", "Déconnexion"],
  ["My account", "Mon compte"],
  ["Book a Service", "Réserver un service"],
  ["Close navigation menu", "Fermer le menu de navigation"],
  ["Open navigation menu", "Ouvrir le menu de navigation"],
  ["Main navigation", "Navigation principale"],
  ["Footer navigation", "Navigation de pied de page"],
  ["Healthcare, Wherever You Need It.", "La santé, où que vous soyez."],
  [
    "Explore available care options and request a service through our booking process.",
    "Découvrez les soins disponibles et faites une demande via notre parcours de réservation.",
  ],
  [
    "Explore available services and request an appointment through the booking flow.",
    "Découvrez les services disponibles et demandez un rendez-vous via le parcours de réservation.",
  ],
  [
    "Sign in to manage your account and continue to your Express Santé space.",
    "Connectez-vous pour gérer votre compte et accéder à votre espace Express Santé.",
  ],
  [
    "Connexion impossible. Vérifiez votre adresse e-mail et votre mot de passe.",
    "Sign-in failed. Check your email address and password.",
  ],
  ["Explore Services", "Découvrir les services"],
  ["Care options", "Options de soins"],
  ["Available services", "Services disponibles"],
  [
    "Services shown here are provided by the clinic’s current availability.",
    "Les services affichés sont ceux actuellement proposés par la clinique.",
  ],
  ["Loading available services", "Chargement des services disponibles"],
  ["Available services could not be loaded. Please try again later.", "Impossible de charger les services disponibles. Veuillez réessayer plus tard."],
  ["No services are currently available.", "Aucun service n’est disponible pour le moment."],
  ["The booking process", "Parcours de réservation"],
  ["How it works", "Comment ça marche"],
  [
    "Follow these steps to request a service. Payment and reservation confirmation are separate; your reservation is confirmed only when its status is verified.",
    "Suivez ces étapes pour demander un service. Le paiement et la confirmation de la réservation sont distincts : votre réservation n’est confirmée qu’après vérification de son statut.",
  ],
  ["Choose a service", "Choisir un service"],
  ["Select a service that is currently available from the clinic.", "Sélectionnez un service actuellement disponible auprès de la clinique."],
  ["Schedule an appointment", "Planifier un rendez-vous"],
  ["Choose an appointment date and time in the booking process.", "Choisissez la date et l’heure du rendez-vous pendant la réservation."],
  ["Complete payment", "Effectuer le paiement"],
  ["Follow the payment steps. The reservation is confirmed only after the backend verifies it.", "Suivez les étapes de paiement. La réservation n’est confirmée qu’après vérification par le serveur."],
  ["Receive care", "Recevoir des soins"],
  ["For home-care requests, professional assignment is coordinated through the platform and is not immediate by default.", "Les demandes de soins à domicile sont coordonnées via la plateforme ; l’affectation d’un professionnel n’est pas nécessairement immédiate."],
  ["Start booking", "Commencer la réservation"],
  ["About the experience", "Votre expérience"],
  ["Care requests, with clear steps", "Des demandes de soins en toute clarté"],
  [
    "Express Santé brings service discovery and appointment requests together in one online flow, with care requests coordinated through the clinic.",
    "Express Santé réunit la découverte des services et les demandes de rendez-vous dans un parcours en ligne, coordonné avec la clinique.",
  ],
  ["Explore current care options", "Découvrir les soins disponibles"],
  ["See the services the clinic has configured and made available.", "Consultez les services configurés et proposés par la clinique."],
  ["Request an appointment online", "Demander un rendez-vous en ligne"],
  ["Choose a service and submit your preferred appointment date and time through the booking flow.", "Choisissez un service et indiquez la date et l’heure souhaitées dans le parcours de réservation."],
  ["Follow booking and payment steps", "Suivre les étapes de réservation et de paiement"],
  ["The booking process keeps payment progress distinct from reservation confirmation.", "Le parcours distingue le paiement de la confirmation de la réservation."],
  ["Home-care requests are coordinated", "Les demandes de soins à domicile sont coordonnées"],
  ["Requests for home care go through the platform’s dispatch workflow; professional assignment is not promised immediately.", "Les demandes de soins à domicile passent par le processus de coordination de la plateforme ; l’affectation d’un professionnel n’est pas immédiate."],
  ["Clinic and contact", "Clinique et contact"],
  ["Find our clinic", "Retrouvez notre clinique"],
  ["Express Santé operates around one clinic. Home-service requests are handled through the platform and do not indicate a confirmed service area.", "Express Santé s’organise autour d’une seule clinique. Les demandes de soins à domicile sont traitées via la plateforme et ne garantissent pas une zone de couverture."],
  ["Clinic details are not yet published", "Les informations de la clinique ne sont pas encore publiées"],
  ["The clinic address, contact channels, and opening hours will be shown here once they have been verified. A map is omitted until the clinic’s precise location is confirmed.", "L’adresse, les moyens de contact et les horaires seront affichés ici après vérification. La carte sera ajoutée lorsque l’emplacement précis de la clinique sera confirmé."],
  ["Helpful information", "Informations utiles"],
  ["Frequently asked questions", "Questions fréquentes"],
  ["How do I request a service?", "Comment demander un service ?"],
  ["Choose a service that is currently available, select an appointment date and time, and continue through the booking flow. A patient account is required to save and pay for a reservation.", "Choisissez un service disponible, sélectionnez une date et une heure, puis poursuivez la réservation. Un compte patient est nécessaire pour enregistrer et payer une réservation."],
  ["Can I request a home visit?", "Puis-je demander une visite à domicile ?"],
  ["You can request a home-care service when it is listed as available. Requests go through the platform’s dispatch workflow; a specific professional or immediate assignment is not guaranteed.", "Vous pouvez demander un soin à domicile lorsqu’il est proposé comme disponible. La demande passe par la coordination de la plateforme ; aucun professionnel précis ni affectation immédiate ne sont garantis."],
  ["Are remote consultations available?", "Les consultations à distance sont-elles disponibles ?"],
  ["Remote consultations can be requested only when configured and shown as available in the services list. Check the service details before booking.", "Les consultations à distance peuvent être demandées uniquement si elles sont configurées et affichées dans la liste des services. Vérifiez les détails avant de réserver."],
  ["How does payment work?", "Comment fonctionne le paiement ?"],
  ["After selecting a service and appointment time, continue to the payment step and use the options shown there. The final amount is calculated by the server.", "Après avoir choisi un service et un créneau, passez à l’étape de paiement et utilisez les options proposées. Le montant final est calculé par le serveur."],
  ["When is my reservation confirmed?", "Quand ma réservation est-elle confirmée ?"],
  ["A payment submission or payment-provider response alone does not confirm the reservation. Confirmation is shown only after the backend verifies the reservation status.", "La soumission d’un paiement ou la réponse du prestataire de paiement ne suffit pas à confirmer la réservation. La confirmation est affichée uniquement après vérification du statut par le serveur."],
  ["How can I cancel or reschedule?", "Comment annuler ou reporter un rendez-vous ?"],
  ["Cancellation and rescheduling instructions are not currently published on this page. Please wait for verified clinic contact details or policy information before relying on a particular process.", "Les modalités d’annulation et de report ne sont pas encore publiées sur cette page. Attendez la publication de coordonnées ou de règles vérifiées avant de suivre une procédure."],
  ["Your Health. Our Priority.", "Votre santé, notre priorité."],
  ["Explore", "Découvrir"],
  ["FAQ", "FAQ"],
  ["Clinic and contact", "Clinique et contact"],
  ["Blog", "Blog"],
  ["Booking", "Réservation"],
  ["Service availability and details are shown in the services list. Reservation confirmation is verified separately after payment.", "La disponibilité et les détails des services figurent dans la liste des services. La confirmation de la réservation est vérifiée séparément après le paiement."],
  ["All rights reserved.", "Tous droits réservés."],
  ["Connexion", "Login"],
  ["Connectez-vous à votre espace Express Santé.", "Sign in to your Express Santé account."],
  ["Adresse e-mail", "Email address"],
  ["Mot de passe", "Password"],
  ["Masquer", "Hide"],
  ["Afficher", "Show"],
  ["Connexion...", "Signing in..."],
  ["Se connecter", "Sign in"],
  ["Pas encore de compte ?", "Don’t have an account yet?"],
  ["S’inscrire", "Sign up"],
  ["Utilisateur", "User"],
  ["Modifier mon profil", "Edit my profile"],
  ["Créer un utilisateur", "Create a user"],
  ["Remplissez les informations de l’utilisateur pour l’ajouter au système.", "Enter the user’s information to add them to the system."],
  ["Prénom", "First name"],
  ["Nom", "Last name"],
  ["Age", "Age"],
  ["Téléphone", "Phone"],
  ["Adresse", "Address"],
  ["Sexe", "Gender"],
  ["Domicile", "Home address"],
  ["Position", "Position"],
  ["Enregistrer les modifications", "Save changes"],
  ["Créer le compte", "Create account"],
  ["Admin", "Administrator"],
  ["Agent de santé", "Healthcare professional"],
  ["Superviseur", "Supervisor"],
  ["Aucun service n’a été sélectionné.", "No service has been selected."],
  ["Impossible de charger ce service.", "Could not load this service."],
  ["Impossible de vérifier l’état de la réservation.", "Could not verify the reservation status."],
  ["Le paiement a été envoyé. Sa confirmation peut prendre quelques instants.", "Payment was submitted. Confirmation may take a few moments."],
  ["Connectez-vous avec un compte patient pour réserver.", "Sign in with a patient account to book."],
  ["Le paiement n’est pas configuré. Veuillez réessayer plus tard.", "Payments are not configured. Please try again later."],
  ["Sélectionnez une date et une heure pour continuer.", "Select a date and time to continue."],
  ["Choisissez une date et une heure dans le futur.", "Choose a future date and time."],
  ["Impossible de démarrer le paiement.", "Could not start the payment."],
  ["Chargement de la réservation...", "Loading booking..."],
  ["Réservation confirmée", "Booking confirmed"],
  ["Votre paiement a été confirmé et votre service est réservé.", "Your payment is confirmed and your service is booked."],
  ["Voir mes réservations", "View my bookings"],
  ["Réservation", "Booking"],
  ["Réservez votre service", "Book your service"],
  ["Vérifiez les informations, choisissez une date, puis réglez votre réservation en ligne.", "Review the details, choose a date, then pay for your booking online."],
  ["Date et heure du rendez-vous", "Appointment date and time"],
  ["Connectez-vous pour continuer", "Sign in to continue"],
  ["Vous aurez besoin d’un compte patient pour enregistrer et payer cette réservation.", "You need a patient account to save and pay for this booking."],
  ["Se connecter", "Sign in"],
  ["Créer un compte patient", "Create a patient account"],
  ["La réservation est disponible uniquement avec un compte patient.", "Booking is available to patient accounts only."],
  ["Informations du patient", "Patient information"],
  ["Continuer vers le paiement", "Continue to payment"],
  ["Préparation du paiement...", "Preparing payment..."],
  ["Réessayer le paiement", "Retry payment"],
  ["Paiement sécurisé", "Secure payment"],
  ["Le montant final est calculé par le serveur à partir du tarif du service.", "The final amount is calculated by the server using the service price."],
  ["Paiement en cours...", "Payment in progress..."],
  ["Payer et confirmer la réservation", "Pay and confirm booking"],
  ["Vérification de la confirmation du paiement...", "Checking payment confirmation..."],
  ["Vérifier de nouveau le paiement", "Check payment again"],
  ["Choisissez un service", "Choose a service"],
  ["No services found.", "Aucun service trouvé."],
  ["Book", "Réserver"],
  ["Price:", "Prix :"],
  ["Description:", "Description :"],
  ["No image available", "Aucune image disponible"],
  ["Nos Services", "Our Services"],
  ["Offres disponibles", "Available services"],
  ["Services à domicile", "Home services"],
  ["Image URL", "URL de l’image"],
  ["Description", "Description"],
  ["Ajouter un service", "Add a service"],
  ["Gestion", "Management"],
  ["Nom du service", "Service name"],
  ["Télécharger une image", "Upload an image"],
  ["Enregistrer le service", "Save service"],
  ["Service name", "Nom du service"],
  ["Service description", "Description du service"],
  ["Price", "Prix"],
  ["Firstname", "Prénom"],
  ["Lastname", "Nom"],
  ["Telephone", "Téléphone"],
  ["Address", "Adresse"],
  ["Select sexe", "Sélectionnez le sexe"],
  ["Male", "Homme"],
  ["Female", "Femme"],
  ["Position actuelle", "Position actuelle"],
  ["Votre localisation est active", "Votre localisation est active"],
  ["Localisation non disponible", "Localisation non disponible"],
  ["La carte n’est pas configurée. Ajoutez REACT_APP_MAPBOX_ACCESS_TOKEN aux variables d’environnement.", "La carte n’est pas configurée. Ajoutez REACT_APP_MAPBOX_ACCESS_TOKEN aux variables d’environnement."],
];

const englishToFrench = Object.fromEntries(phrasePairs);
const frenchToEnglish = Object.fromEntries(
  phrasePairs.map(([english, french]) => [french, english]),
);

function getInitialLanguage() {
  const savedLanguage = window.localStorage.getItem(STORAGE_KEY);
  return savedLanguage === "en" || savedLanguage === "fr" ? savedLanguage : "fr";
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage: () =>
        setLanguage((current) => (current === "fr" ? "en" : "fr")),
      t: (text) => {
        if (language === "fr") return englishToFrench[text] ?? text;
        return frenchToEnglish[text] ?? text;
      },
    }),
    [language],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider.");
  }
  return context;
}
