import { useNavigate } from "react-router-dom";
import { useLanguage } from "../../../shared/i18n/LanguageContext";

export default function Hero() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="home-hero-heading"
      className="bg-[#EAF4F8] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-[#075E68]">
            Express Santé
          </p>
          <h1
            id="home-hero-heading"
            className="text-[clamp(2.5rem,5vw,4.5rem)] font-black leading-[1.05] tracking-tight text-[#183238]"
          >
            {t("Healthcare, Wherever You Need It.")}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-[#52676C] sm:text-lg">
            {t(
              "Explore available care options and request a service through our booking process.",
            )}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => navigate("/reserver")}
              className="min-h-12 rounded-lg bg-[#087F8C] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#075E68] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C] focus-visible:ring-offset-2"
            >
              {t("Book a Service")}
            </button>
            <button
              type="button"
              onClick={() => navigate("/services")}
              className="min-h-12 rounded-lg border border-[#A8C4C8] bg-white px-6 py-3 text-sm font-bold text-[#183238] transition-colors hover:border-[#087F8C] hover:bg-[#F6F9FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C] focus-visible:ring-offset-2"
            >
              {t("Explore Services")}
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-[1.75rem] bg-white shadow-[0_24px_60px_rgba(7,94,104,0.16)]">
          <img
            src="/domicile2.png"
            alt="A healthcare professional supporting an older patient"
            className="h-full min-h-[280px] w-full object-cover sm:min-h-[380px]"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
