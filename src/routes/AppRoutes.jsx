import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Notes from "../pages/Notes";

function AppRoutes() {
  return (
    <Routes>
      {/* Default page */}
      <Route path="/" element={<Navigate to="/notes" replace />} />

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Notes */}
      <Route path="/notes" element={<Notes />} />

      {/* Unknown URL */}
      <Route path="*" element={<Navigate to="/notes" replace />} />
    </Routes>
  );
}

export default AppRoutes;