
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Brain, Menu, Sparkles } from 'lucide-react';

const navLinks = [
  { href: '#courses', label: 'Courses' },
  { href: '#internships', label: 'Internships' },
  { href: '#placements', label: 'Placements' },
  { href: '#contact', label: 'Contact' },
];

const Logo = () => (
    <span className="font-headline text-lg font-semibold">
        <span className="text-pink-600">ZA</span>
        <span className="bg-gradient-to-r from-pink-600 to-blue-600 bg-clip-text text-transparent">N</span>
        <span className="text-blue-600">VY</span>
        <span className="text-blue-600"> Soft Tech</span>
    </span>
)

export default function Header() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="#" className="mr-6 flex items-center gap-2">
            <div className="relative">
              <Brain className="h-8 w-8 text-primary" />
              <Sparkles className="absolute -top-1 -right-1 h-4 w-4 text-accent" />
              <Sparkles className="absolute bottom-0 -left-1 h-3 w-3 text-accent/80" />
            </div>
          <Logo />
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-4">
          <Button asChild className="hidden md:flex">
            <Link href="#recommendations">Get Recommendation</Link>
          </Button>
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <Link href="#" className="mr-6 flex items-center gap-2" onClick={() => setIsSheetOpen(false)}>
                <div className="relative">
                  <Brain className="h-8 w-8 text-primary" />
                  <Sparkles className="absolute -top-1 -right-1 h-4 w-4 text-accent" />
                  <Sparkles className="absolute bottom-0 -left-1 h-3 w-3 text-accent/80" />
                </div>
                <Logo />
              </Link>
              <div className="mt-6 grid gap-2 py-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="flex w-full items-center py-2 text-lg font-semibold"
                    onClick={() => setIsSheetOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <Button asChild className="mt-4">
                  <Link href="#recommendations" onClick={() => setIsSheetOpen(false)}>Get Recommendation</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
