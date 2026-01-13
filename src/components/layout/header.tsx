
"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription, SheetHeader } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isClient, setIsClient] = React.useState(false);

  React.useEffect(() => {
    setIsClient(true);
  }, []);


  const scrollTo = (selector: string) => {
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false); // Fecha o menu ao clicar
  };

  const navLinks = [
    { label: "Serviços", selector: "#services" },
    { label: "Sobre", selector: "#sobre" },
    { label: "Equipe", selector: "#equipe" },
    { label: "Depoimentos", selector: "#testimonials" },
    { label: "Como Chegar", selector: "#map-section" },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100"
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex h-20 items-center justify-between">
          <div className="flex-1 md:hidden">
            {isClient && (
              <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="hover:bg-green-50 hover:text-green-600">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Abrir Menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[300px]">
                  <SheetHeader>
                    <SheetTitle className="sr-only">Menu de Navegação</SheetTitle>
                    <SheetDescription className="sr-only">Links para navegar pelo site</SheetDescription>
                  </SheetHeader>
                  <div className="flex flex-col gap-6 p-6 mt-8">
                    {navLinks.map((link) => (
                      <button
                        key={link.label}
                        onClick={() => scrollTo(link.selector)}
                        className="text-lg font-medium text-left text-gray-700 hover:text-green-600 transition-colors py-2 border-b border-gray-100"
                      >
                        {link.label}
                      </button>
                    ))}
                    <Button 
                      className="w-full bg-green-600 hover:bg-green-700 text-white gap-2 mt-4"
                      onClick={() => window.open('https://wa.me/5531986730918?text=Ol%C3%A1!%20Vi%20no%20Google%20e%20gostaria%20de%20um%20or%C3%A7amento.', '_blank')}
                    >
                      Fale no WhatsApp
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
            )}
          </div>

          <div
            className="flex cursor-pointer items-center justify-center md:flex-none md:justify-start md:static absolute left-1/2 md:left-auto md:-translate-x-0 -translate-x-1/2"
            onClick={() => scrollTo("#hero")}
          >
            <Image src="https://files.catbox.moe/50l8xo.png" alt="DF Informática BH Logo" width={140} height={35} className="w-[140px] md:w-[150px] h-auto hover:opacity-90 transition-opacity" priority />
          </div>

          <nav className="hidden items-center gap-1 text-sm md:flex md:flex-1 md:justify-end">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.selector)}
                className={cn(
                  "relative px-4 py-2 font-medium text-gray-600 transition-colors hover:text-green-600 group text-base"
                )}
              >
                {link.label}
                <span className="absolute inset-x-4 -bottom-0.5 h-0.5 bg-green-600 scale-x-0 group-hover:scale-x-100 transition-transform origin-center" />
              </button>
            ))}
            <Button 
              className="ml-4 bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
              onClick={() => window.open('https://wa.me/5531986730918?text=Ol%C3%A1!%20Vi%20no%20Google%20e%20gostaria%20de%20um%20or%C3%A7amento.', '_blank')}
            >
              Fale Conosco
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
