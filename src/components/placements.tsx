
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Award, Briefcase, GraduationCap } from 'lucide-react';

const testimonials = [
  {
    name: 'Mugesh',
    role: 'Frontend Developer @ TechCorp',
    quote: "Zanvy Soft Tech's placement team was phenomenal. The mock interviews were tough but incredibly helpful. They helped me polish my resume and prepared me for every possible question, which landed me my dream job!",
  },
  {
    name: 'Kiran',
    role: 'Python Fullstack Developer @ DataDriven Inc.',
    quote: 'The real-time project internship was a game-changer. It gave me the confidence and practical skills that employers were looking for. I could speak about my work with authority during interviews.',
  },
  {
    name: 'Ragu',
    role: 'AI & ML Developer @ CloudNine',
    quote: 'From learning to certification and finally to getting a job, Zanvy Soft Tech supported me at every step. 100% genuine assistance as promised.',
  },
];

const partners = [
  { name: 'HCL', logo: 'https://placehold.co/140x70.png', dataAiHint: 'HCL logo' },
  { name: 'Wipro', logo: 'https://placehold.co/140x70.png', dataAiHint: 'Wipro logo' },
  { name: 'TCS', logo: 'https://placehold.co/140x70.png', dataAiHint: 'TCS logo' },
  { name: 'Uber', logo: 'https://placehold.co/140x70.png', dataAiHint: 'Uber logo' },
  { name: 'Zoho', logo: 'https://placehold.co/140x70.png', dataAiHint: 'Zoho logo' },
  { name: 'Sutherland', logo: 'https://placehold.co/140x70.png', dataAiHint: 'Sutherland logo' },
  { name: 'Infosys', logo: 'https://placehold.co/140x70.png', dataAiHint: 'Infosys logo' },
  { name: 'Siemens', logo: 'https://placehold.co/140x70.png', dataAiHint: 'Siemens logo' },
];

export default function Placements() {
  return (
    <section id="placements" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Placement Assistance</div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
              Launch Your Career with Confidence
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We offer 100% genuine placement assistance for everyone—whether you're a fresher, an experienced professional, or returning from a career gap. We connect you with our network of top hiring partners to help you secure your future in IT.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-3 md:gap-12">
            <div className="flex flex-col items-center space-y-2 text-center">
                <GraduationCap className="h-10 w-10 text-primary" />
                <h3 className="font-bold">Freshers</h3>
                <p className="text-sm text-muted-foreground">Kickstart your career with our dedicated support for recent graduates.</p>
            </div>
             <div className="flex flex-col items-center space-y-2 text-center">
                <Briefcase className="h-10 w-10 text-primary" />
                <h3 className="font-bold">Experienced Professionals</h3>
                <p className="text-sm text-muted-foreground">Level up your career with opportunities that match your expertise.</p>
            </div>
             <div className="flex flex-col items-center space-y-2 text-center">
                <Award className="h-10 w-10 text-primary" />
                <h3 className="font-bold">Career Gap Returners</h3>
                <p className="text-sm text-muted-foreground">We help you confidently re-enter the workforce after a break.</p>
            </div>
        </div>

        <div className="mx-auto grid max-w-5xl gap-8 py-12 lg:grid-cols-3 lg:gap-12">
          {testimonials.map((t) => (
            <Card key={t.name}>
              <CardHeader>
                <div>
                  <CardTitle>{t.name}</CardTitle>
                  <CardDescription>{t.role}</CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground italic">"{t.quote}"</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16">
          <h3 className="mb-8 text-center text-2xl font-bold tracking-tighter">Our Hiring Partners</h3>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 lg:gap-x-12">
            {partners.map(p => (
              <div key={p.name} className="flex flex-col items-center gap-2 text-xl font-semibold text-muted-foreground transition-colors hover:text-foreground">
                <Image src={p.logo} alt={`${p.name} logo`} width={140} height={70} data-ai-hint={p.dataAiHint} className="object-contain rounded-md border bg-card p-2 shadow-sm transition-transform duration-300 ease-in-out hover:scale-105" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
