import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Process from './components/Process';
import UseCases from './components/UseCases';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Grants from './pages/Grants';
import Dashboard from './pages/Dashboard';

function LandingPage() {
  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
      
      {/* Navbar - Sticky & Glassmorphic */}
      <Navbar />

      {/* Main Sections Wrapper */}
      <main className="relative">
        
        {/* Floating background gradient nodes across the landing page */}
        <div className="absolute top-1/10 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] glow-blob-indigo opacity-[0.08] filter blur-[150px] pointer-events-none rounded-full" />
        <div className="absolute top-1/3 left-1/4 w-[800px] h-[800px] glow-blob-violet opacity-[0.05] filter blur-[130px] pointer-events-none rounded-full" />
        <div className="absolute top-2/3 right-1/4 w-[900px] h-[900px] glow-blob-emerald opacity-[0.04] filter blur-[140px] pointer-events-none rounded-full" />

        {/* Hero Section */}
        <Hero />

        {/* Features Section */}
        <Features />

        {/* Process Timeline Section */}
        <Process />

        {/* Use Cases (Grantees & Grantors Switcher) */}
        <UseCases />

        {/* Testimonials Grid Section */}
        <Testimonials />

        {/* Pricing Section */}
        <Pricing />

        {/* FAQ Accordion Section */}
        <FAQ />
      </main>

      {/* Footer Section */}
      <Footer />

    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/grants" element={<Grants />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}
