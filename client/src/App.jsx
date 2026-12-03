import { Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing.jsx';
import Register from './pages/Register.jsx';
import Login from './pages/Login.jsx';
import Scan from './pages/Scan.jsx';
import Result from './pages/Result.jsx';
import History from './pages/History.jsx';
import Profile from './pages/Profile.jsx';

// Screens inside the app need a logged-in user. Without a token we send them to log in.
function Private({ children }) {
  if (!localStorage.getItem('token')) {
    return <Navigate to="/login" />;
  }
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/scan" element={<Private><Scan /></Private>} />
      <Route path="/result/:id" element={<Private><Result /></Private>} />
      <Route path="/history" element={<Private><History /></Private>} />
      <Route path="/profile" element={<Private><Profile /></Private>} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
