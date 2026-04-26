import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import LandingPage from './pages/LandingPage';
import TrainingPage from './pages/TrainingPage';
import EquipmentPage from './pages/EquipmentPage';
import MembershipPage from './pages/MembershipPage';
import LocationPage from './pages/LocationPage';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

// Helper component to scroll to top on route change
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    } else {
      // Handle anchor links
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="dark min-h-screen bg-[#080808] text-[#f2f2f2] font-sans selection:bg-orange-600/30 selection:text-orange-200 overflow-x-hidden relative">
        {/* Background Graphic Elements */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-0 right-[20%] w-[1px] h-full bg-neutral-900/50"></div>
          <div className="absolute top-[40%] left-0 w-full h-[1px] bg-neutral-900/50"></div>
        </div>

        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/training" element={<TrainingPage />} />
            <Route path="/equipment" element={<EquipmentPage />} />
            <Route path="/membership" element={<MembershipPage />} />
            <Route path="/location" element={<LocationPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}
