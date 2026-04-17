import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Menu, X, Heart } from 'lucide-react';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white/80 backdrop-blur-md py-4 border-b border-black/5' : 'bg-transparent py-8'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link 
          to="/" 
          className="text-4xl font-cursive tracking-tighter hover:opacity-70 transition-opacity"
          style={{ fontFamily: "'Dancing Script', cursive" }}
        >
          prior
        </Link>

        <nav className="hidden md:flex items-center space-x-12 text-xs uppercase tracking-[0.2em] font-medium">
          <Link to="/" className={`hover:opacity-50 transition-opacity ${location.pathname === '/' ? 'border-b border-black' : ''}`}>Archives</Link>
          <Link to="/brands" className="hover:opacity-50 transition-opacity">Marques</Link>
          <Link to="/about" className="hover:opacity-50 transition-opacity">À propos</Link>
          <button className="hover:opacity-50 transition-opacity">
            <Search size={18} strokeWidth={1.5} />
          </button>
        </nav>

        <button 
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white border-b border-black/5 p-8 flex flex-col space-y-6 text-center uppercase tracking-widest text-sm"
          >
            <Link to="/" onClick={() => setIsMenuOpen(false)}>Archives</Link>
            <Link to="/brands" onClick={() => setIsMenuOpen(false)}>Marques</Link>
            <Link to="/about" onClick={() => setIsMenuOpen(false)}>À propos</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export const Footer = () => (
  <footer className="py-20 border-t border-black/5 bg-white">
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-3xl font-cursive mb-6" style={{ fontFamily: "'Dancing Script', cursive" }}>prior</h2>
          <p className="text-sm text-black/60 max-w-xs leading-relaxed">
            L'archive visuelle de la mode contemporaine. Explorer, découvrir et préserver l'héritage des défilés.
          </p>
        </div>
        <div>
          <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold mb-6">Navigation</h3>
          <ul className="space-y-4 text-xs uppercase tracking-widest text-black/60">
            <li><Link to="/" className="hover:text-black transition-colors">Archives</Link></li>
            <li><Link to="/brands" className="hover:text-black transition-colors">Marques</Link></li>
            <li><Link to="/about" className="hover:text-black transition-colors">À propos</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold mb-6">Social</h3>
          <ul className="space-y-4 text-xs uppercase tracking-widest text-black/60">
            <li><a href="#" className="hover:text-black transition-colors">Instagram</a></li>
            <li><a href="#" className="hover:text-black transition-colors">Twitter</a></li>
            <li><a href="#" className="hover:text-black transition-colors">Pinterest</a></li>
          </ul>
        </div>
      </div>
      <div className="mt-20 pt-8 border-t border-black/5 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] text-black/40">
        <p>© 2026 PRIOR ARCHIVE. TOUS DROITS RÉSERVÉS.</p>
        <div className="flex space-x-8 mt-4 md:mt-0">
          <a href="#">Mentions Légales</a>
          <a href="#">Confidentialité</a>
        </div>
      </div>
    </div>
  </footer>
);
