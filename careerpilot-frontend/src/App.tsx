import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import RegisterPage from "./pages/RegisterPage";

function App() {
  return (
    <Routes>
      {/* Landing Page */}
      <Route
        path="/"
        element={
          <>
            <Navbar />
            <LandingPage />
          </>
        }
      />

      {/* Login Page */}
      <Route path="/login" element={<LoginPage />} />
      {/* Forgot Password Page */}
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      {/* Reset Password Page */}
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      {/* Registration Page */}
      <Route path="/register" element={<RegisterPage />} />
    </Routes>
  );
}

export default App;
