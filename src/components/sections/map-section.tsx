import ScrollReveal from "@/components/ui/scroll-reveal";
import { MapActions } from "./map-actions";

const MapSection = () => {
  const embedUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3751.579040050865!2d-43.92928508889816!3d-19.90906283733005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa699e1a808489d%3A0x8685762192582845!2sR.%20Jacu%C3%AD%2C%20837%20-%20Floresta%2C%20Belo%20Horizonte%20-%20MG%2C%2031110-050!5e0!3m2!1sen!2sbr!4v1700000000000";

  return (
    <section id="map-section" className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <ScrollReveal direction="up" className="space-y-6 text-center">
          <div className="space-y-4">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl text-gray-900">
              Nossa Localização
            </h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              Venha nos fazer uma visita! Estamos na Rua Jacuí, 837 - Floresta.
            </p>
          </div>
          
          <MapActions />
        </ScrollReveal>

        <ScrollReveal delay={200} direction="up" distance={40} className="mx-auto mt-10 w-full overflow-hidden rounded-xl shadow-2xl border-4 border-white">
          <iframe
            src={embedUrl}
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Mapa de localização da DF Informática BH"
            className="w-full h-[400px] md:h-[500px]"
          ></iframe>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default MapSection;
