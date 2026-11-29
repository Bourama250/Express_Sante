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
import AddService from "./composants/AddService";
import Dashboard from "./Pages/Dashboard";
import Login from "./Pages/Login";
import { AuthProvider } from "./auth/AuthContext";
import RequireAuth from "./composants/RequireAuth";
import UserFormRoute from "./composants/UserFormRoute";

function App() {
  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="*" element={<Accueil />} />

          <Route path="/services" element={<Services />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/agence" element={<Agences />} />
          <Route path="/login" element={<Login />} />
          <Route path="/add" element={<UserFormRoute />} />
          <Route
            path="/addservice"
            element={<RequireAuth roles={["admin"]}><AddService /></RequireAuth>}
          />
          <Route path="/service" element={<Service />} />

          <Route path="/reserver" element={<BookingFormPage />} />
          <Route
            path="/calendar"
            element={<RequireAuth roles={["admin", "superviseur", "agent"]}><Calendar /></RequireAuth>}
          />
          <Route path="/header" element={<Headers />} />
          <Route path="/patient" element={<RequireAuth roles={["patient"]}><Dashboard /></RequireAuth>} />
          <Route path="/sup" element={<RequireAuth roles={["superviseur"]}><Dashboard /></RequireAuth>} />
          <Route path="/agentsante" element={<RequireAuth roles={["agent"]}><Dashboard /></RequireAuth>} />
          <Route path="/admin" element={<RequireAuth roles={["admin"]}><Dashboard /></RequireAuth>} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
