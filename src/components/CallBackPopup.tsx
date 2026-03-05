import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Phone, Loader2, CheckCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  phone: z.string().min(10, 'Valid phone is required'),
});

export function CallBackPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const hasSeen = sessionStorage.getItem('callback_popup_seen');
      if (!hasSeen) {
        setIsVisible(true);
      }
    }, 30000); // Show after 30 seconds

    return () => clearTimeout(timer);
  }, []);

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    await new Promise(r => setTimeout(r, 1500));
    console.log('Callback Request:', data);
    setIsSubmitting(false);
    setIsSuccess(true);
    sessionStorage.setItem('callback_popup_seen', 'true');
    setTimeout(() => setIsVisible(false), 3000);
  };

  const closePopup = () => {
    setIsVisible(false);
    sessionStorage.setItem('callback_popup_seen', 'true');
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden relative"
          >
            <button
              onClick={closePopup}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X size={24} />
            </button>

            <div className="p-8">
              {isSuccess ? (
                <div className="text-center py-8 space-y-4">
                  <div className="flex justify-center">
                    <CheckCircle className="text-emerald-500" size={64} />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-slate-900">Request Received!</h3>
                  <p className="text-slate-600">We will call you back shortly.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-serif font-bold text-slate-900">Request a Call Back</h3>
                    <p className="text-slate-500 text-sm">Leave your details and our team will reach out to you within 24 hours.</p>
                  </div>

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Your Name</label>
                      <input
                        {...register('name')}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-amber-500 outline-none transition-all"
                        placeholder="John Doe"
                      />
                      {errors.name && <p className="text-red-500 text-[10px] mt-1">{errors.name.message as string}</p>}
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Phone Number</label>
                      <input
                        {...register('phone')}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-amber-500 outline-none transition-all"
                        placeholder="09423810573"
                      />
                      {errors.phone && <p className="text-red-500 text-[10px] mt-1">{errors.phone.message as string}</p>}
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-amber-600 text-white py-4 rounded-xl font-bold flex items-center justify-center hover:bg-amber-700 transition-all shadow-lg hover:shadow-amber-600/20"
                    >
                      {isSubmitting ? <Loader2 className="animate-spin" /> : <><Phone size={18} className="mr-2" /> Call Me Back</>}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
