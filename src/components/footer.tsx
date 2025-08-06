
import Link from 'next/link';
import { Atom, Brain } from 'lucide-react';

const LogoIcon = () => (
    <div className="relative h-8 w-8 text-primary">
        <Atom className="absolute animate-spin [animation-duration:10s]" />
        <Brain className="absolute" />
    </div>
)

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-secondary/50">
      <div className="container flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
        <div className="flex items-center gap-2">
            <LogoIcon />
          <span className="font-headline text-lg font-semibold">
            <span className="text-pink-600">ZA</span>
            <span
              className="bg-gradient-to-r from-pink-600 to-blue-600 bg-clip-text text-transparent"
            >
              N
            </span>
            <span className="text-blue-600">VY</span>
            <span className="text-blue-600"> Soft Tech</span>
          </span>
        </div>
        <p className="text-sm text-muted-foreground">
          © {currentYear} Zanvy Soft Tech. All rights reserved.
        </p>
        <div />
      </div>
    </footer>
  );
}
