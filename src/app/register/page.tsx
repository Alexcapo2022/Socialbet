"use client";

import { Button } from "@/components/ui/Button";
import { ArrowLeft, ShieldCheck, BrainCircuit, Users } from "lucide-react";
import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-background flex relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 flex justify-center lg:justify-between items-center z-10 py-12">
        
        {/* Left Column: Register Form */}
        <div className="w-full max-w-md lg:ml-12">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-foreground/50 hover:text-foreground mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Volver al Inicio
          </Link>

          <div className="glass-card p-8 sm:p-10 rounded-3xl border border-white/5 shadow-2xl bg-card/60 backdrop-blur-xl relative">
            <div className="absolute top-0 right-1/2 translate-x-1/2 h-1 w-32 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50" />
            
            <div className="mb-8">
              <Link href="/" className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-accent/20 mb-6 group hover:bg-accent/30 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent w-7 h-7">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <polyline points="16 11 18 9 22 13"></polyline>
                  <polyline points="22 9 22 13 18 13"></polyline>
                </svg>
              </Link>
              <h1 className="font-heading text-3xl font-bold mb-2">Únete a la Élite</h1>
              <p className="text-foreground/60 text-sm">Crea tu cuenta gratis y empieza a ganar con Inteligencia Artificial.</p>
            </div>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-foreground/80 mb-1 ml-1">Nombre</label>
                  <input type="text" placeholder="Tu nombre" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-accent/50 focus:bg-white/10 transition-colors" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-foreground/80 mb-1 ml-1">Apellido</label>
                  <input type="text" placeholder="Tu apellido" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-accent/50 focus:bg-white/10 transition-colors" />
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-medium text-foreground/80 mb-1 ml-1">Email</label>
                <input type="email" placeholder="tu@email.com" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-accent/50 focus:bg-white/10 transition-colors" />
              </div>
              
              <div>
                <label className="block text-xs font-medium text-foreground/80 mb-1 ml-1">Contraseña</label>
                <input type="password" placeholder="••••••••" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-accent/50 focus:bg-white/10 transition-colors" />
              </div>

              <div className="pt-2">
                <Button variant="secondary" className="w-full">
                  Crear Mi Cuenta Gratis
                </Button>
              </div>
            </form>

            <div className="mt-6 pt-6 border-t border-white/5 text-center">
              <p className="text-sm text-foreground/60">
                ¿Ya tienes una cuenta?{' '}
                <Link href="/login" className="text-accent font-bold hover:underline">
                  Ingresa aquí
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Value Props (Hidden on mobile) */}
        <div className="hidden lg:flex flex-col justify-center w-full max-w-lg mr-12 pl-12 border-l border-white/5">
          <h2 className="font-heading text-4xl font-bold mb-10 leading-tight">
            Descubre <span className="text-accent">las fijas</span> <br/>
            y gana con combinadas.
          </h2>

          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                <Users className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Apuestas Intuitivas</h4>
                <p className="text-foreground/60 text-sm leading-relaxed">¿Sin experiencia? No hay problema. Te decimos exactamente a qué equipo apostar y cuánto riesgo tomar, todo validado por IA.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <BrainCircuit className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Apuestas Sucesivas Seguras</h4>
                <p className="text-foreground/60 text-sm leading-relaxed">Arma combinadas de varios partidos con nuestras recomendaciones "seguras" para multiplicar tus ganancias con el menor riesgo posible.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-6 h-6 text-success" />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Doble Seguridad</h4>
                <p className="text-foreground/60 text-sm leading-relaxed">Cruza la opinión de expertos humanos con predicciones de algoritmos para maximizar tu ratio de éxito.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
