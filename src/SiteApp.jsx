import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import News from './pages/News'
import ServicesPage from './pages/Services'
import ConferencesPage from './pages/Conferences'
import ExpertisePage from './pages/Expertise'
import ContactPage from './pages/ContactPage'
import NewsArticlePage from './pages/NewsArticlePage'
import JobDetails from './pages/JobDetails'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/news" element={<News />} />
        <Route path="/news/:id" element={<NewsArticlePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/conferences" element={<ConferencesPage />} />
        <Route path="/expertise" element={<ExpertisePage />} />
        <Route path="/careers/:id" element={<JobDetails />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </Router>
  )
}

export default App
