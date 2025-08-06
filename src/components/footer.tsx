import Link from 'next/link';
import { GraduationCap } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-secondary/50">
      <div className="container flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-6 w-6 text-primary" />
          <span className="font-headline text-lg font-semibold">Zanvy Soft Tech</span>
        </div>
        <p className="text-sm text-muted-foreground">
          © {currentYear} Zanvy Soft Tech. All rights reserved.
        </p>
        <div />
      </div>
    </footer>
  );
}
