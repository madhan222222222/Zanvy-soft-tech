import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Award, Building, MessageSquareQuote } from 'lucide-react';

const testimonials = [
  {
    name: 'Alex Johnson',
    role: 'Software Engineer @ TechCorp',
    quote: "SkillsElevate's placement team was phenomenal. They helped me polish my resume and prepared me for interviews, landing me my dream job!",
    image: 'https://placehold.co/100x100.png',
    dataAiHint: 'person smiling'
  },
  {
    name: 'Maria Garcia',
    role: 'Data Analyst @ DataDriven Inc.',
    quote: 'The real-time project internship was a game-changer. It gave me the confidence and practical skills that employers were looking for.',
    image: 'https://placehold.co/100x100.png',
    dataAiHint: 'woman professional'
  },
  {
    name: 'Chen Wei',
    role: 'Cloud Architect @ CloudNine',
    quote: 'From learning to certification and finally to getting a job, SkillsElevate supported me at every step. 100% genuine assistance as promised.',
    image: 'https://placehold.co/100x100.png',
    dataAiHint: 'man professional'
  },
];

const partners = [
  { name: 'TechCorp', logo: 'https://placehold.co/150x50.png', dataAiHint: 'company logo' },
  { name: 'DataDriven Inc.', logo: 'https://placehold.co/150x50.png', dataAiHint: 'corporate brand' },
  { name: 'CloudNine Solutions', logo: 'https://placehold.co/150x50.png', dataAiHint: 'tech company' },
  { name: 'InnovateX', logo: 'https://placehold.co/150x50.png', dataAiHint: 'startup logo' },
  { name: 'QuantumLeap', logo: 'https://placehold.co/150x50.png', dataAiHint: 'innovation brand' },
  { name: 'NextGen Systems', logo: 'https://placehold.co/150x50.png', dataAiHint: 'systems logo' },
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
              We offer 100% genuine placement assistance, connecting you with our network of top hiring partners to help you secure your future in IT.
            </p>
          </div>
        </div>

        <div className="mx-auto grid max-w-5xl gap-8 py-12 lg:grid-cols-3 lg:gap-12">
          {testimonials.map((t) => (
            <Card key={t.name}>
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Image
                    src={t.image}
                    width={80}
                    height={80}
                    alt={t.name}
                    data-ai-hint={t.dataAiHint}
                    className="rounded-full"
                  />
                  <div>
                    <CardTitle>{t.name}</CardTitle>
                    <CardDescription>{t.role}</CardDescription>
                  </div>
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
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12">
            {partners.map(p => (
              <Image key={p.name} src={p.logo} width={150} height={50} alt={p.name} data-ai-hint={p.dataAiHint} className="opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
