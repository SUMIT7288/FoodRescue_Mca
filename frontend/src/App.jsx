
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import Header from "./components/HEADER/Header";
import Footer from "./components/FOOTER/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// Common Pages
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";

// Restaurant Pages
import RestaurantDashboard from "./pages/Restaurant/RestaurantDashboard";
import RestaurantRequests from "./pages/Restaurant/RestaurantRequests";

// NGO Pages
import NGODashboard from "./pages/NGO/NGODashboard";
import MyRequests from "./pages/NGO/MyRequests";

// Admin Pages
import AdminDashboard from "./pages/Admin/AdminDashboard";

import "./App.css";
import "./styles/global.css";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Header />

        <main>
          <Routes>
            {/* Common Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Restaurant Routes */}
            <Route
              path="/restaurant-dashboard"
              element={
                <ProtectedRoute allowedRole="RESTAURANT">
                  <RestaurantDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/restaurant-requests"
              element={
                <ProtectedRoute allowedRole="RESTAURANT">
                  <RestaurantRequests />
                </ProtectedRoute>
              }
            />

            {/* NGO Routes */}
            <Route
              path="/ngo-dashboard"
              element={
                <ProtectedRoute allowedRole="NGO">
                  <NGODashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/my-requests"
              element={
                <ProtectedRoute allowedRole="NGO">
                  <MyRequests />
                </ProtectedRoute>
              }
            />

            {/* Admin Route */}
            <Route
              path="/admin-dashboard"
              element={
                <ProtectedRoute allowedRole="ADMIN">
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            {/* Not Found Route */}
            <Route
              path="*"
              element={
                <div className="not-found">
                  <h1>404</h1>
                  <h2>Page Not Found</h2>
                  <p>The page you are looking for does not exist.</p>
                </div>
              }
            />
          </Routes>
        </main>

        <Footer />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
