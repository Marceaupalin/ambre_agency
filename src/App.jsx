import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { DataProvider } from './contexts/DataContext';
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';
import Dashboard from './pages/Dashboard/Dashboard';
import Users from './pages/Users/Users';
import Projects from './pages/Projects/Projects';
import Offers from './pages/Offers/Offers';
import './App.css';

function App() {
  return (
    <DataProvider>
      <Router>
        <div className="app">
          <Sidebar />
          <div className="main-content">
            <Routes>
              <Route path="/" element={
                <>
                  <Header title="Dashboard" />
                  <Dashboard />
                </>
              } />
              <Route path="/users" element={
                <>
                  <Header title="Gestion des Clients" />
                  <Users />
                </>
              } />
              <Route path="/projects" element={
                <>
                  <Header title="Gestion des Projets" />
                  <Projects />
                </>
              } />
              <Route path="/offers" element={
                <>
                  <Header title="Gestion des Offres" />
                  <Offers />
                </>
              } />
            </Routes>
          </div>
        </div>
      </Router>
    </DataProvider>
  );
}

export default App;
