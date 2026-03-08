import React from 'react';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Pricing from '@/components/Pricing';

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col items-center w-full">
      {/* Navbar (Mock for MVP) */}
      <nav className="w-full h-20 border-b border-border/50 glass-card fixed top-0 z-50 flex items-center justify-between px-6 lg:px-12 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
          </div>
          <span className="font-extrabold text-xl tracking-tight">Alpha<span className="text-primary">Bet</span> AI</span>
        </div>
        <div className="hidden md:flex items-center gap-8 font-medium text-sm text-gray-300">
          <a href="#features" className="hover:text-primary transition-colors">Features</a>
          <a href="#pricing" className="hover:text-primary transition-colors">Pricing</a>
          <a href="#community" className="hover:text-primary transition-colors">VIP Team</a>
        </div>
        <div className="flex items-center gap-4">
          <button className="hidden sm:block text-sm font-bold text-gray-300 hover:text-white transition-colors">Login</button>
          <button className="px-5 py-2 text-sm font-bold bg-primary hover:bg-primary-hover text-white rounded-lg transition-all bg-glow-primary">
            Get Access
          </button>
        </div>
      </nav>

      {/* Main Content Sections */}
      <div className="w-full pt-20 flex flex-col items-center">
        <Hero />
        <div id="features" className="w-full">
          <Features />
        </div>
        <div id="pricing" className="w-full">
          <Pricing />
        </div>
      </div>

      {/* Footer */}
      <footer className="w-full py-12 border-t border-border/50 mt-12 bg-card">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between">
          <div className="mb-4 sm:mb-0">
            <span className="font-extrabold text-xl tracking-tight text-gray-500">Alpha<span className="text-gray-400">Bet</span> AI</span>
            <p className="mt-2 text-sm text-gray-500">Automated edge generation for modern bettors.</p>
          </div>
          <p className="text-sm text-gray-500">© 2026 AlphaBet AI Platform. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
