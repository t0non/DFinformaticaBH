"use client";

import { useState } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogDescription
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { 
  Laptop, 
  Wifi, 
  ShieldCheck, 
  Briefcase, 
  Cpu, 
  HelpCircle,
  Search
} from "lucide-react";

const services = [
  {
    icon: Laptop,
    title: "Formatação e PC/Notebook",
    message: "Olá! Vi o anúncio no Google e preciso de um orçamento para formatação ou conserto de computador/notebook."
  },
  {
    icon: Wifi,
    title: "Redes e Wi-Fi",
    message: "Olá! Vi o anúncio no Google e preciso de ajuda com instalação ou configuração de Rede/Wi-Fi."
  },
  {
    icon: ShieldCheck,
    title: "Câmeras de Segurança",
    message: "Olá! Vi o anúncio no Google e gostaria de um orçamento para câmeras de segurança."
  },
  {
    icon: Briefcase,
    title: "Suporte Empresarial",
    message: "Olá! Vi o anúncio no Google e busco suporte de TI para minha empresa."
  },
  {
    icon: Cpu,
    title: "Peças e Hardware",
    message: "Olá! Vi o anúncio no Google e preciso de peças ou upgrade de hardware."
  },
  {
    icon: HelpCircle,
    title: "Outros Assuntos",
    message: "Olá! Vi o anúncio no Google e tenho uma dúvida sobre serviços de informática."
  }
];

export function ServicePicker() {
  const [open, setOpen] = useState(false);
  const phoneNumber = "5531986730918";

  const handleServiceClick = (message: string) => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button 
          variant="outline" 
          size="lg" 
          className="h-12 px-8 text-base border-white/20 bg-white/5 hover:bg-white/10 hover:border-green-400 text-white backdrop-blur-sm transition-all duration-300 group shadow-lg"
        >
          <Search className="mr-2 h-5 w-5 text-green-400 group-hover:scale-110 transition-transform" />
          Qual serviço você procura?
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md bg-white">
        <DialogHeader>
          <DialogTitle className="text-center text-xl font-bold text-gray-900">Como podemos ajudar?</DialogTitle>
          <DialogDescription className="text-center text-gray-500">
            Selecione o serviço para falar diretamente com um técnico no WhatsApp.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 gap-3 py-4">
          {services.map((service, index) => (
            <Button
              key={index}
              variant="ghost"
              className="w-full justify-start h-auto py-4 px-4 border border-gray-100 hover:border-green-200 hover:bg-green-50 transition-all group rounded-xl"
              onClick={() => handleServiceClick(service.message)}
            >
              <div className="bg-green-100 p-2.5 rounded-lg mr-4 group-hover:bg-green-200 transition-colors shrink-0">
                <service.icon className="h-5 w-5 text-green-700" />
              </div>
              <span className="font-medium text-gray-700 group-hover:text-green-800 text-left text-base">
                {service.title}
              </span>
            </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
