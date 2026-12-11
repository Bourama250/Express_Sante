import { useLanguage } from "../../../shared/i18n/LanguageContext";

export default function ClinicLocation() {
  const { t } = useLanguage();
  return (
    <section
      id="contact"
      aria-labelledby="clinic-location-heading"
      className="bg-[#F6F9FA] px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#075E68]">
            {t("Clinic and contact")}
          </p>
          <h2
            id="clinic-location-heading"
            className="mt-2 text-3xl font-black tracking-tight text-[#183238] sm:text-4xl"
          >
            {t("Find our clinic")}
          </h2>
          <p className="mt-3 text-base leading-7 text-[#52676C]">
            {t(
              "Express Santé operates around one clinic. Home-service requests are handled through the platform and do not indicate a confirmed service area.",
            )}
          </p>
        </div>

        <div className="rounded-2xl border border-[#DCE8EA] bg-white p-6 sm:p-8">
          <h3 className="text-lg font-bold text-[#183238]">
            {t("Clinic details are not yet published")}
          </h3>
          <p className="mt-2 text-sm leading-6 text-[#52676C]">
            {t(
              "The clinic address, contact channels, and opening hours will be shown here once they have been verified. A map is omitted until the clinic’s precise location is confirmed.",
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
