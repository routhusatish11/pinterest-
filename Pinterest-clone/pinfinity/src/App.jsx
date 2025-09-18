import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Home from "./pages/Home";
import CreatePin from "./pages/CreatePin";
import Profile from "./pages/Profile";
import TopBar from "./components/TopBar";
import Landing from "./pages/LandingPage";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";
import PinDetails from "./pages/PinDetails";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Landing page */}
          <Route
            path="/"
            element={
              <PublicRoute>
                <Landing />
              </PublicRoute>
            }
          />

          {/* Auth pages */}
          <Route
            path="/signup"
            element={
              <PublicRoute>
                <Signup />
              </PublicRoute>
            }
          />
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />

          {/* Home feed */}
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <>
                  <TopBar />
                  <Home />
                </>
              </ProtectedRoute>
            }
          />

          {/* Create pin */}
          <Route
            path="/create"
            element={
              <ProtectedRoute>
                <>
                  <TopBar />
                  <CreatePin />
                </>
              </ProtectedRoute>
            }
          />

          {/* Profile */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <>
                  <TopBar />
                  <Profile />
                </>
              </ProtectedRoute>
            }
          />

          {/* Pin details */}
          <Route
            path="/pin/:id"
            element={
              <ProtectedRoute>
                <>
                  <TopBar />
                  <PinDetails />
                </>
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
