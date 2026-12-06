import React from "react";
const Agences = () => {
  return (
    <div>
      <div className="agence-page">
        <div className="agence-hero">
          {/* IMAGE */}
          <img
            src="agence.png"
            alt="Nos agences Santé Mobile"
            className="agence-image"
          />

          {/* BLOC BLEU */}
          <div className="agence-card">
            <h1>Nos agences</h1>

            <p>
              Express Santé® est un service de soins à domicile qui vous
              garantit des soins de santé de qualité dans le confort de votre
              domicile ou à l'endroit que vous souhaitez.
            </p>

            <p>Vous pourrez trouver ci-dessous toutes nos agences.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Agences;
