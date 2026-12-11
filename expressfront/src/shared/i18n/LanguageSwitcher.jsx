import { useLanguage } from "./LanguageContext";

export default function LanguageSwitcher() {
  const { language, toggleLanguage } = useLanguage();
  const nextLanguage = language === "fr" ? "en" : "fr";

  return (
    <div className="flex min-h-9 items-center justify-end bg-[#F6F9FA] px-4 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={toggleLanguage}
        aria-label={
          language === "fr" ? "Switch language to English" : "Changer la langue en français"
        }
        className="inline-flex min-h-8 items-center gap-2 rounded-md px-2 text-sm font-semibold text-[#075E68] hover:bg-[#EAF4F8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C] focus-visible:ring-offset-2"
      >
        <span aria-hidden="true">{language === "fr" ? "FR" : "EN"}</span>
        <span>{nextLanguage === "fr" ? "Français" : "English"}</span>
      </button>
    </div>
  );
}
