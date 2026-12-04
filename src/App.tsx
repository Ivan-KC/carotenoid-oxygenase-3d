import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";

import HomePage from "./pages/HomePage";
import CaroteneSimulationPage from "./pages/CaroteneSimulationPage";
import ProteinStructurePage from "./pages/ProteinStructurePage";

import type { Language } from "./i18n/types";

import "./styles/global.css";

function App() {
  const [language, setLanguage] = useState<Language>("es");

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <main className="app">
        <div className="app-content">
          <Header
            language={language}
            onLanguageChange={setLanguage}
          />

          <Routes>
            <Route
              path="/"
              element={<HomePage language={language} />}
            />

            <Route
              path="/carotene-simulation"
              element={
                <CaroteneSimulationPage language={language} />
              }
            />

            <Route
              path="/protein-structure"
              element={
                <ProteinStructurePage language={language} />
              }
            />
          </Routes>
        </div>
      </main>
    </BrowserRouter>
  );
}

export default App;