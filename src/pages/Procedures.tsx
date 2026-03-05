import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PROCEDURES } from '../constants';
import { SEO } from '../components/SEO';

export function Procedures() {
  const categories = ['Face', 'Body', 'Breast', 'Reconstructive'];

  return (
    <div className="pt-20">
      <SEO 
        title="Plastic Surgery Procedures in Goa"
        description="Explore a wide range of cosmetic and reconstructive procedures offered by Dr. Reuben De Sousa in Panaji, Goa."
        slug="/procedures"
      />
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold uppercase tracking-[0.3em] text-amber-600 mb-4"
          >
            Our Expertise
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl font-serif font-bold text-slate-900 mb-6"
          >
            Surgical Procedures
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-slate-600 max-w-2xl mx-auto"
          >
            Comprehensive aesthetic and reconstructive solutions performed with precision and care.
          </motion.p>
        </div>
      </section>

      {categories.map((category) => {
        const categoryProcedures = PROCEDURES.filter(p => p.category === category);
        if (categoryProcedures.length === 0) return null;

        return (
          <section key={category} className="py-20 border-b border-slate-100 last:border-0">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex items-center space-x-4 mb-12"
              >
                <h3 className="text-3xl font-serif font-bold text-slate-900">{category} Procedures</h3>
                <div className="h-px bg-slate-200 flex-grow"></div>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {categoryProcedures.map((p, i) => (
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
                        <h4 className="text-xl font-serif font-bold text-slate-900 mb-3">{p.title}</h4>
                        <p className="text-sm text-slate-500 line-clamp-2 mb-6">{p.description}</p>
                        <span className="text-sm font-bold text-slate-900 flex items-center group-hover:text-amber-600 transition-colors">
                          Learn More <ArrowRight size={16} className="ml-2" />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* Cost Transparency Note */}
      <section className="py-24 bg-slate-900 text-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8"
        >
          <h3 className="text-3xl font-serif font-bold">A Note on Surgical Costs</h3>
          <p className="text-slate-400 leading-relaxed">
            Every patient is unique, and surgical requirements vary significantly based on individual anatomy and goals. Therefore, we do not provide fixed pricing online. A detailed cost estimate will be provided following your personal consultation with Dr. Reuben, tailored to your specific surgical plan.
          </p>
          <Link
            to="/book"
            className="inline-block bg-amber-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-amber-700 transition-all"
          >
            Book Your Consultation
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
