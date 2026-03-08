"use client";

import { Button } from "@/components/ui/Button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col justify-center relative overflow-hidden">
      {/* Background glowing effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 flex justify-center">
        <div className="w-full max-w-md">
          {/* Back to Home */}
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-foreground/50 hover:text-foreground mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Volver al Inicio
          </Link>

          {/* Login Card */}
          <div className="glass-card p-8 sm:p-10 rounded-3xl border border-white/5 shadow-2xl bg-card/60 backdrop-blur-xl relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 h-1 w-32 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
            
            <div className="text-center mb-8">
              <Link href="/" className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/20 mb-6 group hover:bg-primary/30 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary w-7 h-7">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <polyline points="16 11 18 9 22 13"></polyline>
                  <polyline points="22 9 22 13 18 13"></polyline>
                </svg>
              </Link>
              <h1 className="font-heading text-3xl font-bold mb-2">Bienvenido de vuelta</h1>
              <p className="text-foreground/60 text-sm">Ingresa a tu cuenta para ver las fijas de hoy.</p>
            </div>

            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-1.5 ml-1">Email</label>
                <input 
                  type="email" 
                  placeholder="tu@email.com" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-colors"
                />
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-1.5 ml-1">
                  <label className="block text-sm font-medium text-foreground/80">Contraseña</label>
                  <Link href="#" className="text-xs text-primary hover:text-primary-hover transition-colors">
                    ¿Olvidaste tu contraseña?
                  </Link>
                </div>
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-colors"
                />
              </div>

              <Button variant="primary" className="w-full mt-2">
                Ingresar a SocialBet
              </Button>
            </form>

            <div className="mt-8 pt-6 border-t border-white/5 text-center">
              <p className="text-sm text-foreground/60">
                ¿Aún no tienes cuenta?{' '}
                <Link href="/register" className="text-primary font-bold hover:underline">
                  Regístrate aquí
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
