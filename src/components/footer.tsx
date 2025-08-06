
import Link from 'next/link';
import { Brain, Sparkles } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-secondary/50">
      <div className="container flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
        <div className="flex items-center gap-2">
            <div className="relative">
              <Brain className="h-8 w-8 text-primary" />
              <Sparkles className="absolute -top-1 -right-1 h-4 w-4 text-accent" />
              <Sparkles className="absolute bottom-0 -left-1 h-3 w-3 text-accent/80" />
            </div>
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
