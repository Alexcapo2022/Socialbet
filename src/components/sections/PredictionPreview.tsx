import { Activity, ArrowRight, TrendingUp } from "lucide-react";
import { Button } from "../ui/Button";

export const PredictionPreview = () => {
  return (
    <section id="predictions" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6 leading-tight">
              Análisis nivel<br />
              <span className="text-primary italic">Wall Street</span> para<br />
              tus apuestas
            </h2>
            <p className="text-lg text-foreground/70 mb-8 max-w-lg mx-auto lg:mx-0">
              Nuestros modelos de Machine Learning procesan datos históricos, formaciones tácticas, clima y métricas avanzadas (xG) para ayudar a nuestros Tipsters a encontrar apuestas de alto valor en cuestión de segundos.
            </p>
            <ul className="space-y-4 mb-10 inline-block text-left">
              {[
                "Simulaciones de Montecarlo (10,000+ escenarios)",
                "Detección de valor esperado positivo (+EV)",
                "Alertas de movimiento de línea (Line Movement)"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                    <TrendingUp className="w-3 h-3 text-primary" />
                  </div>
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
            <br />
            <Button className="group">
              Desbloquear Pick del Día
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* UI Mockup - Real Madrid vs Barcelona */}
          <div className="flex-1 w-full max-w-md lg:max-w-none">
            <div className="glass-card rounded-2xl border border-white/10 p-1 md:p-2 bg-gradient-to-br from-card to-background shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
              <div className="bg-[#0f0f13] rounded-xl overflow-hidden relative">
                
                {/* Header */}
                <div className="flex justify-between items-center p-4 border-b border-white/5 bg-white/5">
                  <span className="text-xs font-bold tracking-widest text-foreground/50 uppercase">La Liga • Jornada 32</span>
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-danger animate-pulse" />
                    <span className="text-xs font-semibold text-danger">LIVE DATA</span>
                  </div>
                </div>

                {/* Match Info */}
                <div className="p-6 pb-2">
                  <div className="flex justify-between items-center mb-8">
                    <div className="text-center w-1/3">
                      <div className="w-16 h-16 rounded-full bg-white mx-auto flex items-center justify-center border-4 border-[#0f0f13] shadow-[0_0_15px_rgba(255,255,255,0.1)] mb-3 overflow-hidden p-2">
                        <img src="https://upload.wikimedia.org/wikipedia/en/thumb/5/56/Real_Madrid_CF.svg/120px-Real_Madrid_CF.svg.png" alt="Real Madrid" className="w-full h-full object-contain" />
                      </div>
                      <p className="font-bold text-sm tracking-wide">Real Madrid</p>
                    </div>
                    
                    <div className="w-1/3 text-center">
                      <p className="text-sm text-foreground/50 mb-1">Empate</p>
                      <span className="px-3 py-1 bg-white/5 rounded-full text-xs font-mono">1.2x xG Diff</span>
                    </div>

                    <div className="text-center w-1/3">
                      <div className="w-16 h-16 rounded-full bg-white mx-auto flex items-center justify-center border-4 border-[#0f0f13] shadow-[0_0_15px_rgba(165,0,68,0.3)] mb-3 overflow-hidden p-2">
                         <img src="https://upload.wikimedia.org/wikipedia/en/thumb/4/47/FC_Barcelona_%28crest%29.svg/120px-FC_Barcelona_%28crest%29.svg.png" alt="Barcelona" className="w-full h-full object-contain" />
                      </div>
                      <p className="font-bold text-sm tracking-wide">Barcelona</p>
                    </div>
                  </div>

                  {/* AI Prediction Section */}
                  <div className="bg-primary/5 rounded-xl border border-primary/20 p-5 mb-6 relative overflow-hidden">
                    <div className="absolute -right-10 -top-10 w-32 h-32 bg-primary/20 rounded-full blur-[30px]" />
                    
                    <h4 className="flex justify-between items-center mb-4 text-sm relative z-10">
                      <span className="text-foreground/70 font-semibold">Predicción del Modelo SocialBet</span>
                      <span className="text-success font-bold flex items-center gap-1">
                        <StarIcon className="w-3 h-3 fill-success" /> 89% Confianza
                      </span>
                    </h4>

                    {/* Win Probabilities Bar */}
                    <div className="space-y-2 relative z-10">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-white">RMA 52%</span>
                        <span className="text-foreground/50">EMP 20%</span>
                        <span className="text-white">FCB 28%</span>
                      </div>
                      <div className="h-2 w-full bg-white/10 rounded-full flex overflow-hidden">
                        <div className="h-full bg-primary w-[52%]" />
                        <div className="h-full bg-white/20 w-[20%]" />
                        <div className="h-full bg-[#A50044] w-[28%]" />
                      </div>
                    </div>

                    <div className="mt-6 pt-5 border-t border-primary/10 relative z-10">
                      <p className="text-xs text-primary font-mono mb-1">#VALUE_PICK DETECTADO</p>
                      <div className="flex justify-between items-center">
                        <p className="font-bold text-lg">Real Madrid Gana (Línea de Dinero)</p>
                        <div className="bg-primary text-black px-3 py-1 rounded font-bold text-sm shadow-[0_0_15px_rgba(16,185,129,0.4)]">@ +115</div>
                      </div>
                      <p className="text-xs text-foreground/50 mt-2">
                        El modelo estima una cuota real de -110. Ventaja del 12% sobre la casa de apuestas.
                      </p>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

const StarIcon = (props: any) => (
  <svg viewBox="0 0 24 24" {...props}>
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);
