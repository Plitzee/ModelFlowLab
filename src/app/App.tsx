import { useState } from "react";
import { LoginPage, RegisterPage } from "./components/auth";
import { Shell, PageKey } from "./components/shell";
import { DashboardPage } from "./components/pages/Dashboard";
import { MarketDataPage } from "./components/pages/MarketData";
import { DatasetsPage } from "./components/pages/Datasets";
import { ForecastPage } from "./components/pages/Forecast";
import { ModelsPage } from "./components/pages/Models";
import { JobsPage } from "./components/pages/Jobs";
import { SchedulesPage } from "./components/pages/Schedules";
import { AdminPage } from "./components/pages/Admin";
import { SettingsPage } from "./components/pages/Settings";

type AuthView = "login" | "register" | "app";

export default function App() {
  const [view, setView] = useState<AuthView>("login");
  const [page, setPage] = useState<PageKey>("dashboard");

  if (view === "login")
    return <LoginPage onLogin={() => setView("app")} onGoRegister={() => setView("register")} />;
  if (view === "register")
    return <RegisterPage onRegister={() => setView("app")} onGoLogin={() => setView("login")} />;

  return (
    <Shell page={page} setPage={setPage} onLogout={() => setView("login")}>
      {page === "dashboard" && <DashboardPage />}
      {page === "market" && <MarketDataPage />}
      {page === "datasets" && <DatasetsPage />}
      {page === "forecast" && <ForecastPage />}
      {page === "models" && <ModelsPage />}
      {page === "jobs" && <JobsPage />}
      {page === "schedules" && <SchedulesPage />}
      {page === "admin" && <AdminPage />}
      {page === "settings" && <SettingsPage />}
    </Shell>
  );
}
