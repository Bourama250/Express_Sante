import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";

const sectionLinks = [
  { label: "How it works", to: "/#how-it-works" },
  { label: "About", to: "/#about" },
  { label: "FAQ", to: "/#faq" },
  { label: "Clinic and contact", to: "/#contact" },
];

const linkClassName =
  "inline-flex min-h-10 items-center rounded-md text-sm text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BDEFE3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#12343A]";

export default function PublicFooter() {
  const { t } = useLanguage();
  return (
    <footer className="bg-[#12343A] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Link
              to="/"
              className="inline-flex min-h-11 items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BDEFE3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#12343A]"
            >
              <img
                src="/express-logo.jpg"
                alt=""
                className="h-10 w-10 rounded-full bg-white object-cover"
              />
              <span className="text-lg font-bold">Express Santé</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300">
              {t(
                "Explore available services and request an appointment through the booking flow.",
              )}
            </p>
          </div>

          <nav aria-label={t("Footer navigation")}>
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-[#BDEFE3]">
              {t("Explore")}
            </h2>
            <ul className="mt-3 grid gap-1">
              <li>
                <Link to="/" className={linkClassName}>
                  {t("Home")}
                </Link>
              </li>
              <li>
                <Link to="/services" className={linkClassName}>
                  {t("Services")}
                </Link>
              </li>
              {sectionLinks.map(({ label, to }) => (
                <li key={to}>
                  <Link to={to} className={linkClassName}>
                    {t(label)}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/blog" className={linkClassName}>
                  {t("Blog")}
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-[#BDEFE3]">
              {t("Booking")}
            </h2>
            <p className="mt-3 max-w-xs text-sm leading-6 text-slate-300">
              {t(
                "Service availability and details are shown in the services list. Reservation confirmation is verified separately after payment.",
              )}
            </p>
            <Link
              to="/reserver"
              className="mt-3 inline-flex min-h-11 items-center rounded-lg bg-[#BDEFE3] px-4 text-sm font-bold text-[#12343A] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#12343A]"
            >
              {t("Book a Service")}
            </Link>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-5 text-sm text-slate-400">
          <p>
            © {new Date().getFullYear()} Express Santé. {t("All rights reserved.")}
          </p>
        </div>
      </div>
    </footer>
  );
}
