import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { listAvailableServices } from "../../services/api/servicesApi";
import ServiceCard from "../../services/components/ServiceCard";
import { useLanguage } from "../../../shared/i18n/LanguageContext";

export default function ServicesSection() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await listAvailableServices();
        if (!response.ok) {
          throw new Error(`Services request failed (${response.status})`);
        }

        const data = await response.json();
        if (!Array.isArray(data)) {
          throw new Error("Services response was not a list.");
        }
        setServices(data);
      } catch (fetchError) {
        console.error("Error fetching homepage services:", fetchError);
        setError("Available services could not be loaded. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const handleBookService = (service) => {
    navigate(`/reserver?serviceId=${encodeURIComponent(service.id)}`, {
      state: { service },
    });
  };

  return (
    <section
      id="services"
      aria-labelledby="home-services-heading"
      className="px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#075E68]">
            {t("Care options")}
          </p>
          <h2
            id="home-services-heading"
            className="mt-2 text-3xl font-black tracking-tight text-[#183238] sm:text-4xl"
          >
            {t("Available services")}
          </h2>
          <p className="mt-3 text-base leading-7 text-[#52676C]">
            {t(
              "Services shown here are provided by the clinic’s current availability.",
            )}
          </p>
        </div>

        {loading ? (
          <div
            aria-label={t("Loading available services")}
            role="status"
            className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
          >
            {Array.from({ length: 3 }, (_, index) => (
              <div
                key={index}
                className="animate-pulse rounded-2xl bg-[#F6F9FA] p-5 ring-1 ring-[#DCE8EA]"
              >
                <div className="h-48 rounded-xl bg-[#E3ECEE]" />
                <div className="mt-5 h-5 w-2/3 rounded bg-[#E3ECEE]" />
                <div className="mt-3 h-4 rounded bg-[#E3ECEE]" />
                <div className="mt-2 h-4 w-4/5 rounded bg-[#E3ECEE]" />
                <div className="mt-5 h-11 rounded-lg bg-[#E3ECEE]" />
              </div>
            ))}
          </div>
        ) : error ? (
          <p
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm font-medium text-red-800"
          >
            {t(error)}
          </p>
        ) : services.length === 0 ? (
          <p className="rounded-xl border border-[#DCE8EA] bg-[#F6F9FA] p-5 text-sm text-[#52676C]">
            {t("No services are currently available.")}
          </p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <ServiceCard
                key={service.id ?? service.nom ?? service.Nom}
                service={service}
                onBook={handleBookService}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
