import AppContent from './components/AppContent/AppContent'
import './App.css'

import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
// import Login from "./pages/Login/Login";
// import Register from "./pages/Register/Register";
import Dashboard from "./pages/Dashboard";
import Goals from "./pages/Goals";
import Profile from "./pages/Profile";
import CalendarPage from "./pages/CalendarPage/CalendarPage";
import Statistics from "./pages/Statistics/Statistics";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

      <Route
        path="/goals"
        element={<Goals />}
      />

      <Route
        path="/calendar"
        element={<CalendarPage />}
      />

      <Route
        path="/statistics"
        element={<Statistics />}
      />

      <Route
        path="/profile"
        element={<Profile />}
      />
    </Routes>
  );
}

export default App;

// export default AppContent
