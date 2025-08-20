import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import SideNav from './components/SideNav';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import DoctorPortal from './pages/DoctorPortal';

import './App.css';

function App() {
  const [sideNavOpen, setSideNavOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 relative overflow-x-hidden">
        {/* Background Elements */}
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-20 right-20 w-96 h-96 bg-green-200 rounded-full opacity-10 blur-3xl" />
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-blue-200 rounded-full opacity-10 blur-3xl" />
        </div>

        <Navbar onMenuClick={() => setSideNavOpen(!sideNavOpen)} />
        <SideNav isOpen={sideNavOpen} onClose={() => setSideNavOpen(false)} />
        
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<LandingPage scrollY={scrollY} />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/doctor-portal" element={<DoctorPortal />} />
          </Routes>
        </AnimatePresence>
      </div>
    </Router>
  );
}

export default App;