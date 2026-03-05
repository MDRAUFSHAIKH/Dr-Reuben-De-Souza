import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { PROCEDURES } from '../constants';
import { useState } from 'react';
import { CheckCircle, Loader2 } from 'lucide-react';

const bookingSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  phone: z.string().min(10, 'Valid phone number is required'),
  email: z.string().email('Valid email is required'),
  procedure: z.string().min(1, 'Please select a procedure'),
  date: z.string().min(1, 'Please select a preferred date'),
  time: z.string().min(1, 'Please select a preferred time'),
  message: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

export function BookingForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  });

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('Form Data:', data);
    setIsSubmitting(false);
    setIsSuccess(true);
    reset();
  };

  if (isSuccess) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow-xl text-center space-y-6 border border-emerald-50">
        <div className="flex justify-center">
          <CheckCircle className="text-emerald-500" size={64} />
        </div>
        <h3 className="text-2xl font-serif font-bold text-slate-900">Booking Request Sent!</h3>
        <p className="text-slate-600">
          Thank you for reaching out. Our team will contact you shortly to confirm your appointment.
        </p>
        <button
          onClick={() => setIsSuccess(false)}
          className="text-amber-600 font-semibold hover:underline"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 rounded-2xl shadow-xl space-y-6 border border-slate-100">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-1">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Full Name</label>
          <input
            {...register('name')}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all"
            placeholder="John Doe"
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Phone Number</label>
          <input
            {...register('phone')}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all"
            placeholder="09423810573"
          />
          {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Email Address</label>
          <input
            {...register('email')}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all"
            placeholder="john@example.com"
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Procedure</label>
          <select
            {...register('procedure')}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all"
          >
            <option value="">Select a procedure</option>
            {PROCEDURES.map(p => (
              <option key={p.id} value={p.title}>{p.title}</option>
            ))}
            <option value="Other">Other Consultation</option>
          </select>
          {errors.procedure && <p className="text-red-500 text-xs mt-1">{errors.procedure.message}</p>}
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Preferred Date</label>
          <input
            type="date"
            {...register('date')}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all"
          />
          {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date.message}</p>}
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Preferred Time</label>
          <select
            {...register('time')}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all"
          >
            <option value="">Select time</option>
            <option value="Morning">Morning (10 AM - 1 PM)</option>
            <option value="Afternoon">Afternoon (2 PM - 5 PM)</option>
            <option value="Evening">Evening (5 PM - 7 PM)</option>
          </select>
          {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time.message}</p>}
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Message (Optional)</label>
        <textarea
          {...register('message')}
          rows={4}
          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all"
          placeholder="Tell us about your concerns..."
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-amber-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-amber-700 transition-all shadow-lg hover:shadow-amber-600/20 disabled:opacity-70 flex items-center justify-center"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="animate-spin mr-2" size={20} /> Processing...
          </>
        ) : (
          'Request Appointment'
        )}
      </button>

      <p className="text-[10px] text-slate-400 text-center uppercase tracking-widest">
        Secure & Privacy Compliant • No Fixed Pricing Guaranteed Online
      </p>
    </form>
  );
}
