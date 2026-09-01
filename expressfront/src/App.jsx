import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Accueil from "./Pages/Accueil";
import Services from "./composants/Services";
import Agences from "./composants/Agences";
import Blog from "./composants/Blog";
import BookingFormPage from "./composants/BookingFormPage";
import Service from "./composants/Service";
import Calendar from "./composants/Calendar";
import Headers from "./composants/Headers";
import Ajoutpatient from "./composants/Ajoutpatient";
import AddService from "./composants/AddService";
import Login from "./Pages/Login";
import Dashboard from "./Pages/Dashboard";
import OAuthSuccess from "./Pages/OAuthSuccess";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="*" element={<Accueil />} />

        <Route path="/services" element={<Services />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/agence" element={<Agences />} />
        <Route path="/add" element={<Ajoutpatient />} />
        <Route path="/addservice" element={<AddService />} />
        <Route path="/service" element={<Service />} />

        <Route path="/login" element={<Login />} />
        <Route path="/reserver" element={<BookingFormPage />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/header" element={<Headers />} />
        <Route path="/patient" element={<Dashboard />} />
        <Route path="/sup" element={<Dashboard />} />
        <Route path="/agentsante" element={<Dashboard />} />
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/oauth-success" element={<OAuthSuccess />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
