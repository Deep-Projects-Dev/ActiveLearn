// import react router
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./Home";

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Homepage */}
        <Route path="/" element={<Home />} />

        {/* Unknown routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}