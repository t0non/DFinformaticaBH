"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { Star } from 'lucide-react';
import ScrollReveal from '@/components/ui/scroll-reveal';

type Testimonial = {
  quote: string;
  name: string;
  company: string;
  avatarId: string;
};

const testimonials: Testimonial[] = [
  {
    quote: 'A DF Informática BH transformou nossa abordagem de segurança. A expertise e o suporte proativo deles são inigualáveis. Estamos muito mais seguros agora.',
    name: 'João Silva',
    company: 'CEO da InovaTech',
    avatarId: 'testimonial-avatar-1',
  },
  {
    quote: 'O serviço de monitoramento 24/7 nos deu a tranquilidade que precisávamos. A equipe de resposta a incidentes é extremamente rápida e eficiente.',
    name: 'Maria Oliveira',
    company: 'Diretora de TI da Construsul',
    avatarId: 'testimonial-avatar-2',
  },
  {
    quote: 'O processo de consultoria e adequação à LGPD foi simplificado pela DF Informática BH. Eles guiaram cada passo com clareza e profissionalismo.',
    name: 'Carlos Pereira',
    company: 'Gerente Jurídico da VarejoMax',
    avatarId: 'testimonial-avatar-3',
  },
   {
    quote: 'Excelente atendimento! O técnico chegou no horário e resolveu o problema do servidor rapidamente.',
    name: 'Ana Costa',
    company: 'Sócia-fundadora da Startup X',
    avatarId: 'testimonial-avatar-1',
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="w-full py-16 md:py-24 bg-gradient-to-b from-green-500 to-green-700">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <ScrollReveal className="flex flex-col items-center justify-center space-y-4 text-center mb-12" direction="up">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-white">
            O que nossos clientes dizem
          </h2>
          <p className="max-w-[700px] text-green-50 md:text-xl">
            Histórias reais de quem confia na nossa expertise técnica.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={200} direction="up" distance={40}>
          <Swiper
            slidesPerView={1}
            spaceBetween={30}
            loop={true}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            modules={[Pagination, Autoplay]}
            className="w-full pb-12 px-4"
          >
             {testimonials.map((testimonial, index) => {
                const avatar = PlaceHolderImages.find((img) => img.id === testimonial.avatarId);
                return (
                  <SwiperSlide key={index} className="pb-10">
                    <Card className="h-full border-0 shadow-sm hover:shadow-md transition-shadow duration-300 bg-white">
                      <CardContent className="flex flex-col p-8 h-full">
                        <div className="flex gap-1 mb-6 text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-current" />
                          ))}
                        </div>
                        
                        <blockquote className="flex-1 text-gray-600 leading-relaxed mb-6 italic">
                          "{testimonial.quote}"
                        </blockquote>
                        
                        <div className="flex items-center gap-4 mt-auto">
                          <Avatar className="h-12 w-12 border-2 border-primary/10">
                            {avatar && (
                              <AvatarImage
                                src={avatar.imageUrl}
                                alt={testimonial.name}
                                className="object-cover"
                              />
                            )}
                            <AvatarFallback className="bg-primary/10 text-primary">
                              {testimonial.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold text-gray-900 text-sm">{testimonial.name}</p>
                            <p className="text-xs text-gray-500">{testimonial.company}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </SwiperSlide>
                );
              })}
          </Swiper>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default TestimonialsSection;
