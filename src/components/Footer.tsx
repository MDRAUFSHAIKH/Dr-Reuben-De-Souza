import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Instagram, Facebook, Linkedin, ArrowRight } from 'lucide-react';
import { DOCTOR_DETAILS, PROCEDURES } from '../constants';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <Link to="/" className="flex flex-col">
              <span className="text-2xl font-serif font-bold text-white tracking-tight">
                DR. REUBEN DE SOUSA
              </span>
              <span className="text-xs uppercase tracking-[0.2em] text-amber-500 font-medium">
                Plastic & Aesthetic Surgeon
              </span>
            </Link>
            <p className="text-sm leading-relaxed">
              {DOCTOR_DETAILS.tagline}
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-amber-500 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-amber-500 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-amber-500 transition-colors"><Linkedin size={20} /></a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/about" className="hover:text-amber-500 transition-colors">About Dr. Reuben</Link></li>
              <li><Link to="/reviews" className="hover:text-amber-500 transition-colors">Patient Reviews</Link></li>
              <li><Link to="/faq" className="hover:text-amber-500 transition-colors">Frequently Asked Questions</Link></li>
            </ul>
          </motion.div>

          {/* Procedures */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Procedures</h4>
            <ul className="space-y-4 text-sm">
              {PROCEDURES.slice(0, 5).map(p => (
                <li key={p.id}>
                  <Link to={`/procedures/${p.slug}`} className="hover:text-amber-500 transition-colors">{p.title}</Link>
                </li>
              ))}
              <li><Link to="/procedures" className="text-amber-500 flex items-center hover:underline">View All <ArrowRight size={14} className="ml-1" /></Link></li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Contact Info</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <MapPin size={18} className="mr-3 text-amber-500 shrink-0" />
                <span>{DOCTOR_DETAILS.address}</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-3 text-amber-500 shrink-0" />
                <a href={`tel:${DOCTOR_DETAILS.phone}`}>{DOCTOR_DETAILS.phone}</a>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-3 text-amber-500 shrink-0" />
                <a href={`mailto:${DOCTOR_DETAILS.email}`}>{DOCTOR_DETAILS.email}</a>
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-slate-800 pt-10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0"
        >
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Dr. Reuben De Sousa. All rights reserved.
          </p>
          <div className="flex space-x-6 text-xs text-slate-500">
            <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white">Terms of Service</Link>
            <Link to="/disclaimer" className="hover:text-white">Medical Disclaimer</Link>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
