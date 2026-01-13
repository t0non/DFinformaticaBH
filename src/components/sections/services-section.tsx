"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Laptop, Camera, Siren, Network } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import ScrollReveal from '@/components/ui/scroll-reveal';

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const services: Service[] = [
  {
    icon: Laptop,
    title: 'Manutenção de Computadores e Notebooks',
    description: 'Reparos, otimização e suporte técnico para seus equipamentos, garantindo o máximo desempenho.',
  },
  {
    icon: Camera,
    title: 'Instalação de Câmeras e Interfones',
    description: 'Projetos e instalação de sistemas de CFTV e interfonia para residências e empresas.',
  },
  {
    icon: Siren,
    title: 'Instalação de Alarmes',
    description: 'Instalação de sistemas de alarme para proteger seu patrimônio com a mais alta tecnologia.',
  },
  {
    icon: Network,
    title: 'Rede Estruturada',
    description: 'Planejamento e montagem de redes cabeadas e sem fio, otimizando a conectividade e a organização.',
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="relative w-full bg-gray-50/50 pt-16 md:pt-24 lg:pt-32 pb-24 md:pb-32 lg:pb-40">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <ScrollReveal className="flex flex-col items-center justify-center space-y-4 text-center" direction="up">
          <div className="space-y-3">
             <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-gray-900">
              Conheça{" "}
              <span className="text-primary">
                nossos serviços
              </span>
            </h2>
            <p className="max-w-[800px] text-gray-500 md:text-lg leading-relaxed">
              Oferecemos um portfólio abrangente de serviços para proteger todos os aspectos do seu ambiente digital e físico.
            </p>
          </div>
        </ScrollReveal>
        <div className="mx-auto mt-16 grid items-start gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-8 lg:max-w-6xl lg:grid-cols-4">
          {services.map((service, index) => (
            <ScrollReveal key={service.title} delay={index * 100} duration={600} direction="up" distance={40} scale className="h-full">
              <Card className="service-card h-full border-0 shadow-sm hover:shadow-lg transition-all duration-300 bg-white group hover:-translate-y-1">
                <CardHeader className="flex flex-col items-center gap-4 pb-2">
                  <div className="rounded-2xl p-4 bg-primary/5 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 ease-out group-hover:scale-110 group-hover:rotate-3">
                    <service.icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-center text-lg font-bold text-gray-900 group-hover:text-primary transition-colors">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-500 text-center text-sm leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
      <div
        className="absolute bottom-0 left-0 w-full overflow-hidden leading-none translate-y-[1px]"
        style={{ zIndex: 1 }}
      >
        <svg
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block h-[60px] w-full md:h-[120px]"
        >
          <path
            d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80L1200,75V120H0Z"
            className="fill-green-500"
          ></path>
        </svg>
      </div>
    </section>
  );
};

export default ServicesSection;
