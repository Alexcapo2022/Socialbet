import { Star } from "lucide-react";

export const SocialProof = () => {
  const testimonials = [
    {
      name: "Carlos M.",
      role: "Apostador Pro",
      image: "CM",
      content: "La precisión del modelo de SocialBet es increíble. He aumentado mi 'win rate' en un 18% desde que sigo las predicciones en la Champions League.",
      rating: 5,
    },
    {
      name: "Laura G.",
      role: "Estratega Deportiva",
      image: "LG",
      content: "El chat en vivo con los tipsters es como estar en una sala de trading de Wall Street, pero para deportes. El análisis en tiempo real vale cada centavo.",
      rating: 5,
    },
    {
      name: "Javier R.",
      role: "Usuario Premium",
      image: "JR",
      content: "Antes apostaba por intuición. Ahora apuesto con datos. Mi ROI ha sido consistentemente positivo por primera vez en años gracias al plan Pro Edge.",
      rating: 5,
    },
  ];

  return (
    <section className="py-20 relative border-t border-border/30 bg-background/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl font-bold mb-4">
            Confiado por miles de ganadores
          </h2>
          <p className="text-foreground/60">
            Nuestros usuarios están revolucionando su estrategia de apuestas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="glass-card p-8 rounded-2xl relative group hover:-translate-y-2 transition-transform duration-300">
              <div className="flex items-center gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-warning text-warning" />
                ))}
              </div>
              
              <p className="text-foreground/80 mb-8 italic">
                &quot;{testimonial.content}&quot;
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary border border-primary/30">
                  {testimonial.image}
                </div>
                <div>
                  <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-foreground/50">{testimonial.role}</p>
                </div>
              </div>

              {/* Decorative accent */}
              <div className="absolute top-0 right-8 w-16 h-1 bg-gradient-to-r from-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
        
        {/* Betting Houses Carousel */}
        <div className="mt-20 pt-10 border-t border-border/30 overflow-hidden relative">
          <p className="text-center text-sm text-foreground/50 uppercase tracking-widest font-semibold mb-8">
            Las mejores cuotas disponibles en
          </p>
          
          <div className="flex relative w-full overflow-hidden">
            {/* Gradient Mask for fading edges */}
            <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
            <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
            
            {/* Scroll Track */}
            <div className="flex items-center gap-16 md:gap-24 animate-scroll whitespace-nowrap px-8">
              {/* Loop 1 */}
              <div className="flex items-center gap-16 md:gap-24 opacity-90 hover:opacity-100 transition-all duration-300 shrink-0 min-w-max">
                <img src="https://www.apuestatotal.com/_next/static/media/logofull.5b236246.png" alt="Apuesta Total" className="h-6 md:h-8 w-auto object-contain shrink-0" />
                <img src="https://stake.pe/assets/images/logo/on-dark-pe.png?cfid=1772913806" alt="Stake" className="h-7 md:h-10 w-auto object-contain shrink-0" />
                <img src="https://static.gmlinteractive.com/casinov3/129eab4e/img/betano-logo-lg.DJ-2layv.svg" alt="Betano" className="h-6 md:h-8 w-auto object-contain shrink-0" />
                <img src="https://inkabet.pe/assets/img/logo-inkabet.svg" alt="Inkabet" className="h-6 md:h-8 w-auto object-contain shrink-0" />
                <img src="https://imageapi.bpsgameserver1.com/v3/bgr/Betsson.PE/Common/neutral/image/2025/07/general.header-logo_v3.svg" alt="Betsson" className="h-6 md:h-8 w-auto object-contain shrink-0" />
              </div>
              {/* Loop 2 (for seamless infinite scrolling) */}
              <div className="flex items-center gap-16 md:gap-24 opacity-90 hover:opacity-100 transition-all duration-300 shrink-0 min-w-max pr-16 md:pr-24">
                <img src="https://www.apuestatotal.com/_next/static/media/logofull.5b236246.png" alt="Apuesta Total" className="h-6 md:h-8 w-auto object-contain shrink-0" />
                <img src="https://stake.pe/assets/images/logo/on-dark-pe.png?cfid=1772913806" alt="Stake" className="h-7 md:h-10 w-auto object-contain shrink-0" />
                <img src="https://static.gmlinteractive.com/casinov3/129eab4e/img/betano-logo-lg.DJ-2layv.svg" alt="Betano" className="h-6 md:h-8 w-auto object-contain shrink-0" />
                <img src="https://inkabet.pe/assets/img/logo-inkabet.svg" alt="Inkabet" className="h-6 md:h-8 w-auto object-contain shrink-0" />
                <img src="https://imageapi.bpsgameserver1.com/v3/bgr/Betsson.PE/Common/neutral/image/2025/07/general.header-logo_v3.svg" alt="Betsson" className="h-6 md:h-8 w-auto object-contain shrink-0" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
