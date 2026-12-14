import { Routes, Route, Navigate } from "react-router-dom";
import Home from "pages/Home";
import Menu from "pages/Menu";
import Holidays from "pages/Holidays";
import CakeBuilder from "pages/CakeBuilder";
import Events from "pages/Events";
import Story from "pages/Story";
import Delivery from "pages/Delivery";
import Contact from "pages/Contact";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/holidays" element={<Holidays />} />
      <Route path="/cakes" element={<CakeBuilder />} />
      <Route path="/events" element={<Events />} />
      <Route path="/story" element={<Story />} />
      <Route path="/shipping" element={<Delivery />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<Navigate to="/" replace />} />
      
    </Routes>
  );
}
