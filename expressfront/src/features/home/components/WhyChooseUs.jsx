import { useLanguage } from "../../../shared/i18n/LanguageContext";

const benefits = [
  {
    number: "01",
    title: "Explore current care options",
    description:
      "See the services the clinic has configured and made available.",
  },
  {
    number: "02",
    title: "Request an appointment online",
    description:
      "Choose a service and submit your preferred appointment date and time through the booking flow.",
  },
  {
    number: "03",
    title: "Follow booking and payment steps",
    description:
      "The booking process keeps payment progress distinct from reservation confirmation.",
  },
  {
    number: "04",
    title: "Home-care requests are coordinated",
    description:
      "Requests for home care go through the platform’s dispatch workflow; professional assignment is not promised immediately.",
  },
];

export default function WhyChooseUs() {
  const { t } = useLanguage();
  return (
    <section
      id="about"
      aria-labelledby="why-choose-us-heading"
      className="px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div className="max-w-xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#075E68]">
            {t("About the experience")}
          </p>
          <h2
            id="why-choose-us-heading"
            className="mt-2 text-3xl font-black tracking-tight text-[#183238] sm:text-4xl"
          >
            {t("Care requests, with clear steps")}
          </h2>
          <p className="mt-4 text-base leading-7 text-[#52676C]">
            {t(
              "Express Santé brings service discovery and appointment requests together in one online flow, with care requests coordinated through the clinic.",
            )}
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {benefits.map((benefit) => (
            <li
              key={benefit.number}
              className="rounded-2xl border border-[#DCE8EA] bg-white p-5"
            >
              <span
                aria-hidden="true"
                className="text-xs font-extrabold tracking-[0.12em] text-[#087F8C]"
              >
                {benefit.number}
              </span>
              <h3 className="mt-3 text-lg font-bold text-[#183238]">
                {t(benefit.title)}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#52676C]">
                {t(benefit.description)}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
