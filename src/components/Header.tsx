import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { DOCTOR_DETAILS } from '../constants';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Procedures', path: '/procedures' },
    { name: 'Testimonials', path: '/#testimonials' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleLinkClick = (path: string) => {
    if (path.startsWith('/#') && location.pathname === '/') {
      const id = path.substring(2);
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsOpen(false);
  };

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/95 backdrop-blur-md shadow-md py-2'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Link to="/" className="flex flex-col">
                <span className="text-xl font-serif font-bold tracking-tight text-slate-900">
                  DR. REUBEN DE SOUSA
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-amber-600">
                  Plastic & Aesthetic Surgeon
                </span>
              </Link>
            </motion.div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  whileHover={{ scale: 1.1 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => handleLinkClick(link.path)}
                    className={cn(
                      'text-sm font-medium transition-colors hover:text-orange-500 text-black',
                      location.pathname === link.path && 'text-orange-500'
                    )}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <Link
                  to="/book"
                  className="bg-orange-500 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-orange-600 transition-all shadow-lg hover:shadow-orange-600/20"
                >
                  Book Consultation
                </Link>
              </motion.div>
            </nav>

            {/* Mobile Menu Button */}
            <div className="flex items-center md:hidden">
              <button
                className="p-2 text-black hover:text-orange-500 transition-colors flex items-center space-x-2 border border-slate-200 rounded-full px-4"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle menu"
              >
                <span className="text-xs font-bold uppercase tracking-widest">Menu</span>
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-white/95 backdrop-blur-lg z-[60] md:hidden overflow-y-auto"
          >
            <div className="flex flex-col min-h-screen pt-24 px-6 pb-12">
              <div className="flex justify-end mb-8">
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-black hover:text-orange-500 transition-colors flex items-center space-x-2"
                >
                  <span className="text-xs font-bold uppercase tracking-widest">Close</span>
                  <X size={28} />
                </button>
              </div>
              <div className="space-y-4">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ x: 10 }}
                  >
                    <Link
                      to={link.path}
                      className={cn(
                        "text-3xl font-serif text-black border-b border-slate-100 pb-4 block transition-colors hover:text-orange-500",
                        location.pathname === link.path && "text-orange-500 border-orange-100"
                      )}
                      onClick={() => handleLinkClick(link.path)}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </div>
              <div className="mt-8">
                <Link
                  to="/book"
                  className="bg-orange-500 text-white py-5 rounded-2xl text-center text-xl font-bold block shadow-xl shadow-orange-500/20"
                  onClick={() => setIsOpen(false)}
                >
                  Book Consultation
                </Link>
              </div>
              <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col items-center space-y-4">
                <p className="text-xs uppercase tracking-widest text-slate-400 font-bold">Get in Touch</p>
                <a href={`tel:${DOCTOR_DETAILS.phone}`} className="text-xl font-medium text-slate-900">
                  {DOCTOR_DETAILS.phone}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
