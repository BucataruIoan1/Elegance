import { Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import HomePage from './components/HomePage/HomePage';
import Navbar from './components/Navbar/Navbar';
import Galery from './components/Galery/Galery';
import Programare from './components/Programare/Programare';
import Contact from './components/Contact/Contact';
import DashboardLogin from './components/DashboardLogin/DashboardLogin';
import Dashboard from './components/Dashboard/Dashboard';
import PageNotFound from './components/PageNotFound/PageNotFound';
import PrivacyPolicy from './components/PrivacyPolicy/PrivacyPolicy';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  const location = useLocation();
  const isDashboardRoute = location.pathname.startsWith('/dashboard');

  return (
    <div className="App">
      <ScrollToTop />
      {!isDashboardRoute && <Navbar />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/galery" element={<Galery variant="full" />} />
        <Route path="/programare" element={<Programare />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/politica-confidentialitate" element={<PrivacyPolicy />} />
        <Route path="/dashboard/login" element={<DashboardLogin />} />
        <Route path="/dashboard/*" element={<Dashboard />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </div>
  );
}

export default App;
