import { Outlet } from "react-router-dom";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { useAppSelector } from "../state/hooks";

export function AppShell() {
  const { theme } = useAppSelector((s) => s.ui);

  return (
    <div className={theme === "dark" ? "dark" : ""}>
      <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-[#0a0f1e]">
        <Header />
        <main className="flex-1 animate-fade-in">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}
