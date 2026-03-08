import React from 'react';
import { TrendingUp, Activity, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-primary/20 mb-8 animate-fade-in-up">
          <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
          <span className="text-sm font-medium text-primary">Live AI Predictions Active</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
          Dominate the Bookies with <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent text-glow-primary">
            AI-Powered Precision
          </span>
        </h1>
        
        <p className="mt-4 text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-10">
          Get real-time betting predictions, connect with elite tipsters, and maximize your edge with enterprise-grade sports analytics.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary-hover text-white font-bold rounded-lg transition-all transform hover:scale-105 bg-glow-primary flex items-center justify-center gap-2">
            <Zap className="w-5 h-5" />
            Start Free Trial
          </button>
          <button className="w-full sm:w-auto px-8 py-4 glass-card hover:bg-card-hover font-bold rounded-lg transition-all flex items-center justify-center gap-2 border border-border">
            <Activity className="w-5 h-5 text-accent" />
            View Live Alpha
          </button>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto border-t border-border/50 pt-10">
          <div className="flex flex-col items-center">
            <div className="flex items-center text-3xl font-bold text-white mb-2">
              <TrendingUp className="w-6 h-6 text-primary mr-2" />
              78%
            </div>
            <div className="text-sm text-gray-400 uppercase tracking-wider">Win Rate</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-3xl font-bold text-white mb-2">12.5k+</div>
            <div className="text-sm text-gray-400 uppercase tracking-wider">Active Bettors</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-3xl font-bold text-white mb-2">$4.2M</div>
            <div className="text-sm text-gray-400 uppercase tracking-wider">Verified Profit</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-3xl font-bold text-white mb-2">24/7</div>
            <div className="text-sm text-gray-400 uppercase tracking-wider">Live Analysis</div>
          </div>
        </div>
      </div>
    </section>
  );
}
