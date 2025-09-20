import  { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from './store';
import { loadTheme } from './store/slices/themeSlice';
import { loadLanguage } from './store/slices/languageSlice';

// Layout Components
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import Chatbot from './components/Common/Chatbot';

// Pages
import Home from './pages/Home';
import Features from './pages/Features';
import Hospitals from './pages/Hospitals';
import QRScanner from './pages/QRScanner';
import HealthCard from './pages/HealthCard';
import MigrantDashboard from './pages/Dashboard/MigrantDashboard';
import OutbreakAlerts from './pages/OutbreakAlerts';
import Login from './pages/Auth/Login';
import Signup from './pages/Auth/Signup';
import AdminDashboard from './pages/AdminDashboard';
import HospitalDashboard from './pages/HospitalDashboard';

function App() {
  const dispatch = useDispatch();
  const { darkMode } = useSelector((state: RootState) => state.theme);

  useEffect(() => {
    dispatch(loadTheme());
    dispatch(loadLanguage());
  }, [dispatch]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <Router>
      <div className="min-h-screen bg-base-100 text-neutral smooth-transition">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/features" element={<Features />} />
            <Route path="/hospitals" element={<Hospitals />} />
            <Route path="/outbreak-alerts" element={<OutbreakAlerts />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/dashboard" element={<MigrantDashboard />} />
            <Route path="/profile" element={<div className="min-h-screen flex items-center justify-center"><h1 className="text-4xl font-bold text-gradient">Profile Page - Coming Soon</h1></div>} />
            <Route path="/settings" element={<div className="min-h-screen flex items-center justify-center"><h1 className="text-4xl font-bold text-gradient">Settings Page - Coming Soon</h1></div>} />
            <Route path="/health-card" element={<HealthCard />} />
            <Route path="/qr-scanner" element={<QRScanner />} />
            <Route path="/hospital-dashboard" element={<HospitalDashboard />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
          </Routes>
        </main>
        <Footer />
        <Chatbot />
      </div>
    </Router>
  );
}

export default App;