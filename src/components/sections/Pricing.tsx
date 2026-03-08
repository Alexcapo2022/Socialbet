import { Button } from "@/components/ui/Button";
import { CheckCircle2, XCircle } from "lucide-react";

export const Pricing = () => {
  return (
    <section id="pricing" className="py-24 relative bg-background/50">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6">
            Planes <span className="text-accent">Transparentes</span>
          </h2>
          <p className="text-foreground/70 text-lg">
            Inicia gratis o desbloquea todo el poder de nuestros Tipsters e IA.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {/* Free Tier */}
          <div className="glass-card p-8 rounded-3xl w-full border border-white/5 flex flex-col">
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-2">Básico</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-4xl font-heading font-black">S/ 0</span>
                <span className="text-foreground/50">/ mes</span>
              </div>
              <p className="text-foreground/60 text-sm">Perfecto para conocer la comunidad.</p>
            </div>
            
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-success" />
                <span className="text-sm">1 Predicción IA al día</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-success" />
                <span className="text-sm">Acceso a salas libres</span>
              </li>
              <li className="flex items-center gap-3 opacity-50">
                <XCircle className="w-5 h-5 text-danger" />
                <span className="text-sm">Sin alertas en tiempo real</span>
              </li>
            </ul>
            
            <Button variant="outline" className="w-full">Comenzar Gratis</Button>
          </div>

          {/* Standard Tier (HIGHLIGHTED) */}
          <div className="glass-card p-8 rounded-3xl w-full border-2 border-primary relative flex flex-col transform lg:-translate-y-4 shadow-[0_0_50px_rgba(16,185,129,0.1)]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-black px-4 py-1 rounded-full text-xs md:text-sm font-bold tracking-wide">
              MÁS POPULAR
            </div>
            
            <div className="mb-8 mt-2">
              <h3 className="text-2xl font-bold mb-2 text-primary">Standard</h3>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-5xl font-heading font-black">S/ 5</span>
                <span className="text-foreground/50">/ mes</span>
              </div>
              <p className="text-xs text-primary/80 font-medium mb-4">¡Aceptamos Yape y Plin!</p>
              <p className="text-foreground/60 text-sm">El punto dulce entre precio y herramientas profesionales.</p>
            </div>
            
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-center gap-3 text-glow-primary">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span className="font-semibold text-sm">5 Predicciones IA al día</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span className="text-sm">1 Sala VIP con Tipster top</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span className="text-sm">Alertas en vivo (básicas)</span>
              </li>
            </ul>
            
            <Button variant="primary" className="w-full text-md shadow-[0_0_20px_rgba(16,185,129,0.4)]">
              Actualizar a Standard
            </Button>
          </div>

          {/* Premium Tier */}
          <div className="glass-card p-8 rounded-3xl w-full border border-white/5 flex flex-col">
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-2 text-accent">Pro Edge</h3>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-4xl font-heading font-black">S/ 25</span>
                <span className="text-foreground/50">/ mes</span>
              </div>
              <p className="text-xs text-accent/80 font-medium mb-4">¡Paga fácil con Yape!</p>
              <p className="text-foreground/60 text-sm">Desbloquea todos los beneficios y predicciones ILIMITADAS.</p>
            </div>
            
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-center gap-3 text-glow-accent">
                <CheckCircle2 className="w-5 h-5 text-accent" />
                <span className="font-semibold text-sm">Predicciones IA Ilimitadas</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent" />
                <span className="text-sm">Todas las Salas VIP</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent" />
                <span className="text-sm">Alertas en vivo avanzadas</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent" />
                <span className="text-sm">Dashboard de analíticas</span>
              </li>
            </ul>
            
            <Button variant="outline" className="w-full hover:bg-accent hover:text-white hover:border-accent transition-colors">
              Obtener Pro Edge
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
