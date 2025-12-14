import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { DataProvider } from './contexts/DataContext';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import CRMLayout from './layouts/CRMLayout';
import Header from './components/Layout/Header';
import Dashboard from './pages/Dashboard/Dashboard';
import Users from './pages/Users/Users';
import Projects from './pages/Projects/Projects';
import Offers from './pages/Offers/Offers';

// Site Pages
import Home from './pages/Site/Home';
import News from './pages/Site/News';
import NewsArticlePage from './pages/Site/NewsArticlePage';
import ServicesPage from './pages/Site/Services';
import ConferencesPage from './pages/Site/Conferences';
import ExpertisePage from './pages/Site/Expertise';
import JobDetails from './pages/Site/JobDetails';
import ContactPage from './pages/Site/ContactPage';

import './site.css'; // Import Site Styles first
import './App.css'; // Import CRM Styles (overrides if necessary)

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <LanguageProvider>
          <Router>
            <Routes>
              {/* --- Public Site Routes --- */}
              <Route path="/" element={<Home />} />
              <Route path="/news" element={<News />} />
              <Route path="/news/:id" element={<NewsArticlePage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/conferences" element={<ConferencesPage />} />
              <Route path="/expertise" element={<ExpertisePage />} />
              <Route path="/careers/:id" element={<JobDetails />} />
              <Route path="/contact" element={<ContactPage />} />

              {/* --- Private CRM Routes (Moved to /dashboard) --- */}
              <Route path="/dashboard" element={<CRMLayout />}>
                <Route index element={
                  <>
                    <Header title="Dashboard" />
                    <Dashboard />
                  </>
                } />
                <Route path="users" element={
                  <>
                    <Header title="Gestion des Clients" />
                    <Users />
                  </>
                } />
                <Route path="projects" element={
                  <>
                    <Header title="Gestion des Projets" />
                    <Projects />
                  </>
                } />
                <Route path="offers" element={
                  <>
                    <Header title="Gestion des Offres" />
                    <Offers />
                  </>
                } />
              </Route>

              {/* Optional: Redirect legacy CRM access or handle 404 */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Router>
        </LanguageProvider>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;
