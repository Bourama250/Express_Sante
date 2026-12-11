import React from "react";
import { useLanguage } from "../../../shared/i18n/LanguageContext";
const Agences = () => {
  const { t } = useLanguage();
  return (
    <div>
      <div className="agence-page">
        <div className="agence-hero">
          {/* IMAGE */}
          <img
            src="agence.png"
            alt={t("Nos agences Santé Mobile")}
            className="agence-image"
          />

          {/* BLOC BLEU */}
          <div className="agence-card">
            <h1>{t("Nos agences")}</h1>

            <p>
              {t("Express Santé® est un service de soins à domicile. Les demandes sont soumises à la disponibilité et à la coordination de la clinique.")}
            </p>

            <p>{t("Consultez les informations de la clinique ci-dessous.")}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Agences;
