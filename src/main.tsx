import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import App from "./app/App.tsx";
import Collection from "./app/pages/Collection.tsx";
import AllCollections from "./app/pages/AllCollections.tsx";
import Expertise from "./app/pages/Expertise.tsx";
import Contact from "./app/pages/Contact.tsx";
import About from "./app/pages/About.tsx";
import RawMinerals from "./app/pages/RawMinerals.tsx";
import IndustrialMinerals from "./app/pages/IndustrialMinerals.tsx";
import "./styles/index.css";

createRoot(document.getElementById("root")!).render(
  <Router>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/collection" element={<Collection />} />
      <Route path="/all-collections" element={<AllCollections />} />
      <Route path="/expertise" element={<Expertise />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/about" element={<About />} />
      <Route path="/raw-minerals" element={<RawMinerals />} />
      <Route path="/industrial-minerals" element={<IndustrialMinerals />} />
    </Routes>
  </Router>
);
