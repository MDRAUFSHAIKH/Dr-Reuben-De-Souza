import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Award, ShieldCheck, Globe, Star, ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import { DOCTOR_DETAILS, PROCEDURES, REVIEWS } from '../constants';
import { BookingForm } from '../components/BookingForm';
import { SEO } from '../components/SEO';

export function Home() {
  return (
    <div className="overflow-hidden">
      <SEO 
        title="Board Certified Plastic Surgeon in Goa"
        description="Dr. Reuben De Sousa is a dual board-certified plastic surgeon in Panaji, Goa. Specializing in Liposuction, Tummy Tuck, Breast Augmentation, and Rhinoplasty."
      />
      {/* Hero Section */}
      <section className="relative h-screen flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <img
            src="https://lh3.googleusercontent.com/d/1Y9Cp1_yvE1NMWGDfVVww4TbVsYDzrhBi"
            alt="Dr. Reuben De Sousa - Aesthetic Surgery"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center space-x-2 bg-amber-50 text-amber-700 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mt-8 mb-4">
              <Star size={14} className="fill-amber-700" />
              <span>Goa's Premium Aesthetic Surgeon</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-slate-900 leading-[1.1] mb-6">
              Considering <br />
              <span className="text-amber-600">Cosmetic Surgery</span> in Goa?
            </h1>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-2xl">
              Consult with Dr. Reuben De Sousa, dual board-certified plastic surgeon and National Gold Medalist offering advanced aesthetic procedures in Panaji.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 items-center sm:items-start">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto"
              >
                <Link
                  to="/#booking"
                  className="bg-amber-600 text-white px-10 py-5 rounded-full font-bold text-xl hover:bg-amber-700 transition-all shadow-2xl hover:shadow-amber-600/40 text-center block"
                >
                  Book Consultation
                </Link>
              </motion.div>
              <Link
                to="/procedures"
                className="bg-white text-slate-900 border border-slate-200 px-8 py-5 rounded-full font-bold text-lg hover:bg-slate-50 transition-all text-center flex items-center justify-center w-full sm:w-auto"
              >
                View Procedures <ArrowRight size={18} className="ml-2" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-slate-50 py-12 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Award, label: "Dual Board Certified", sub: "MCh + DNB" },
              { icon: Star, label: "Gold Medallist", sub: "National Level" },
              { icon: Globe, label: "International Training", sub: "Paris & Bahrain" },
              { icon: ShieldCheck, label: "AFMC Trained", sub: "Armed Forces Medical" }
            ].map((badge, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center text-center space-y-2"
              >
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-amber-600">
                  <badge.icon size={24} />
                </div>
                <h4 className="font-bold text-slate-900 text-sm">{badge.label}</h4>
                <p className="text-xs text-slate-500 uppercase tracking-widest">{badge.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section id="about-preview" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://lh3.googleusercontent.com/d/1_RE9bc5apskDPKPYN24xmA4_b42_oE69"
                  alt="Dr. Reuben De Sousa"
                  className="w-full h-full object-cover scale-125 object-center"
                  referrerPolicy="no-referrer"
                />
              </div>
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="absolute -bottom-8 -right-4 md:-right-8 bg-amber-600 text-white p-6 md:p-8 rounded-2xl shadow-xl"
              >
                <p className="text-3xl md:text-4xl font-serif font-bold">20+</p>
                <p className="text-[10px] md:text-xs uppercase tracking-widest font-medium opacity-80">Years Experience</p>
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-amber-600">The Surgeon</h2>
                <h3 className="text-4xl md:text-5xl font-serif font-bold text-slate-900">Meet Dr. Reuben De Sousa</h3>
              </div>
              <p className="text-lg text-slate-600 leading-relaxed">
                Dr. Reuben De Sousa is a highly skilled and compassionate plastic surgeon based in Panaji, Goa. With dual board certification and a national gold medal in plastic surgery, he brings a level of expertise that is rare and highly sought after.
              </p>
              <ul className="space-y-4">
                {DOCTOR_DETAILS.credentials.map((cred, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.5 + i * 0.1 }}
                    className="flex items-start"
                  >
                    <CheckCircle2 className="text-amber-600 mr-3 shrink-0" size={20} />
                    <span className="text-slate-700 font-medium">{cred}</span>
                  </motion.li>
                ))}
              </ul>
              <Link
                to="/about"
                className="inline-flex items-center text-amber-600 font-bold hover:translate-x-2 transition-transform"
              >
                Learn More About Dr. Reuben <ArrowRight size={20} className="ml-2" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Procedures Grid */}
      <section id="procedures-overview" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16 space-y-4"
          >
            <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-amber-600">Expertise</h2>
            <h3 className="text-4xl font-serif font-bold text-slate-900">Specialized Procedures</h3>
            <p className="text-slate-600">Discover our range of aesthetic and reconstructive surgeries tailored to your unique goals.</p>
          </motion.div>
  
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROCEDURES.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link
                  to={`/procedures/${p.slug}`}
                  className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100 h-full"
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-8">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600 mb-2 block">{p.category}</span>
                    <h4 className="text-xl font-serif font-bold text-slate-900 mb-3">{p.title}</h4>
                    <p className="text-sm text-slate-500 line-clamp-2 mb-6">{p.description}</p>
                    <span className="text-sm font-bold text-slate-900 flex items-center group-hover:text-amber-600 transition-colors">
                      View Details <ArrowRight size={16} className="ml-2" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-1 space-y-6"
            >
              <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-amber-600">Patient Stories</h2>
              <h3 className="text-4xl font-serif font-bold text-slate-900">What Our Patients Say</h3>
              <div className="flex items-center space-x-2">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => <Star key={i} size={20} className="fill-amber-500" />)}
                </div>
                <span className="font-bold text-slate-900">5.0 Rating</span>
              </div>
              <p className="text-slate-600">Based on {DOCTOR_DETAILS.reviewCount} verified patient reviews across Google and medical platforms.</p>
              <Link to="/reviews" className="text-amber-600 font-bold hover:underline">Read All Reviews</Link>
            </motion.div>
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
              {REVIEWS.slice(0, 2).map((review, i) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.03, y: -8 }}
                  viewport={{ once: true }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 300, 
                    damping: 20,
                    duration: 0.5, 
                    delay: i * 0.2 
                  }}
                  className="bg-slate-50 p-8 rounded-2xl border border-slate-100 space-y-4 cursor-default shadow-sm hover:shadow-xl hover:border-amber-100 transition-all"
                >
                  <div className="flex text-amber-500">
                    {[...Array(review.rating)].map((_, i) => <Star key={i} size={14} className="fill-amber-500" />)}
                  </div>
                  <p className="text-slate-700 italic">"{review.text}"</p>
                  <div>
                    <p className="font-bold text-slate-900">{review.author}</p>
                    <p className="text-xs text-slate-400 uppercase tracking-widest">{review.date}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section id="booking" className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://picsum.photos/seed/clinic-bg/1920/1080" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-white space-y-8"
            >
              <h2 className="text-5xl font-serif font-bold leading-tight">Ready to Restore and Rejuvenate?</h2>
              <p className="text-xl text-slate-400 leading-relaxed">
                Take the first step towards your aesthetic goals. Book a private consultation with Dr. Reuben De Sousa today.
              </p>
              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="flex items-center space-x-4"
                >
                  <div className="w-12 h-12 bg-amber-600/20 rounded-full flex items-center justify-center text-amber-500">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">Call Us Directly</p>
                    <p className="text-xl font-bold">{DOCTOR_DETAILS.phone}</p>
                  </div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                  className="flex items-center space-x-4"
                >
                  <div className="w-12 h-12 bg-amber-600/20 rounded-full flex items-center justify-center text-amber-500">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">Clinic Location</p>
                    <p className="text-sm">{DOCTOR_DETAILS.address}</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <BookingForm />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
