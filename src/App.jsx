import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Navbar from './components/Navbar'
import AuthBackground from './components/AuthBackground'

// Pages
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import SubscriptionDetail from './pages/SubscriptionDetail'
import AddSubscription from './pages/AddSubscription'

const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          {/* Global Auth Background (Persistent across /login and /register) */}
          <AuthRoutesBackground />
          <Navbar />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/subscription/:id"
              element={
                <ProtectedRoute>
                  <SubscriptionDetail />
                </ProtectedRoute>
              }
            />
            <Route
              path="/add-subscription"
              element={
                <ProtectedRoute>
                  <AddSubscription />
                </ProtectedRoute>
              }
            />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  )
}

const AuthRoutesBackground = () => {
  const location = useLocation();
  if (['/login', '/register'].includes(location.pathname)) {
    return <AuthBackground />;
  }
  return null;
};

export default App
