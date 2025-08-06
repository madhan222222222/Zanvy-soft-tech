
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Briefcase, Code, Clock, Target } from 'lucide-react';
import Image from 'next/image';

const internships = [
  {
    title: 'Real-Time E-commerce Platform',
    description: 'Develop a full-featured e-commerce web application from scratch, including product catalog, shopping cart, and payment gateway integration.',
    skills: ['React', 'Node.js', 'MongoDB', 'Stripe API', 'Agile'],
    duration: '3 Months',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'ecommerce website project',
  },
  {
    title: 'AI-Powered Recommendation Engine',
    description: 'Build and train a machine learning model to provide personalized recommendations for a content delivery platform.',
    skills: ['Python', 'Pandas', 'Scikit-learn', 'Flask', 'REST APIs'],
    duration: '4 Months',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'machine learning algorithm',
  },
  {
    title: 'Cloud-Native Microservices App',
    description: 'Design and deploy a scalable, resilient application using a microservices architecture on the AWS cloud platform.',
    skills: ['Docker', 'Kubernetes', 'AWS Lambda', 'API Gateway', 'CI/CD'],
    duration: '3 Months',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'cloud infrastructure diagram',
  },
];

export default function Internships() {
  return (
    <section id="internships" className="w-full bg-secondary/50 py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Internships</div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
              Gain Real-World Experience
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Our internships provide hands-on experience with real-time projects, allowing you to build a strong portfolio and apply your skills.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 py-12 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-3">
          {internships.map((internship) => (
            <Card key={internship.title} className="flex flex-col">
              <CardHeader className="pb-4">
                 <Image
                  src={internship.image}
                  width="600"
                  height="400"
                  alt={internship.title}
                  data-ai-hint={internship.dataAiHint}
                  className="mb-4 aspect-video overflow-hidden rounded-t-lg object-cover"
                />
                <div className="flex items-center gap-2">
                    <Briefcase className="h-6 w-6 text-primary" />
                    <CardTitle className="text-2xl">{internship.title}</CardTitle>
                </div>
                <CardDescription className="pt-2">{internship.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                <div>
                  <h3 className="mb-2 flex items-center gap-2 font-semibold"><Target className="h-4 w-4"/>Skills Gained</h3>
                  <div className="flex flex-wrap gap-2">
                    {internship.skills.map((skill) => (
                      <Badge key={skill} variant="outline">{skill}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
              <CardFooter className="mt-auto border-t px-6 py-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>Duration: {internship.duration}</span>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
