
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/common/ProtectedRoute";
import PublicRoute from "./components/common/PublicRoute";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import AppLayout from "./components/layout/AppLayout";
import Dashboard from "./pages/dashboard/Dashboard";
import Applications from "./components/applications/Applications";
import KanbanBoard from "./pages/applications/KanbanBoard";
import Calendar from "./pages/calendar/Calendar";
import Reminders from "./pages/reminders/Reminders";
import Analyzer from "./pages/analyzer/Analyzer";

function ComingSoon({ title }) {
  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-10 text-center">
      <h2 className="text-xl font-bold text-[#111827]">{title}</h2>
      <p className="mt-2 text-sm text-[#64748B]">
        We're building something great. Coming soon!
      </p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<PublicRoute />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/applications" element={<Applications />} />
              <Route path="board" element={<KanbanBoard />} />
              <Route path="calendar" element={<Calendar />} />
              <Route path="reminders" element={<Reminders />} />
              <Route path="analyzer" element={<Analyzer />} />
            </Route>
          </Route>

          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
