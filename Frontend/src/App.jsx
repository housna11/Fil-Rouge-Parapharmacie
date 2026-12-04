import './App.css';
import { Toaster } from "react-hot-toast";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import TiroirPanier from './Components/client/TiroirPanier';
import Navbar from './Components/Navbar';
import Accueil from './Pages/Accueil';
import Connexion from './Pages/Connexion';
import Inscription from './Pages/Inscription';
import Catalogue from './Components/Catalogue';
import Dashboard from '../src/Pages/admin/Dashboard';
import Detail from './Pages/Detail';
import Panier from './Pages/Panier';
import AdminLayout from '../src/layouts/AdminLayout';
import Avis from '../src/Pages/admin/Avis';
import Products from '../src//Pages/admin/Products'
import Commandes from '../src/Pages/admin/Commandes';
import Contact from './Pages/Contact';
import ConditionsVente from '../src/Pages/ConditionsVente';
import PolitiqueConfidentialite from '../src/Pages/PolitiqueConfidentialite';
import Apropos from '../src/Pages/Apropos';
function App() {
  return (
    <Router>
      <Toaster position="top-right" />
      <TiroirPanier />
      <Routes>

        {/* Client */}
        <Route path="/" element={<><Navbar /><Accueil /></>} />
        <Route path="/connexion" element={<><Navbar /><Connexion /></>} />
        <Route path="/inscription" element={<><Navbar /><Inscription /></>} />
        <Route path="/catalogues" element={<><Navbar /><Catalogue /></>} />
        <Route path="/detail/:id" element={<><Navbar /><Detail /></>} />
        <Route path="/panier" element={<><Navbar /><Panier /></>} />
        <Route path="/contact" element={<><Navbar /><Contact /></>} />
        <Route path="/conditions-vente" element={<ConditionsVente />} />
        <Route path="/politique-confidentialite" element={<PolitiqueConfidentialite />} />
        <Route path="/apropos" element={<Apropos />} />


        {/* Admin */}
        <Route element={<AdminLayout />}>
          <Route path="/dashboard" element={<Dashboard/>} />
          <Route path="/admin/avis" element={<Avis />} />
          <Route path="/admin/produits" element={<Products />} />
          <Route path="/admin/commandes" element={<Commandes />} />
        </Route>

      </Routes>
    </Router>
  );
}

export default App;
