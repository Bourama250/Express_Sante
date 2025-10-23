import React from 'react';
import "../style/Accueil.css"
import Headers from '../composants/Headers';
import Footers from '../composants/Footers';
import Services from '../composants/Services';

const Accueil = () => {
    // const showItems = async () => {

    // }
    return (
        <div>
          <Headers />
          <div className="main-content">
            <Services />
          </div>
          <Footers />
        </div>
    );
};

export default Accueil;