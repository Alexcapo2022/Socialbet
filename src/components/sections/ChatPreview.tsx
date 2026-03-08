import { CheckCircle2, MessageSquare, Send, ThumbsUp, Users } from "lucide-react";
import { Button } from "../ui/Button";

export const ChatPreview = () => {
  return (
    <section className="py-24 relative bg-background/30 border-y border-white/5">
      <div className="container mx-auto px-4">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-16">
          
          {/* UI Mockup - Live Chat */}
          <div className="flex-1 w-full max-w-md lg:max-w-none">
            <div className="glass-card rounded-2xl overflow-hidden border border-white/10 shadow-2xl flex flex-col h-[500px]">
              {/* Chat Header */}
              <div className="bg-card/80 backdrop-blur-md p-4 border-b border-white/5 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center font-bold text-accent">#</div>
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-success rounded-full border-2 border-card" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm">Pronósticos Liga 1 VIP</h3>
                    <p className="text-xs text-foreground/50 flex items-center gap-1">
                      <Users className="w-3 h-3" /> 1,248 online
                    </p>
                  </div>
                </div>
                <div className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-bold">
                  PRO ONLY
                </div>
              </div>

              {/* Chat Messages Setup */}
              <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-5 text-sm bg-gradient-to-b from-[#0a0a0a] to-[#121212]">
                
                {/* User Message */}
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground/70 text-xs mb-1">AlexBettor89</p>
                    <p className="bg-white/5 rounded-2xl rounded-tl-none p-3 text-foreground/90 inline-block">
                      ¿Alguien está viendo el clásico? La 'U' está apretando muchísimo.
                    </p>
                  </div>
                </div>

                {/* Verified Tipster Play */}
                <div className="flex gap-3 relative">
                  <div className="absolute left-4 top-10 bottom-0 w-px bg-accent/20" />
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 border border-accent/50 relative z-10">
                    <span className="text-xs">🦈</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-bold text-accent">SharkAnalytics</p>
                      <CheckCircle2 className="w-3 h-3 text-accent" />
                      <span className="text-[10px] text-foreground/40 font-mono">14:32</span>
                    </div>
                    
                    {/* Signal Card */}
                    <div className="bg-accent/10 rounded-2xl rounded-tl-none border border-accent/20 overflow-hidden mt-1">
                      <div className="p-3 border-b border-accent/10 flex justify-between items-center bg-accent/5">
                        <span className="font-bold text-xs uppercase text-accent tracking-wider flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-danger animate-pulse" /> JUGADA EN VIVO
                        </span>
                        <span className="text-xs font-mono text-foreground/60">Risk: 2U</span>
                      </div>
                      <div className="p-4">
                        <h4 className="font-bold text-lg mb-1">Universitario vs Alianza - Universitario Anota</h4>
                        <p className="text-xs text-foreground/70 mb-3">La IA SocialBet detecta que Alianza está dejando muchos espacios. La data muestra 78% de probabilidad de gol local en los próximos 15 min.</p>
                        <div className="inline-block bg-accent px-3 py-1 rounded text-black font-bold text-sm shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                          @ 1.95 (Betsson)
                        </div>
                      </div>
                    </div>

                    {/* Reactions */}
                    <div className="flex gap-2 mt-2">
                      <div className="bg-white/5 border border-white/10 rounded-full px-2 py-1 text-xs flex items-center gap-1 cursor-pointer hover:bg-white/10">
                        🔥 42
                      </div>
                      <div className="bg-white/5 border border-white/10 rounded-full px-2 py-1 text-xs flex items-center gap-1 cursor-pointer hover:bg-white/10">
                        ⚽ 18
                      </div>
                    </div>
                  </div>
                </div>

                {/* Another User Msg */}
                <div className="flex gap-3 mt-2">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground/70 text-xs mb-1">GoleadorPro</p>
                    <p className="bg-primary/20 border border-primary/30 rounded-2xl rounded-tl-none p-3 text-white inline-block">
                      ¡Entrando de cabeza! Gracias Shark 🦈
                    </p>
                  </div>
                </div>
              </div>

              {/* Input Area */}
              <div className="p-3 bg-card border-t border-white/5 flex gap-2">
                <input 
                  type="text" 
                  placeholder="Escribe en el chat VIP..." 
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 text-sm focus:outline-none focus:border-accent/50 transition-colors"
                  readOnly
                />
                <Button variant="secondary" size="sm" className="h-full rounded-xl px-4 cursor-default">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent mb-6">
              <MessageSquare className="w-4 h-4" />
              <span className="text-xs font-bold tracking-widest uppercase">Comunidad Exclusiva</span>
            </div>
            <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6 leading-tight">
              Análisis <span className="text-accent underline decoration-wavy decoration-accent/50 underline-offset-8">en vivo</span>,<br />
              cuando más importa.
            </h2>
            <p className="text-lg text-foreground/70 mb-8 max-w-lg mx-auto lg:mx-0">
              No estás solo contra las casas de apuestas. Únete a las 'Trading Rooms' dirigidas por Tipsters Profesionales verificados.
            </p>
            <ul className="space-y-5 mb-10 text-left">
              {[
                { title: "Señales In-Play", desc: "Alertas de apuestas en tiempo real durante los partidos." },
                { title: "Expertos Verificados", desc: "Solo Tipsters con +15% de ROI demostrado a largo plazo." },
                { title: "Inteligencia Colectiva", desc: "Debate estrategias con miles de usuarios y descubre errores en las cuotas." }
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-accent/30 transition-colors">
                  <div className="mt-1">
                    <ThumbsUp className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold">{item.title}</h4>
                    <p className="text-sm text-foreground/60">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};
