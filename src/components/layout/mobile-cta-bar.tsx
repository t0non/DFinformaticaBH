'use client';

import { Phone, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const MobileCtaBar = () => {
  const phoneNumber = "5531986730918";
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent('Olá! Vi no Google e gostaria de um orçamento.')}`;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex shadow-lg md:hidden">
      <Button asChild variant="ghost" className="flex-1 rounded-none h-14 text-lg bg-gradient-to-r from-green-500 to-green-600 text-white hover:text-white hover:from-green-600 hover:to-green-700 transition-all border-none">
        <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
          <MessageCircle className="mr-2 h-6 w-6 text-white" />
          WhatsApp
        </a>
      </Button>
      <Button asChild variant="ghost" className="flex-1 rounded-none h-14 text-lg bg-gradient-to-r from-green-700 to-green-900 text-white hover:text-white hover:from-green-800 hover:to-green-950 transition-all border-none">
        <a href={`tel:+${phoneNumber}`}>
          <Phone className="mr-2 h-6 w-6 text-white" />
          Ligar Agora
        </a>
      </Button>
    </div>
  );
};

export default MobileCtaBar;
