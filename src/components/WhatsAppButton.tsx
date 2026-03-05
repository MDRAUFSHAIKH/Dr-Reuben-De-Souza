import { MessageCircle } from 'lucide-react';
import { DOCTOR_DETAILS } from '../constants';

export function WhatsAppButton() {
  const message = encodeURIComponent("Hello Dr. Reuben, I would like to inquire about a procedure.");
  const whatsappUrl = `https://wa.me/${DOCTOR_DETAILS.whatsapp}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-all hover:scale-110 flex items-center group"
      aria-label="Chat on WhatsApp"
    >
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap font-medium px-0 group-hover:px-2">
        Chat with us
      </span>
      <MessageCircle size={28} />
    </a>
  );
}
