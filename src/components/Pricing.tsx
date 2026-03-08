import React from 'react';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Scout',
    description: 'Perfect for casual bettors looking for an edge.',
    price: 'Free',
    frequency: 'forever',
    features: [
      'Basic AI Match Predictions (10/day)',
      'Access to Public Community Chat',
      'Daily Free Tip from Featured Tipster',
      'Basic Odds Comparison'
    ],
    cta: 'Join for Free',
    mostPopular: false,
    buttonClass: 'bg-card border border-border hover:bg-card-hover text-white',
  },
  {
    name: 'Pro Alpha',
    description: 'Institutional-grade data for serious investors.',
    price: '$49',
    frequency: '/month',
    features: [
      'Unlimited AI Predictions & Confidence Scores',
      'Private Live Tipster Group Chats',
      'Real-Time Arbitrage & Value Bet Alerts',
      'Bankroll Management Integration',
      'VIP Support Channel'
    ],
    cta: 'Start 7-Day Trial',
    mostPopular: true,
    buttonClass: 'bg-primary hover:bg-primary-hover text-white bg-glow-primary',
  }
];

export default function Pricing() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold sm:text-4xl text-white">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-xl text-gray-400 max-w-2xl mx-auto">
            Get ROI-positive on day one with our subscription plans designed for profitability.
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-stretch gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div 
              key={plan.name} 
              className={`flex flex-col w-full md:w-1/2 p-8 rounded-3xl glass-card relative transition-all duration-300 ${
                plan.mostPopular 
                  ? 'border-2 border-primary transform md:-translate-y-4 shadow-2xl bg-gradient-to-b from-card to-card/50' 
                  : 'border border-border'
              }`}
            >
              {plan.mostPopular && (
                <div className="absolute top-0 right-0 -mt-4 mr-8 px-4 py-1 text-xs font-bold uppercase tracking-wider text-white bg-primary rounded-full shadow-lg">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-gray-400">{plan.description}</p>
              </div>
              
              <div className="mb-8 flex items-baseline text-white">
                <span className="text-5xl font-extrabold tracking-tight">{plan.price}</span>
                <span className="mx-2 text-xl text-gray-400 font-medium">{plan.frequency}</span>
              </div>
              
              <ul className="flex-1 space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <Check className={`flex-shrink-0 w-6 h-6 mr-3 ${plan.mostPopular ? 'text-primary' : 'text-gray-500'}`} />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all ${plan.buttonClass}`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
