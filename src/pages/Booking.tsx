import { BookingForm } from '../components/BookingForm';
import { Phone, MessageCircle, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { DOCTOR_DETAILS } from '../constants';
import { SEO } from '../components/SEO';

export function Booking() {
  return (
    <div className="pt-20">
      <SEO 
        title="Book a Consultation"
        description="Schedule your private consultation with Dr. Reuben De Sousa in Goa. Start your aesthetic journey today."
        slug="/book"
      />
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <motion.h1
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="text-xs font-bold uppercase tracking-[0.3em] text-amber-600"
                >
                  Consultation
                </motion.h1>
                <motion.h2
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                  className="text-5xl font-serif font-bold text-slate-900 leading-tight"
                >
                  Schedule Your Visit
                </motion.h2>
              </div>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.4 }}
                className="text-xl text-slate-600 leading-relaxed"
              >
                Take the first step towards your transformation. Fill out the form to request a private consultation with Dr. Reuben De Sousa.
              </motion.p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100"
                >
                  <Phone className="text-amber-600 mb-4" size={24} />
                  <h4 className="font-bold text-slate-900 mb-1">Call Us</h4>
                  <p className="text-sm text-slate-500">{DOCTOR_DETAILS.phone}</p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100"
                >
                  <MessageCircle className="text-amber-600 mb-4" size={24} />
                  <h4 className="font-bold text-slate-900 mb-1">WhatsApp</h4>
                  <p className="text-sm text-slate-500">Instant Inquiry</p>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="p-6 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-start space-x-4"
              >
                <ShieldCheck className="text-emerald-600 shrink-0" size={24} />
                <div>
                  <h4 className="font-bold text-emerald-900">Secure & Confidential</h4>
                  <p className="text-sm text-emerald-700">Your information is protected by medical-grade encryption and privacy protocols.</p>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <BookingForm />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
