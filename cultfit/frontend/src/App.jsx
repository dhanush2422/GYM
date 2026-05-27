import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import Footer from './components/Footer';
import Home from './pages/Home';
import Profile from './pages/Profile';

function AppContent() {
  const [authOpen, setAuthOpen] = useState(false);

  return (
    <>
      <Navbar onLoginClick={() => setAuthOpen(true)} />
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />

      <Routes>
        <Route path="/" element={<Home onLoginClick={() => setAuthOpen(true)} />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/my-bookings" element={<Profile />} />
        <Route path="/fitness" element={<div className="min-h-screen flex items-center justify-center pt-16"><h1 className="section-heading">Fitness <span className="gradient-text">Coming Soon</span></h1></div>} />
        <Route path="/sports" element={<div className="min-h-screen flex items-center justify-center pt-16"><h1 className="section-heading">Sports <span className="gradient-text">Coming Soon</span></h1></div>} />
        <Route path="/store" element={<div className="min-h-screen flex items-center justify-center pt-16"><h1 className="section-heading">Store <span className="gradient-text">Coming Soon</span></h1></div>} />
      </Routes>

      <Footer />

      <Toaster position="top-right" toastOptions={{
        style: { background: '#252830', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' },
        success: { iconTheme: { primary: '#FF3A5C', secondary: '#fff' } }
      }} />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}
