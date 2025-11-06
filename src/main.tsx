import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./pages/App.tsx";
import { BrowserRouter, Route, Routes } from "react-router";
import PizzaPage from "./pages/PizzaPage.tsx";
import CreatePage from "./pages/CreatePage.tsx";
import ModifyPage from "./pages/ModifyPage.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/pizzak/:id" element={<PizzaPage />} />
        <Route path="/pizzak/create" element={<CreatePage />} />
        <Route path="/pizzak/modify/:id" element={<ModifyPage />} />

        <Route path="/pizzak/delete" element={<CreatePage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
