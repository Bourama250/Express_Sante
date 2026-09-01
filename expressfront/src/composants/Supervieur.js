import React from "react";

import { useState } from "react";
const Supervieur = () => {
  const [activeSection, setActiveSection] = useState("dashboard");
  return (
    <div className="pages">
      <div className="main-card">
        <aside className="sidebar">
          <div className="brand">
            <div className="brand-icon">+</div>
            <span>Superviseur</span>
          </div>

          <nav className="menu">
            <div
              className="menu-item active"
              onClick={() => setActiveSection("dashboard")}
            >
              <img src="ad1.png" alt="" />
              Tableau de bord
            </div>
            <div
              className="menu-item"
              onClick={() => setActiveSection("patients")}
            >
              <img src="ad2.png" alt="" />
              Personnel
            </div>
            <div
              className="menu-item"
              onClick={() => setActiveSection("dashboard")}
            >
              <img src="s3.png" alt="" />
              Etabblissement
            </div>
            <div
              className="menu-item"
              onClick={() => setActiveSection("rendezvous")}
            >
              <img src="ad4.png" alt="" />
              Rendez-vous
            </div>
            <div
              className="menu-item"
              onClick={() => setActiveSection("dashboard")}
            >
              <img src="s5.png" alt="" />
              Rapports
            </div>
            <div
              className="menu-item"
              onClick={() => setActiveSection("messagerie")}
            >
              <img src="s6.png" alt="" />
              Messages
            </div>
          </nav>
        </aside>

        <main className="contents">
          <h1 className="page-title">Tableau de bord</h1>

          <div className="cards-grid">
            <div className="card">
              <h3>Patients du jour</h3>
            </div>

            <div
              className={`card ${activeSection === "rendezvous" ? "active" : ""}`}
            >
              <h3>Rendez-vous</h3>
            </div>

            <div className="card">
              <h3>Alertes urgentes</h3>
            </div>

            <div
              className={`card ${activeSection === "messagerie" ? "active" : ""}`}
            >
              <h3>Messagerie</h3>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Supervieur;
