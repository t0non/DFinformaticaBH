"use client";

import { Clock, Linkedin, MapPin, Phone, Twitter } from "lucide-react";
import { Button } from "../ui/button";
import ScrollReveal from "@/components/ui/scroll-reveal";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-card pb-16 md:pb-0">
      <ScrollReveal direction="up" distance={20} className="container mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-8 text-sm text-muted-foreground md:grid-cols-3 md:px-6">
        <div className="flex flex-col gap-2">
          <p className="font-semibold text-foreground">DF Informática BH</p>
          <p>© {currentYear} Todos os direitos reservados.</p>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-start gap-2">
            <MapPin className="mt-1 h-4 w-4 flex-shrink-0" />
            <a
              href="https://www.google.com/maps/search/?api=1&query=R.+Jacu%C3%AD,+837+-+Floresta,+Belo+Horizonte+-+MG,+31117-970"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary"
            >
              R. Jacuí, 837 - Floresta, Belo Horizonte - MG, 31117-970
            </a>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4" />
            <a href="tel:+5531986730918" className="hover:text-primary">
              (31) 98673-0918
            </a>
          </div>
          <div className="flex items-start gap-2">
            <Clock className="mt-1 h-4 w-4 flex-shrink-0" />
            <div>
              <p>Segunda a Sexta: 09:00–18:00</p>
              <p>Sábado: 09:00–12:00</p>
              <p>Domingo: Fechado</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 md:justify-self-end">
          <Button variant="ghost" size="icon" asChild>
            <a href="#" aria-label="Twitter">
              <Twitter className="h-4 w-4" />
            </a>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <a href="#" aria-label="LinkedIn">
              <Linkedin className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </ScrollReveal>
    </footer>
  );
};

export default Footer;
