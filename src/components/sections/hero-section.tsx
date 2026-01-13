
"use client";

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Typed from 'typed.js';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Phone, MessageCircle } from 'lucide-react';
import ScrollReveal from '@/components/ui/scroll-reveal';

import { ServicePicker } from '@/components/service-picker';

const heroContent = [
  {
    image: "https://files.catbox.moe/wgo0ar.png",
    word: "Alta Performance",
  },
  {
    image: "https://files.catbox.moe/4e7qpl.png",
    word: "Infraestrutura de TI",
  },
  {
    image: "https://files.catbox.moe/p4veuo.png",
    word: "Segurança Eletrônica",
  },
];

const HeroSection = () => {
  const [currentBg, setCurrentBg] = useState(0);
  const el = useRef(null);

  useEffect(() => {
    const typed = new Typed(el.current, {
      strings: heroContent.map(item => item.word),
      typeSpeed: 40,
      backSpeed: 30,
      backDelay: 2000,
      startDelay: 500,
      loop: true,
      showCursor: true,
      cursorChar: '|',
      preStringTyped: (arrayPos) => {
        setCurrentBg(arrayPos);
      },
    });

    return () => {
      typed.destroy();
    };
  }, []);

  const scrollTo = (selector: string) => {
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative w-full overflow-hidden bg-card text-foreground transition-all duration-700 ease-in-out md:flex md:items-center min-h-screen">
      {/* Background Images */}
      {heroContent.map((item, index) => (
         <div
          key={index}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000 ease-in-out",
            currentBg === index ? "opacity-100" : "opacity-0"
          )}
        >
          <Image
            src={item.image}
            alt={item.word}
            fill
            className="object-cover"
            priority={index === 0}
            sizes="100vw"
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-black/50 z-10"></div>
      
      <div className="container relative z-20 mx-auto grid max-w-7xl items-center gap-8 px-4 md:grid-cols-2 md:px-6 lg:gap-16 text-white pt-20 md:pt-0">
        <ScrollReveal direction="up" distance={30} className="space-y-8 text-center md:text-left">
          <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight flex flex-col items-center md:items-start gap-2">
            Soluções de 
            <span
              className="relative inline-block whitespace-normal bg-gradient-to-r from-green-300 via-green-500 to-emerald-600 bg-clip-text text-transparent my-2 md:my-0 font-extrabold [&_.typed-cursor]:text-green-400"
              style={{ minHeight: '60px', display: 'inline-block' }}
            >
              <span ref={el}></span>
            </span>
            em Belo Horizonte
          </h1>
          <p className="max-w-[600px] text-gray-100 md:text-lg leading-relaxed font-light">
            Tecnologia de ponta, segurança e performance adaptadas ao seu negócio.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center md:justify-start pt-4">
            <Button 
              size="lg" 
              onClick={() => scrollTo('#contact')} 
              className="pulsing-gradient-button h-12 px-8 text-base shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Falar com Técnico
            </Button>
            <ServicePicker />
          </div>
        </ScrollReveal>
        <div className="relative mx-auto w-full max-w-md hidden md:block">
           {/* Placeholder for potential right-side content, currently empty to give focus to the background and text */}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
