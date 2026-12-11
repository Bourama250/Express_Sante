import React from "react";
import { useLanguage } from "../../../shared/i18n/LanguageContext";
const Blog = () => {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[1.5rem] bg-white shadow-[0_20px_40px_rgba(15,23,42,0.08)] ring-1 ring-slate-200">
          <div className="grid gap-0 md:grid-cols-[280px_1fr]">
            <div className="bg-slate-100">
              <img
                src="eau.png"
                alt="Le VRAI ou FAUX de l’eau"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-sky-400 to-blue-600" />
                  <div>
                    <p className="text-sm font-bold text-slate-800">
                      expresssante.com
                    </p>
                    <p className="text-xs text-slate-500">19 mai 2022</p>
                  </div>
                </div>
                <span className="text-2xl text-slate-400">⋮</span>
              </div>

              <h2 className="text-2xl font-black text-rose-600">
                Le VRAI ou FAUX de l’eau
              </h2>

              <p className="mt-3 text-base leading-7 text-slate-600">
                L’eau est une denrée précieuse. Savez-vous qu’on pourrait vivre
                30 jours sans manger, mais seulement 3 jours sans boire ?
                Examinons...
              </p>

              <div className="mt-5 flex items-center justify-between text-sm text-slate-500">
                <span>{t("0 commentaire")}</span>
                <span className="font-semibold text-rose-500">❤ 6</span>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-[1.5rem] bg-white shadow-[0_20px_40px_rgba(15,23,42,0.08)] ring-1 ring-slate-200">
          <div className="grid gap-0 md:grid-cols-[280px_1fr]">
            <div className="bg-slate-100">
              <img
                src="eau1.png"
                alt="Coronavirus"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-sky-400 to-blue-600" />
                  <div>
                    <p className="text-sm font-bold text-slate-800">
                      expresssante.com
                    </p>
                    <p className="text-xs text-slate-500">12 mai 2022</p>
                  </div>
                </div>
                <span className="text-2xl text-slate-400">⋮</span>
              </div>

              <h2 className="text-2xl font-black text-slate-900">
                Coronavirus: peut-on parler de pandémie?
              </h2>

              <p className="mt-3 text-base leading-7 text-slate-600">
                Bien que l’épidémie soit désormais mondiale, l’Organisation
                mondiale de la santé rechigne à utiliser ce terme...
              </p>

              <div className="mt-5 flex items-center justify-between text-sm text-slate-500">
                <span>{t("0 commentaire")}</span>
                <span className="font-semibold text-rose-500">❤ 4</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
