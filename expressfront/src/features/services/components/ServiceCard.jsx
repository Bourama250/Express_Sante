import React from "react";
import { useLanguage } from "../../../shared/i18n/LanguageContext";

const Service = ({ service, onBook }) => {
  const { t } = useLanguage();
  const serviceName = service?.Nom || service?.nom;
  const servicePrice = service?.prix;
  const serviceDescription = service?.description;
  const serviceImage = service?.url_img;

  return (
    <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-slate-200">
      {serviceImage ? (
        <img
          src={serviceImage}
          alt={serviceName || t("Service image")}
          className="h-56 w-full object-cover"
        />
      ) : (
        <div className="flex h-56 w-full items-center justify-center bg-slate-100 text-sm text-slate-500">
          {t("No image available")}
        </div>
      )}

      <div className="space-y-3 p-5">
        <div>
          <h3 className="text-2xl font-bold text-slate-800">{serviceName}</h3>
        </div>

        <div>
          <span className="text-sm font-medium text-slate-600">{t("Price:")}</span>
          <p className="text-lg font-semibold text-slate-900">{servicePrice}</p>
        </div>

        <div>
          <span className="text-sm font-medium text-slate-600">
            {t("Description:")}
          </span>
          <p className="text-sm leading-6 text-slate-700">
            {serviceDescription}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onBook?.(service)}
          className="mt-2 w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-700"
        >
          {t("Book")}
        </button>
      </div>
    </div>
  );
};

export default Service;
