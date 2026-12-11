import { useNavigate } from "react-router-dom";
import { useLanguage } from "../../../shared/i18n/LanguageContext";

export default function FinalCTA() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="final-cta-heading"
      className="px-4 pb-14 sm:px-6 sm:pb-16 lg:px-8"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-[1.75rem] bg-[#075E68] px-6 py-10 text-white sm:px-10 sm:py-12 lg:flex-row lg:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#BDEFE3]">
            Express Santé
          </p>
          <h2
            id="final-cta-heading"
            className="mt-2 text-3xl font-black tracking-tight sm:text-4xl"
          >
            {t("Your Health. Our Priority.")}
          </h2>
        </div>
        <button
          type="button"
          onClick={() => navigate("/reserver")}
          className="min-h-12 rounded-lg bg-white px-6 py-3 text-sm font-bold text-[#075E68] transition-colors hover:bg-[#EAF4F8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#075E68]"
        >
          {t("Book a Service")}
        </button>
      </div>
    </section>
  );
}
