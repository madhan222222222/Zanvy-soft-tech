
import Link from 'next/link';
import { LogoIcon } from './logo-icon';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-secondary/50">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 sm:flex-row">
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
        <div className="text-center">
            <p className="font-semibold text-lg">
                <span className="text-pink-600">Zanvy</span>
                <span className="text-blue-600"> Soft</span>
                <span className="text-pink-600"> Tech</span>
                <span className="text-muted-foreground"> Private Limited</span>
            </p>
             <p className="text-sm text-muted-foreground mt-1">
                © {currentYear} Zanvy Soft Tech. All rights reserved.
            </p>
        </div>
        <div />
      </div>
    </footer>
  );
}
