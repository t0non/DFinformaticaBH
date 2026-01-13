"use client";

import { Button } from "@/components/ui/button";
import { Navigation } from "lucide-react";

export function MapActions() {
  const handleRouteClick = () => {
    // URL para Google Maps Directions API
    // destination: Endereço da loja
    // O parâmetro 'origin' é omitido para usar a localização atual do usuário (padrão do Google Maps)
    const destination = encodeURIComponent("R. Jacuí, 837 - Floresta, Belo Horizonte - MG");
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${destination}`, '_blank');
  };

  return (
    <Button 
      onClick={handleRouteClick}
      size="lg"
      className="bg-blue-600 hover:bg-blue-700 text-white font-semibold gap-2 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
    >
      <Navigation className="h-5 w-5" />
      Calcular Rota até a Loja
    </Button>
  );
}
