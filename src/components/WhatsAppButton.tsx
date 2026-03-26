import React from 'react';
import { MessageSquare } from 'lucide-react';

interface WhatsAppButtonProps {
  phone: string;
  message: string;
  className?: string;
}

export function WhatsAppButton({ phone, message, className = "" }: WhatsAppButtonProps) {
  const handleWhatsApp = () => {
    // Remove non-numeric characters from phone
    const cleanPhone = phone.replace(/\D/g, '');
    // Ensure it has a country code (default to Pakistan +92 if not present)
    const formattedPhone = cleanPhone.length === 10 ? `92${cleanPhone}` : cleanPhone;
    
    const url = `https://wa.me/${formattedPhone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <button
      onClick={handleWhatsApp}
      className={`flex items-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-xl font-bold shadow-lg shadow-green-500/20 transition-all hover:-translate-y-1 ${className}`}
    >
      <MessageSquare size={20} />
      Send via WhatsApp
    </button>
  );
}
