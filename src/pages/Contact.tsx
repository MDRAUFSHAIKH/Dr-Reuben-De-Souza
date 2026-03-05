import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { DOCTOR_DETAILS } from '../constants';
import { BookingForm } from '../components/BookingForm';
import { SEO } from '../components/SEO';

export function Contact() {
  return (
    <div className="pt-20">
      <SEO 
        title="Contact Us"
        description="Get in touch with Dr. Reuben De Sousa's clinic in Panaji, Goa. Schedule your consultation today."
        slug="/contact"
      />
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold uppercase tracking-[0.3em] text-amber-600 mb-4"
          >
            Get in Touch
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl font-serif font-bold text-slate-900 mb-6"
          >
            Contact Our Clinic
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-slate-600 max-w-2xl mx-auto"
          >
            We are here to answer your questions and help you schedule your consultation.
          </motion.p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-1 space-y-12"
            >
              <div className="space-y-8">
                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600 shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1 uppercase tracking-wider text-xs">Phone</h4>
                    <p className="text-lg font-medium">{DOCTOR_DETAILS.phone}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600 shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1 uppercase tracking-wider text-xs">Email</h4>
                    <p className="text-lg font-medium">{DOCTOR_DETAILS.email}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600 shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1 uppercase tracking-wider text-xs">Location</h4>
                    <p className="text-lg font-medium leading-relaxed">{DOCTOR_DETAILS.address}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600 shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1 uppercase tracking-wider text-xs">Hours</h4>
                    <p className="text-lg font-medium">{DOCTOR_DETAILS.hours}</p>
                  </div>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="bg-slate-900 text-white p-8 rounded-2xl"
              >
                <h4 className="text-xl font-serif font-bold mb-4">Emergency?</h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  For post-operative emergencies, please call our direct emergency line provided in your discharge summary.
                </p>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              <div className="space-y-8">
                <h3 className="text-3xl font-serif font-bold text-slate-900">Send a Message</h3>
                <BookingForm />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

    </div>
  );
}
