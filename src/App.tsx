import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import VerifyBatch from './pages/VerifyBatch';
import NotFound from './pages/NotFound';
import About from './pages/About';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="glass sticky top-0 z-[100] border-b border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2 hover:opacity-80 transition-opacity">
              <img src="/logo_brown.png" alt="CinnamonChain" className="w-10 h-10" />
              <span className="text-2xl font-bold tracking-tight text-primary">CINNAMON<span className="text-accent font-light">CHAIN</span></span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-primary/70 hover:text-primary font-medium transition-colors">Home</Link>
            <Link to="/about" className="text-primary/70 hover:text-primary font-medium transition-colors">About Us</Link>
            <Link to="/" className="btn-primary scale-90">Verify Now</Link>
          </div>

          <div className="flex md:hidden items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-primary p-2">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div
          className="md:hidden glass border-t border-black/5 overflow-hidden animate-slideDown"
          style={{ willChange: 'height, opacity' }}
        >
          <div className="px-4 pt-2 pb-6 space-y-2">
            <Link to="/" className="block px-3 py-4 text-lg font-medium text-primary border-b border-black/5">Home</Link>
            <Link to="/about" className="block px-3 py-4 text-lg font-medium text-primary border-b border-black/5">About Us</Link>
            <div className="pt-4">
              <Link to="/" className="w-full btn-primary text-lg block text-center">Verify Now</Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-primary text-surface py-12 px-6">
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <img src="/logo_brown.png" alt="CinnamonChain" className="w-8 h-8" />
          <span className="text-2xl font-bold tracking-tight">CINNAMON<span className="text-accent font-light">CHAIN</span></span>
        </Link>

        <div className="flex items-center gap-8">
          <Link to="/" className="hover:text-accent transition-colors font-medium">Home</Link>
          <Link to="/about" className="hover:text-accent transition-colors font-medium">About Us</Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-surface/10 text-center text-surface/40 text-sm">
        © {new Date().getFullYear()} CinnamonChain. All rights reserved. Secured by Blockchain Technology.
      </div>
    </div>
  </footer>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col grainy">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/verify/:batchNo" element={<VerifyBatch />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
