import Programmes from "./composants/Programmes";
import Ajoutpatient from "./composants/Ajoutpatient";
import Listerpatient from "./composants/Listerpatient";
import Examen from "./composants/Examen";
import Noudossier from "./composants/Noudossier";
import Comptabilite from "./composants/Comptabilite";
import Messagerie from "./composants/Messagerie";
import Intervention from "./composants/Intervention";
import Ordonnance from "./composants/Ordonnance";
import Services from "./composants/Services";
import Agences from "./composants/Agences";
import Blog from "./composants/Blog";
import Reservation from "./composants/Reservation";
import Accueil from "./Pages/Accueil";
import Agentsante from "./Pages/Agentsante";
import Patient from "./Pages/Patient";
import { BrowserRouter,Routes,Route } from "react-router-dom";
import Consultations from "./composants/Consultations";
import Login from "./Pages/Login";
import Servicelist from "./composants/Servicelist";



function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='patient' element={<Patient />} />
      <Route path='agentsante' element={<Agentsante />} />
      <Route path='*' element={<Accueil />} />
      <Route path='accueil' element={<Accueil />} />
      <Route path='ajoutpatient' element={<Ajoutpatient />} />
      <Route path='listerpatient' element={<Listerpatient />} />
      <Route path='programme' element={<Programmes />} />
      <Route path='consultations' element={<Consultations />} />
      <Route path='examen' element={<Examen />} />
      <Route path='nouvdossier' element={<Noudossier />} />
      <Route path='comptabilite' element={<Comptabilite />} />
      <Route path='messagerie' element={<Messagerie />} />
      <Route path='intervention' element={<Intervention />} />
      <Route path='ordonnance' element={<Ordonnance />} />
      <Route path='services' element={<Services />} />
      <Route path='agences' element={<Agences />} />
      <Route path='blog' element={<Blog />} />
      <Route path='reservation' element={<Reservation />} />
      <Route path='login' element={<Login />} />
      <Route path='servicelist' element={<Servicelist />} />


    </Routes>
    
    
    
    </BrowserRouter>
    
  );
}

export default App;
