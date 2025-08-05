import Link from 'next/link';
import { GraduationCap, Twitter, Linkedin, Github } from 'lucide-react';
import { Button } from './ui/button';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-secondary/50">
      <div className="container flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-6 w-6 text-primary" />
          <span className="font-headline text-lg font-semibold">SkillsElevate</span>
        </div>
        <p className="text-sm text-muted-foreground">
          © {currentYear} SkillsElevate. All rights reserved.
        </p>
        <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild>
                <Link href="#" aria-label="Twitter">
                    <Twitter className="h-5 w-5"/>
                </Link>
            </Button>
            <Button variant="ghost" size="icon" asChild>
                <Link href="#" aria-label="LinkedIn">
                    <Linkedin className="h-5 w-5"/>
                </Link>
            </Button>
             <Button variant="ghost" size="icon" asChild>
                <Link href="#" aria-label="GitHub">
                    <Github className="h-5 w-5"/>
                </Link>
            </Button>
        </div>
      </div>
    </footer>
  );
}
