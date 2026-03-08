import React from 'react';
import { BrainCircuit, MessageSquareText, ShieldCheck, Target } from 'lucide-react';

const features = [
  {
    name: 'Advanced AI Predictions',
    description: 'Our proprietary machine learning models analyze millions of data points across historical matches, player stats, and weather conditions to deliver high-probability betting signals.',
    icon: BrainCircuit,
    color: 'text-accent',
    bg: 'bg-accent/10',
    border: 'border-accent/20'
  },
  {
    name: 'Live Tipster Group Chats',
    description: 'Connect directly with verified elite tipsters in real-time. Join exclusive community chats during matches to get live analysis, cash-out advice, and dynamic picks.',
    icon: MessageSquareText,
    color: 'text-primary',
    bg: 'bg-primary/10',
    border: 'border-primary/20'
  },
  {
    name: 'Real-Time Odds Arbitrage',
    description: 'Instantly identify discrepancies across 50+ bookmakers. Lock in guaranteed profits with our scanning engine that alerts you to arbitrage opportunities before lines move.',
    icon: Target,
    color: 'text-warning',
    bg: 'bg-warning/10',
    border: 'border-warning/20'
  },
  {
    name: 'Bankroll Management Protocol',
    description: 'Protect your capital with enterprise-grade risk management tools. Set automated staking plans based on Kelly Criterion algorithms to ensure long-term sustainable growth.',
    icon: ShieldCheck,
    color: 'text-success',
    bg: 'bg-success/10',
    border: 'border-success/20'
  }
];

export default function Features() {
  return (
    <section className="py-24 relative overflow-hidden bg-background">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">Enterprise Advantage</h2>
          <p className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl text-white">
            Unfair advantages, <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">delivered daily</span>.
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-400 mx-auto">
            Stop guessing. Start investing with institutional-grade data and expert guidance.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div 
              key={feature.name} 
              className={`relative rounded-2xl border ${feature.border} glass-card p-8 hover:-translate-y-1 transition-transform duration-300 group`}
            >
              <div className="absolute -inset-px rounded-2xl border-2 border-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" 
                   style={{ borderColor: 'var(--color-primary)' }} />
              
              <div className={`inline-flex items-center justify-center rounded-xl ${feature.bg} p-3 mb-6`}>
                <feature.icon className={`h-8 w-8 ${feature.color}`} aria-hidden="true" />
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3">
                {feature.name}
              </h3>
              
              <p className="text-gray-400 leading-relaxed text-base">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
