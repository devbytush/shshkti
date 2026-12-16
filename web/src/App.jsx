import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingHelp from './components/FloatingHelp';
import Home from './pages/Home';
import Schemes from './pages/Schemes';
import Scholarships from './pages/Scholarships';
import SchemeDetails from './pages/SchemeDetails';
import Education from './pages/Education';
import Rights from './pages/Rights';
import Finance from './pages/Finance';
import Entrepreneurship from './pages/Entrepreneurship';
import Health from './pages/Health';
import About from './pages/About';
import AgePhasePage from './pages/AgePhasePage';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/schemes" element={<Schemes />} />
        <Route path="/scholarships" element={<Scholarships />} />
        <Route path="/finder" element={<Navigate to="/schemes" replace />} />
        <Route path="/scheme/:id" element={<SchemeDetails />} />
        <Route path="/education" element={<Education />} />
        <Route path="/rights" element={<Rights />} />
        <Route path="/finance" element={<Finance />} />
        <Route path="/entrepreneurship" element={<Entrepreneurship />} />
        <Route path="/health" element={<Health />} />
        <Route path="/about" element={<About />} />
        <Route path="/life-stage/:phaseId" element={<AgePhasePage />} />
      </Routes>
      <Footer />
      <FloatingHelp />
    </Router>
  );
}

export default App;
