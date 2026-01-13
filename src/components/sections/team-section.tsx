"use client";

import Image from 'next/image';
import ScrollReveal from '@/components/ui/scroll-reveal';
import { Badge } from '@/components/ui/badge';

const team = [
  {
    name: "Douglas Santos",
    role: "Especialista Técnico",
    image: "https://files.catbox.moe/yz9vxl.png",
    bio: "Lidera nossa equipe técnica com foco em diagnósticos precisos e soluções de hardware."
  },
  {
    name: "Fabiana Dias",
    role: "Gerente de Atendimento",
    image: "https://files.catbox.moe/um425w.png", 
    bio: "Responsável por garantir a melhor experiência para o cliente, do primeiro contato à entrega."
  }
];

const TeamSection = () => {
  return (
    <section id="equipe" className="w-full py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <Badge variant="outline" className="border-green-500 text-green-600 bg-green-50 px-3 py-1 rounded-full uppercase tracking-wider text-xs font-semibold">
            Nosso Time
          </Badge>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-gray-900">
            Quem faz <span className="text-green-600">acontecer</span>
          </h2>
          <p className="max-w-[700px] text-gray-500 md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed">
            Profissionais dedicados e prontos para oferecer o melhor suporte em BH.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {team.map((member, index) => (
            <ScrollReveal key={index} delay={index * 100} duration={800} direction="up" distance={30}>
              <div className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 h-full">
                <div className="aspect-[4/3] relative overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80" />
                  <div className="absolute bottom-0 left-0 p-6 text-white w-full">
                    <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
                    <p className="text-green-400 font-medium text-sm uppercase tracking-wide">{member.role}</p>
                  </div>
                </div>
                <div className="p-6 bg-white relative">
                   <a 
                     href={`https://wa.me/5531986730918?text=${encodeURIComponent(`Olá, gostaria de falar com ${member.name}.`)}`}
                     target="_blank"
                     rel="noopener noreferrer"
                     className="absolute -top-6 right-6 h-12 w-12 bg-green-500 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 z-10 hover:bg-green-600 cursor-pointer"
                     aria-label={`Falar com ${member.name} no WhatsApp`}
                   >
                      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 text-white">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                      </svg>
                   </a>
                   <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                     {member.bio}
                   </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
