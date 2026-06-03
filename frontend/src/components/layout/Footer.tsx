import { Container } from "./Container";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white">
      <Container className="flex flex-col gap-4 py-6 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
        <div className="font-semibold text-brand">Kampüs Otağı</div>
        <div className="flex flex-wrap gap-4">
          <Link to="/universities" className="hover:text-brand">
            Üniversiteler
          </Link>
          <Link to="/universities" className="hover:text-brand">
            Kampüs Yaşamı
          </Link>
          <Link to="/experiences" className="hover:text-brand">
            Deneyimler
          </Link>
        </div>
        <div className="text-xs text-slate-400">© {new Date().getFullYear()} Kampüs Otağı</div>
      </Container>
    </footer>
  );
}

