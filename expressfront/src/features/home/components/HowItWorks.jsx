import { useNavigate } from "react-router-dom";
import { useLanguage } from "../../../shared/i18n/LanguageContext";

const steps = [
  {
    number: "01",
    title: "Choose a service",
    description:
      "Select a service that is currently available from the clinic.",
  },
  {
    number: "02",
    title: "Schedule an appointment",
    description:
      "Choose an appointment date and time in the booking process.",
  },
  {
    number: "03",
    title: "Complete payment",
    description:
      "Follow the payment steps. The reservation is confirmed only after the backend verifies it.",
  },
  {
    number: "04",
    title: "Receive care",
    description:
      "For home-care requests, professional assignment is coordinated through the platform and is not immediate by default.",
  },
];

export default function HowItWorks() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="bg-[#F6F9FA] px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#075E68]">
            {t("The booking process")}
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-2 text-3xl font-black tracking-tight text-[#183238] sm:text-4xl"
          >
            {t("How it works")}
          </h2>
          <p className="mt-3 text-base leading-7 text-[#52676C]">
            {t(
              "Follow these steps to request a service. Payment and reservation confirmation are separate; your reservation is confirmed only when its status is verified.",
            )}
          </p>
        </div>

        <ol className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step) => (
            <li
              key={step.number}
              className="rounded-2xl border border-[#DCE8EA] bg-white p-6"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#EAF4F8] text-sm font-extrabold text-[#075E68]"
              >
                {step.number}
              </span>
              <h3 className="mt-5 text-lg font-bold text-[#183238]">
                {t(step.title)}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#52676C]">
                {t(step.description)}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => navigate("/reserver")}
            className="min-h-12 rounded-lg bg-[#087F8C] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#075E68] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C] focus-visible:ring-offset-2"
          >
            {t("Start booking")}
          </button>
        </div>
      </div>
    </section>
  );
}
