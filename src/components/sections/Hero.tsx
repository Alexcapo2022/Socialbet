import { Button } from "@/components/ui/Button";
import { PlayCircle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-24 overflow-hidden min-h-[90vh] flex items-center">
      {/* Background glowing effects */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/15 rounded-full blur-[120px] opacity-60 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/15 rounded-full blur-[100px] opacity-40 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 flex flex-col lg:flex-row items-center gap-16">
        {/* Left Column: Copy & CTA */}
        <div className="flex-1 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-6 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-semibold tracking-wide uppercase">Cero Experiencia Requerida</span>
          </div>

          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
            Encuentra <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-emerald-400 to-accent text-glow-primary">
              Las Fijas
            </span> <br />
            para tus apuestas.
          </h1>

          <p className="text-lg md:text-xl text-foreground/70 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            ¿No sabes a qué apostar? SocialBet te dice las jugadas más seguras, armas tus combinadas con bajo riesgo y te unes a Expertos respaldados por Inteligencia Artificial.
          </p>

          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
            <Link href="/register" className="w-full sm:w-auto">
              <Button size="lg" className="w-full shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                Registrarme Gratis
              </Button>
            </Link>
            <Link href="#predictions" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full glass-card hover:bg-white/5">
                <PlayCircle className="mr-2 w-5 h-5 text-primary" />
                Ver Predicciones
              </Button>
            </Link>
          </div>

          <p className="mt-6 text-sm text-foreground/50">
            No se requiere tarjeta de crédito. Cancela cuando quieras.
          </p>
        </div>

        {/* Right Column: Hero Shot (App Mockup) */}
        <div className="flex-1 w-full max-w-2xl lg:max-w-none relative">
          <div className="relative rounded-2xl border border-white/10 glass-card bg-background/40 backdrop-blur-xl shadow-2xl overflow-hidden aspect-[4/3] md:aspect-[16/10] transform lg:rotate-[-2deg] hover:rotate-0 transition-transform duration-500 group">

            {/* Mockup Header */}
            <div className="h-12 border-b border-white/5 bg-white/5 flex items-center px-4 gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-danger/80" />
                <div className="w-3 h-3 rounded-full bg-warning/80" />
                <div className="w-3 h-3 rounded-full bg-success/80" />
              </div>
              <div className="mx-auto px-4 py-1 rounded bg-black/40 text-xs text-foreground/50 font-mono tracking-wider">
                app.socialbet.com/las-fijas
              </div>
            </div>

            {/* Mockup Body Content */}
            <div className="p-6 h-full flex flex-col gap-4">
              {/* Top stats row */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: "Efectividad Fijas", value: "88.4%", color: "text-success" },
                  { label: "Tu Riesgo", value: "BAJO", color: "text-primary" },
                  { label: "Fijas de Hoy", value: "4", color: "text-foreground" }
                ].map((stat, i) => (
                  <div key={i} className="bg-white/5 rounded-xl p-4 border border-white/5 flex flex-col justify-center">
                    <p className="text-[10px] md:text-xs text-foreground/50 mb-1 leading-tight">{stat.label}</p>
                    <p className={`font-heading font-bold text-lg md:text-xl ${stat.color}`}>{stat.value}</p>
                  </div>
                ))}
              </div>

              {/* Main Content Area Simulation */}
              <div className="flex-1 bg-white/5 rounded-xl border border-white/5 p-4 flex flex-col relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-[40px]" />
                <h4 className="font-semibold text-sm text-foreground/80 mb-4 flex items-center justify-between">
                  <span>Pronóstico Seguro (La Liga)</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-success/20 text-success border border-success/30">Las Fijas 🔥</span>
                </h4>

                {/* Fake Match Item */}
                <div className="flex-1 flex flex-col justify-center gap-6">
                  <div className="flex justify-between items-center px-6">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-white/10 rounded-full mx-auto mb-2 flex items-center justify-center overflow-hidden p-2">
                        <img src="https://upload.wikimedia.org/wikipedia/en/thumb/5/53/Arsenal_FC.svg/120px-Arsenal_FC.svg.png" alt="Arsenal" className="w-full h-full object-contain" />
                      </div>
                      <span className="font-bold text-lg">2</span>
                    </div>
                    <div className="text-center text-foreground/50 text-sm">
                      <span className="animate-pulse text-danger font-bold text-lg">64'</span>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-white/10 rounded-full mx-auto mb-2 flex items-center justify-center overflow-hidden p-2">
                        <img src="https://upload.wikimedia.org/wikipedia/en/thumb/c/cc/Chelsea_FC.svg/120px-Chelsea_FC.svg.png" alt="Chelsea" className="w-full h-full object-contain" />
                      </div>
                      <span className="font-bold text-lg">1</span>
                    </div>
                  </div>

                  {/* Fake AI Prediction Bar */}
                  <div className="px-4 mt-2">
                    <div className="flex justify-between text-xs mb-1 text-foreground/60">
                      <span>Nivel de Seguridad</span>
                      <span className="text-primary font-bold">Victoria Segura (Fija)</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden flex">
                      <div className="h-full bg-primary w-[88%] transition-all duration-1000" />
                      <div className="h-full bg-foreground/20 w-[12%]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Glowing reflection on hover */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transform -translate-x-full group-hover:translate-x-full transition-all duration-1000 ease-in-out" />
          </div>

          {/* Floating badge */}
          <div className="absolute -bottom-6 -left-2 bg-card border border-primary/30 p-4 rounded-xl shadow-2xl flex items-center gap-4 z-20 animate-bounce delay-150">
            <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center">
              <span className="text-success font-bold text-lg">✓</span>
            </div>
            <div>
              <p className="text-xs text-foreground/50 uppercase">Alerta SocialBet</p>
              <p className="font-bold text-sm">¡Arsenal gana la combinada!</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
