"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import ScrollReveal from '@/components/ui/scroll-reveal';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, MapPin, Navigation } from 'lucide-react';

const AboutSection = () => {
  return (
    <section id="sobre" className="w-full py-16 md:py-24 lg:py-32 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          
          {/* Coluna da Imagem */}
          <ScrollReveal direction="right" distance={40} duration={800} className="relative order-last lg:order-first">
            <div className="relative">
              {/* Imagem Principal (Fachada) */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white transform rotate-2 hover:rotate-0 transition-all duration-500 z-10">
                <Image
                  src="https://files.catbox.moe/50dpgy.png"
                  alt="Fachada da Loja DF Informática no bairro Floresta"
                  width={800}
                  height={600}
                  className="object-cover w-full h-full min-h-[400px]"
                  priority
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                 {/* Card Flutuante de Localização (Reposicionado para o topo esquerdo em telas grandes para equilibrar) */}
                <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-gray-100 hidden md:flex items-center gap-3 animate-in slide-in-from-left-4 fade-in duration-700 delay-300">
                  <div className="bg-green-100 p-2.5 rounded-full text-green-700">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">Loja Física em BH</p>
                    <p className="text-gray-500 text-xs">Bairro Floresta - Fácil Acesso</p>
                  </div>
                </div>
              </div>

              {/* Elemento Decorativo de Fundo */}
              <div className="absolute -z-10 top-10 -left-10 w-full h-full bg-green-200/50 rounded-3xl -rotate-3 blur-sm"></div>
            </div>
          </ScrollReveal>

          {/* Coluna do Texto */}
          <div className="flex flex-col gap-6">
            <ScrollReveal direction="left" distance={40} duration={800}>
              <div className="space-y-2">
                <Badge variant="outline" className="w-fit border-green-500 text-green-600 bg-green-50 px-3 py-1 rounded-full uppercase tracking-wider text-xs font-semibold">
                  Nossa História
                </Badge>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-gray-900">
                  Tradição e Tecnologia no <span className="text-green-600">Coração de BH</span>
                </h2>
              </div>
            </ScrollReveal>
            
            <ScrollReveal direction="left" distance={40} duration={800} delay={200}>
              <div className="space-y-6">
                <p className="text-gray-600 md:text-lg leading-relaxed">
                  Localizada estrategicamente no bairro <strong className="text-gray-900">Floresta</strong>, a DF Informática nasceu com uma missão clara: descomplicar a tecnologia para você e sua empresa.
                </p>
                
                <p className="text-gray-600 md:text-lg leading-relaxed">
                  Mais do que uma assistência técnica, somos um ponto de apoio confiável. Nossa loja física é um centro de soluções onde equipamentos são tratados com rigor técnico e transparência total.
                </p>
              </div>
            </ScrollReveal>

            <div className="grid gap-4 mt-4">
              {[
                "Atendimento presencial e humanizado",
                "Laboratório próprio com equipamentos modernos",
                "Garantia real em todos os serviços",
                "Especialistas em Hardware e Redes"
              ].map((item, index) => (
                <ScrollReveal 
                  key={index} 
                  direction="left" 
                  distance={20} 
                  duration={600} 
                  delay={400 + (index * 150)}
                  className="flex items-center gap-3"
                >
                  <div className="bg-green-100 p-1 rounded-full">
                    <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0" />
                  </div>
                  <span className="text-gray-700 font-medium">{item}</span>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal direction="left" distance={40} duration={800} delay={1000}>
               <div className="pt-4">
                 <p className="text-sm text-gray-500 italic border-l-4 border-green-400 pl-4 py-1">
                   "Aqui, você não fala com robôs. Fala com quem resolve o seu problema de verdade."
                 </p>
               </div>
             </ScrollReveal>

             <ScrollReveal direction="left" distance={40} duration={800} delay={1200} className="pt-2">
               <Button asChild className="w-fit bg-green-600 hover:bg-green-700 text-white px-6 h-12 rounded-full shadow-md hover:shadow-lg transition-all duration-300 group">
                <a 
                  href="https://www.google.com/maps/dir//R.+Jacu%C3%AD,+837+-+Floresta,+Belo+Horizonte+-+MG,+31117-970" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <Navigation className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  <span>Calcular Rota até a Loja</span>
                </a>
              </Button>
            </ScrollReveal>
           </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
