import { useLanguage } from "../../../shared/i18n/LanguageContext";

const questions = [
  {
    question: "How do I request a service?",
    answer:
      "Choose a service that is currently available, select an appointment date and time, and continue through the booking flow. A patient account is required to save and pay for a reservation.",
  },
  {
    question: "Can I request a home visit?",
    answer:
      "You can request a home-care service when it is listed as available. Requests go through the platform’s dispatch workflow; a specific professional or immediate assignment is not guaranteed.",
  },
  {
    question: "Are remote consultations available?",
    answer:
      "Remote consultations can be requested only when configured and shown as available in the services list. Check the service details before booking.",
  },
  {
    question: "How does payment work?",
    answer:
      "After selecting a service and appointment time, continue to the payment step and use the options shown there. The final amount is calculated by the server.",
  },
  {
    question: "When is my reservation confirmed?",
    answer:
      "A payment submission or payment-provider response alone does not confirm the reservation. Confirmation is shown only after the backend verifies the reservation status.",
  },
  {
    question: "How can I cancel or reschedule?",
    answer:
      "Cancellation and rescheduling instructions are not currently published on this page. Please wait for verified clinic contact details or policy information before relying on a particular process.",
  },
];

export default function FAQ() {
  const { t } = useLanguage();
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#075E68]">
            {t("Helpful information")}
          </p>
          <h2
            id="faq-heading"
            className="mt-2 text-3xl font-black tracking-tight text-[#183238] sm:text-4xl"
          >
            {t("Frequently asked questions")}
          </h2>
        </div>

        <div className="divide-y divide-[#DCE8EA] border-y border-[#DCE8EA]">
          {questions.map(({ question, answer }) => (
            <details key={question} className="group py-5">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-lg text-left font-bold text-[#183238] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C] focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                {t(question)}
                <span
                  aria-hidden="true"
                  className="text-xl font-medium text-[#087F8C] transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="max-w-3xl pt-3 pr-8 text-sm leading-6 text-[#52676C]">
                {t(answer)}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
