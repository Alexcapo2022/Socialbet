import Link from "next/link";
import { Button } from "./Button";

export const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 glass-card">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary w-6 h-6">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <polyline points="16 11 18 9 22 13"></polyline>
              <polyline points="22 9 22 13 18 13"></polyline>
            </svg>
          </div>
          <span className="font-heading font-bold text-2xl tracking-tight text-glow-primary">
            SocialBet
          </span>
        </Link>

        {/* Removed internal anchor navigation to prioritize the primary call to actions */}

        <div className="flex items-center gap-4">
          <Link href="/login" className="hidden sm:inline-flex">
            <Button variant="ghost">Ingresar</Button>
          </Link>
          <Link href="/register">
            <Button variant="primary" className="shadow-[0_0_20px_rgba(16,185,129,0.3)] flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <polyline points="16 11 18 9 22 13"></polyline>
                <polyline points="22 9 22 13 18 13"></polyline>
              </svg>
              Comenzar
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
};
