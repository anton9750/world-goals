import { Route, Routes } from "react-router-dom";
import { Contact } from "../pages/Contact/Contact";
import { CustomGoal } from "../pages/CustomGoal/CustomGoal";
import { Education } from "../pages/Education/Education";
import { Faq } from "../pages/Faq/Faq";
import { Home } from "../pages/Home/Home";
import { Login } from "../pages/Login/Login";
import { Goal } from "../pages/Goal/Goal";

import { NoPage } from "../pages/NoPage/NoPage";

export const Router = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/maal/:id" element={<Goal />} />
    <Route path="/undervisning" element={<Education />} />
    <Route path="/byg-dit-eget-maal" element={<CustomGoal />} />
    <Route path="/faq" element={<Faq />} />
    <Route path="/kontakt" element={<Contact />} />
    <Route path="/login" element={<Login />} />
    {/* Catch any unknown URL and show the not found page. */}
    <Route path="*" element={<NoPage />} />
  </Routes>
);
