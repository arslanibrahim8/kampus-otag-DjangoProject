import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppShell } from "../app/AppShell";
import Landing from "../pages/Landing";
import Universities from "../pages/Universities";
import UniversityDetail from "../pages/UniversityDetail";
import Experiences from "../pages/Experiences";
import Forum from "../pages/Forum";
import News from "../pages/News";
import Events from "../pages/Events";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Profile from "../pages/Profile";
import { useAppSelector } from "../state/hooks";

function RequireAuth({ children }: { children: JSX.Element }) {
  const { user, accessToken } = useAppSelector((s) => s.auth);
  if (!user && !accessToken) return <Navigate to="/login" replace />;
  return children;
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<Landing />} />
          <Route path="/forum" element={<Forum />} />
          <Route path="/forum/:id" element={<Forum />} />
          <Route path="/news" element={<News />} />
          <Route path="/events" element={<Events />} />
          <Route path="/universities" element={<Universities />} />
          <Route path="/universities/:id" element={<UniversityDetail />} />
          <Route path="/experiences" element={<Experiences />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/profile"
            element={
              <RequireAuth>
                <Profile />
              </RequireAuth>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
