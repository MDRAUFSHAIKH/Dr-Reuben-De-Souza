import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { REVIEWS } from '../constants';
import { SEO } from '../components/SEO';

export function Reviews() {
  return (
    <div className="pt-20">
      <SEO 
        title="Patient Reviews"
        description="Read what our patients say about their experience with Dr. Reuben De Sousa."
        slug="/reviews"
      />
      <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-serif font-bold text-slate-900 mb-12 text-center"
          >
            Patient Reviews
          </motion.h1>
          <div className="space-y-8">
            {REVIEWS.map((review, i) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100"
              >
                <div className="flex text-amber-500 mb-4">
                  {[...Array(review.rating)].map((_, i) => <Star key={i} size={20} className="fill-amber-500" />)}
                </div>
                <p className="text-slate-700 italic mb-4">"{review.text}"</p>
                <div>
                  <p className="font-bold text-slate-900">{review.author}</p>
                  <p className="text-xs text-slate-400 uppercase tracking-widest">{review.date}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
