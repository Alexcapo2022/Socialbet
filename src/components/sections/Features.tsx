import { BrainCircuit, MessageSquareText, TrendingUp, ShieldCheck } from "lucide-react";

export const Features = () => {
  const features = [
    {
      icon: <BrainCircuit className="w-8 h-8 text-primary" />,
      title: "IA de Vanguardia",
      description: "Nuestros algoritmos detectan valor analizando millones de datos de fútbol para dar a nuestros Tipsters y a ti una ventaja irrefutable.",
    },
    {
      icon: <MessageSquareText className="w-8 h-8 text-accent" />,
      title: "Grupos VIP con Expertos",
      description: "Conecta y aprende de los mejores Tipsters verificados. Conversa sobre las estrategias y participa en un ecosistema de apuestas social y divertido.",
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-primary" />,
      title: "Análisis en Vivo",
      description: "Recibe alertas de picks y análisis predictivo en el transcurso de los partidos más calientes, directamente en tu celular.",
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-accent" />,
      title: "Transparencia Total",
      description: "Despídete de los falsos gurús. En SocialBet registramos la efectividad de los Tipsters en la blockchain, tu inversión es segura con datos corroborados.",
    },
  ];

  return (
    <section id="features" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6">
            La Ventaja <span className="text-primary">Social</span>
          </h2>
          <p className="text-foreground/70 text-lg">
            Todo lo que necesitas para convertir las apuestas en una afición divertida y de crecimiento, respaldado por una comunidad ganadora.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="glass-card p-8 rounded-2xl hover:-translate-y-1 transition-transform duration-300 hover:bg-card-hover border border-white/5 hover:border-primary/30 group"
            >
              <div className="w-16 h-16 rounded-xl bg-background/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-inner">
                {feature.icon}
              </div>
              <h3 className="text-xl font-heading font-bold mb-3">{feature.title}</h3>
              <p className="text-foreground/60 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
