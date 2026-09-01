import React from "react";
import Headers from "./Headers";
import Footers from "./Footers";

const Agences = () => {
  return (
    <div>
      <Headers />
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
      <Footers />
    </div>
  );
};

export default Agences;
