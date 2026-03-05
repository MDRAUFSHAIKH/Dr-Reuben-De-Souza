import { useParams, Link, Navigate } from 'react-router-dom';
import { PROCEDURES } from '../constants';
import { CheckCircle2, AlertCircle, HelpCircle, ArrowRight, ChevronRight, Star, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { BookingForm } from '../components/BookingForm';
import { SEO } from '../components/SEO';

export function ProcedureDetail() {
  const { slug } = useParams();
  const procedure = PROCEDURES.find(p => p.slug === slug);

  if (!procedure) {
    return <Navigate to="/procedures" replace />;
  }

  return (
    <div className="pt-20">
      <SEO 
        title={`${procedure.title} in Goa`}
        description={procedure.description}
        slug={`/procedures/${procedure.slug}`}
      />
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center">
        <div className="absolute inset-0 z-0">
          <motion.img
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5 }}
            src={procedure.image}
            alt={procedure.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px]"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-2 text-amber-400 mb-4 text-sm font-bold uppercase tracking-widest">
              <Link to="/procedures" className="hover:underline">Procedures</Link>
              <ChevronRight size={14} />
              <span>{procedure.category}</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">{procedure.title}</h1>
            <p className="text-xl text-slate-200 max-w-2xl leading-relaxed">
              {procedure.description}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-16">
              {/* Overview */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                <h2 className="text-3xl font-serif font-bold text-slate-900">Overview</h2>
                <p className="text-lg text-slate-600 leading-relaxed">
                  {procedure.details.overview}
                </p>
              </motion.div>

              {/* Candidates & Benefits */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-serif font-bold text-slate-900 flex items-center">
                    <CheckCircle2 className="text-amber-600 mr-3" size={24} />
                    Ideal Candidates
                  </h3>
                  <ul className="space-y-3">
                    {procedure.details.candidates.map((item, i) => (
                      <li key={i} className="flex items-start text-slate-600">
                        <span className="w-1.5 h-1.5 bg-amber-600 rounded-full mt-2 mr-3 shrink-0"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-serif font-bold text-slate-900 flex items-center">
                    <Star className="text-amber-600 mr-3" size={24} />
                    Key Benefits
                  </h3>
                  <ul className="space-y-3">
                    {procedure.details.benefits.map((item, i) => (
                      <li key={i} className="flex items-start text-slate-600">
                        <span className="w-1.5 h-1.5 bg-amber-600 rounded-full mt-2 mr-3 shrink-0"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>

              {/* Procedure Steps */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-8 bg-slate-50 p-10 rounded-2xl border border-slate-100"
              >
                <h3 className="text-2xl font-serif font-bold text-slate-900">The Procedure Steps</h3>
                <div className="space-y-6">
                  {procedure.details.steps.map((step, i) => (
                    <div key={i} className="flex space-x-6">
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center font-bold text-amber-600 shadow-sm shrink-0">
                        {i + 1}
                      </div>
                      <p className="text-slate-700 font-medium pt-2">{step}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Recovery */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                <h3 className="text-2xl font-serif font-bold text-slate-900 flex items-center">
                  <Clock className="text-amber-600 mr-3" size={24} />
                  Recovery Timeline
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {procedure.details.recovery}
                </p>
              </motion.div>

              {/* Risks */}
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="p-8 bg-amber-50 rounded-2xl border border-amber-100 space-y-4"
              >
                <h3 className="text-xl font-serif font-bold text-amber-900 flex items-center">
                  <AlertCircle className="mr-3" size={20} />
                  Risks and Safety
                </h3>
                <p className="text-sm text-amber-800 leading-relaxed">
                  While {procedure.title} is generally safe when performed by a board-certified surgeon, all surgical procedures carry some risk. These may include: {procedure.details.risks.join(', ')}. Dr. Reuben will discuss these in detail during your consultation.
                </p>
              </motion.div>

              {/* FAQs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-8"
              >
                <h3 className="text-2xl font-serif font-bold text-slate-900 flex items-center">
                  <HelpCircle className="text-amber-600 mr-3" size={24} />
                  Frequently Asked Questions
                </h3>
                <div className="space-y-4">
                  {procedure.details.faqs.map((faq, i) => (
                    <div key={i} className="border-b border-slate-100 pb-6 last:border-0">
                      <h4 className="font-bold text-slate-900 mb-2">{faq.question}</h4>
                      <p className="text-slate-600 text-sm leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-32 space-y-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl"
                >
                  <h4 className="text-2xl font-serif font-bold mb-6">Book Consultation</h4>
                  <p className="text-slate-400 text-sm mb-8">
                    Interested in {procedure.title}? Schedule a private consultation with Dr. Reuben De Sousa.
                  </p>
                  <Link
                    to="/book"
                    className="w-full bg-amber-600 text-white py-4 rounded-xl font-bold text-center block hover:bg-amber-700 transition-all"
                  >
                    Get Started
                  </Link>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm"
                >
                  <h4 className="font-bold text-slate-900 mb-4">Other Procedures</h4>
                  <ul className="space-y-3">
                    {PROCEDURES.filter(p => p.id !== procedure.id).slice(0, 4).map(p => (
                      <li key={p.id}>
                        <Link
                          to={`/procedures/${p.slug}`}
                          className="text-sm text-slate-600 hover:text-amber-600 flex items-center group"
                        >
                          <ChevronRight size={14} className="mr-2 group-hover:translate-x-1 transition-transform" />
                          {p.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
