"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import ScrollReveal from "@/components/ui/scroll-reveal";

const faqItems = [
  {
    value: "item-1",
    question: "Vocês atendem em domicílio em toda BH?",
    answer:
      "Sim! Atendemos em toda Belo Horizonte e região metropolitana. Para serviços de infraestrutura e câmeras, a visita é técnica. Para computadores, podemos buscar ou reparar no local dependendo do problema.",
  },
  {
    value: "item-2",
    question: "Qual o prazo médio para orçamentos?",
    answer:
      "Prezamos pela agilidade. A maioria dos diagnósticos de laboratório é feita em até 24 horas. Para orçamentos empresariais, enviamos a proposta em até 48 horas após a visita.",
  },
  {
    value: "item-3",
    question: "O serviço tem garantia?",
    answer:
      "Com certeza. Todos os nossos serviços de reparo possuem garantia de 90 dias (conforme lei) e peças novas possuem garantia do fabricante (geralmente 1 ano).",
  },
  {
    value: "item-4",
    question: "Vocês emitem Nota Fiscal para empresas?",
    answer:
      "Sim, emitimos Nota Fiscal para todos os serviços prestados, atendendo a empresas de todos os portes com total regularidade fiscal.",
  },
];

const FaqSection = () => {
  return (
    <section id="faq" className="faq-section w-full py-16 md:py-24 bg-white">
      <div className="container mx-auto max-w-4xl px-4 md:px-6">
        <ScrollReveal direction="up" className="space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-gray-900">
            Dúvidas Frequentes
          </h2>
          <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl">
            Tudo o que você precisa saber antes de nos contratar.
          </p>
        </ScrollReveal>
        <div className="mx-auto w-full">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqItems.map((item, index) => (
              <ScrollReveal key={item.value} delay={index * 100} direction="up" distance={20} className="w-full">
                <AccordionItem
                  value={item.value}
                  className="border rounded-lg px-4 bg-gray-50/50"
                >
                  <AccordionTrigger className="text-left font-medium hover:no-underline py-4 text-gray-900">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 pb-4">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              </ScrollReveal>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;

    