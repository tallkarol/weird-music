import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import Events from './pages/Events'
import Artists from './pages/Artists'
import Services from './pages/Services'
import ArtistManagement from './pages/ArtistManagement'
import EventManagement from './pages/EventManagement'
import RecordingStudioSessions from './pages/RecordingStudioSessions'
import Media from './pages/Media'
import Photos from './pages/Photos'
import Blog from './pages/Blog'
import LiveStreams from './pages/LiveStreams'
import Studios from './pages/Studios'
import SweetheartProductions from './pages/SweetheartProductions'
import Contact from './pages/Contact'

function AppContent() {
  const location = useLocation()
  
  return (
    <div className="min-h-screen flex flex-col bg-pulp-ivory">
      <Header />
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/events" element={<Events />} />
            <Route path="/artists" element={<Artists />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/artist-management" element={<ArtistManagement />} />
            <Route path="/services/event-management" element={<EventManagement />} />
            <Route path="/services/recording-studio-sessions" element={<RecordingStudioSessions />} />
            <Route path="/studios" element={<Studios />} />
            <Route path="/sweetheart-productions" element={<SweetheartProductions />} />
            <Route path="/media" element={<Media />} />
            <Route path="/photos" element={<Photos />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/live-streams" element={<LiveStreams />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App
