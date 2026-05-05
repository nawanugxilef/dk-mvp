import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

// Pages
import LoginPage          from "./pages/LoginPage";
import HomePage           from "./pages/doorknocker/HomePage";
import HouseholdDetailPage from "./pages/doorknocker/HouseholdDetailPage";
import VisitFormPage      from "./pages/doorknocker/VisitFormPage";
import AdminHouseholdsPage from "./pages/admin/AdminHouseholdsPage";
import AdminTasksPage     from "./pages/admin/AdminTasksPage";

export default function App() {
  const stored = localStorage.getItem("dk_user");
  const [user, setUser] = useState(stored ? JSON.parse(stored) : null);

  function login(u) {
    localStorage.setItem("dk_user", JSON.stringify(u));
    setUser(u);
  }

  function logout() {
    localStorage.removeItem("dk_user");
    setUser(null);
  }

  if (!user) return <LoginPage onLogin={login} />;

  const isAdmin = user.role === "admin" || user.role === "coordinator";

  return (
    <BrowserRouter>
      <div>
        <nav style={{ padding: "10px", borderBottom: "1px solid #ccc", marginBottom: "16px" }}>
          <strong>Doorknock MVP</strong>
          {" · "}
          Logged in as <strong>{user.name}</strong> ({user.role})
          {" · "}
          {isAdmin && <><a href="/admin/households">Households</a>{" | "}<a href="/admin/tasks">Assign Tasks</a>{" | "}</>}
          {!isAdmin && <><a href="/">My Tasks</a>{" | "}</>}
          <button onClick={logout}>Logout</button>
        </nav>

        <div style={{ padding: "0 16px" }}>
          <Routes>
            {isAdmin ? (
              <>
                <Route path="/admin/households" element={<AdminHouseholdsPage />} />
                <Route path="/admin/tasks"       element={<AdminTasksPage user={user} />} />
                <Route path="*" element={<Navigate to="/admin/households" />} />
              </>
            ) : (
              <>
                <Route path="/"                      element={<HomePage user={user} />} />
                <Route path="/household/:id"          element={<HouseholdDetailPage />} />
                <Route path="/visit/:taskId/:householdId" element={<VisitFormPage user={user} />} />
                <Route path="*" element={<Navigate to="/" />} />
              </>
            )}
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}
