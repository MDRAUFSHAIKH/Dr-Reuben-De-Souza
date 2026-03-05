import { motion } from 'motion/react';
import { CheckCircle2, Award, Star, ShieldCheck, Globe } from 'lucide-react';
import { DOCTOR_DETAILS } from '../constants';
import { SEO } from '../components/SEO';

export function About() {
  return (
    <div className="pt-20">
      <SEO 
        title="About Dr. Reuben De Sousa"
        description="Learn about Dr. Reuben De Sousa, a dual board-certified plastic surgeon in Goa with international training and a national gold medal."
        slug="/about"
      />
      {/* Hero */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="text-xs font-bold uppercase tracking-[0.3em] text-amber-600"
              >
                About the Surgeon
              </motion.h1>
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="text-5xl md:text-6xl font-serif font-bold text-slate-900 leading-tight"
              >
                Excellence in <br />
                <span className="text-amber-600">Aesthetic Surgery</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.4 }}
                className="text-xl text-slate-600 leading-relaxed"
              >
                Dr. Reuben De Sousa is a dual board-certified plastic surgeon dedicated to providing natural-looking results through ethical practice and advanced surgical techniques.
              </motion.p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://lh3.googleusercontent.com/d/1_RE9bc5apskDPKPYN24xmA4_b42_oE69"
                  alt="Dr. Reuben De Sousa"
                  className="w-full h-full object-cover scale-125 object-center"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2 space-y-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                <h3 className="text-3xl font-serif font-bold text-slate-900">Academic Excellence</h3>
                <p className="text-slate-600 leading-relaxed">
                  Dr. Reuben's journey in plastic surgery began at the prestigious Armed Forces Medical College (AFMC). His dedication to the field was recognized early on when he was awarded the National Gold Medal in Plastic Surgery.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="bg-slate-50 p-8 rounded-2xl border border-slate-100"
                >
                  <Award className="text-amber-600 mb-4" size={32} />
                  <h4 className="text-xl font-serif font-bold mb-2">Gold Medallist</h4>
                  <p className="text-sm text-slate-500">Awarded for outstanding performance and surgical skill at the national level.</p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="bg-slate-50 p-8 rounded-2xl border border-slate-100"
                >
                  <Globe className="text-amber-600 mb-4" size={32} />
                  <h4 className="text-xl font-serif font-bold mb-2">International Training</h4>
                  <p className="text-sm text-slate-500">Advanced training in Paris, France and Bahrain Royal Medical Services.</p>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                <h3 className="text-3xl font-serif font-bold text-slate-900">Our Surgical Philosophy</h3>
                <p className="text-slate-600 leading-relaxed">
                  We believe that plastic surgery is as much an art as it is a science. Our goal is not to change who you are, but to enhance your natural beauty and restore your confidence. Every procedure is approached with meticulous planning and a focus on patient safety.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    "Ethical Patient Care",
                    "Natural-Looking Results",
                    "Advanced Safety Protocols",
                    "Personalized Treatment Plans",
                    "Transparent Communication",
                    "Post-Operative Support"
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.3 + i * 0.05 }}
                      className="flex items-center space-x-3"
                    >
                      <CheckCircle2 className="text-amber-600" size={18} />
                      <span className="text-slate-700 font-medium">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="lg:col-span-1"
            >
              <div className="bg-slate-900 text-white p-10 rounded-2xl sticky top-32">
                <h4 className="text-2xl font-serif font-bold mb-8">Qualifications</h4>
                <ul className="space-y-6">
                  {DOCTOR_DETAILS.credentials.map((cred, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.5 + i * 0.05 }}
                      className="flex items-start space-x-4"
                    >
                      <div className="w-6 h-6 bg-amber-600/20 rounded-full flex items-center justify-center text-amber-500 shrink-0 mt-1">
                        <Star size={12} className="fill-amber-500" />
                      </div>
                      <span className="text-slate-300 text-sm leading-relaxed">{cred}</span>
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-12 pt-8 border-t border-slate-800">
                  <p className="text-xs uppercase tracking-widest text-slate-500 mb-2">Clinic Location</p>
                  <p className="text-sm font-medium">{DOCTOR_DETAILS.address}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
