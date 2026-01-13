import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import VerifyBatch from './pages/VerifyBatch';
import { ShieldCheck, Globe, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="glass sticky top-0 z-[100] border-b border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg">
                <ShieldCheck color="#FDF8F3" size={24} />
              </div>
              <span className="text-2xl font-bold tracking-tight text-primary">CINNAMON<span className="text-accent font-light">CHAIN</span></span>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="/" className="text-primary/70 hover:text-primary font-medium transition-colors">Home</a>
            <a href="#" className="text-primary/70 hover:text-primary font-medium transition-colors">About Blockchain</a>
            <button className="btn-primary scale-90">Verify Now</button>
          </div>

          <div className="flex md:hidden items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-primary p-2">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-black/5 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              <a href="/" className="block px-3 py-4 text-lg font-medium text-primary border-b border-black/5">Home</a>
              <a href="#" className="block px-3 py-4 text-lg font-medium text-primary border-b border-black/5">About Blockchain</a>
              <div className="pt-4">
                <button className="w-full btn-primary text-lg">Verify Now</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-primary text-surface py-12 px-6">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
      <div>
        <div className="flex items-center gap-2 mb-6">
          <ShieldCheck color="#A26A3B" size={32} />
          <span className="text-2xl font-bold tracking-tight">CINNAMON<span className="text-accent font-light">CHAIN</span></span>
        </div>
        <p className="text-surface/60 max-w-sm leading-relaxed">
          The ultimate blockchain-powered traceability solution for the finest Ceylon cinnamon.
          Ensuring quality, authenticity, and ethics from farm to your table.
        </p>
      </div>
      <div className="md:justify-self-center">
        <h3 className="text-xl font-semibold mb-6 text-accent">Quick Links</h3>
        <ul className="space-y-4 text-surface/70">
          <li><a href="#" className="hover:text-surface transition-colors">Home</a></li>
          <li><a href="#" className="hover:text-surface transition-colors">Verification Process</a></li>
          <li><a href="#" className="hover:text-surface transition-colors">Privacy Policy</a></li>
        </ul>
      </div>
      <div className="md:justify-self-end">
        <h3 className="text-xl font-semibold mb-6 text-accent">Contact Support</h3>
        <div className="flex items-center gap-2 text-surface/70">
          <Globe size={18} />
          <span>support@cinnamonchain.org</span>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-surface/10 text-center text-surface/40 text-sm">
      © {new Date().getFullYear()} CinnamonChain. All rights reserved. Secured by Blockchain Technology.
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
            <Route path="/verify/:batchNo" element={<VerifyBatch />} />
            <Route path="*" element={<div className="flex flex-col items-center justify-center min-h-[60vh] px-6 text-center">
              <h1 className="text-9xl font-black text-primary/10">404</h1>
              <p className="text-2xl text-primary -mt-8 mb-8">Oops! This batch doesn't exist in our chain.</p>
              <a href="/" className="btn-primary">Return Home</a>
            </div>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
