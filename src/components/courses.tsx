import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { BookOpen, CalendarDays, Clock, User } from 'lucide-react';

const courses = [
  {
    title: 'Full-Stack Web Development',
    instructor: 'Jane Doe',
    schedule: 'Mon, Wed, Fri | 6-8 PM',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'web development code',
    tags: ['Live', 'Online'],
    syllabus: [
      'HTML, CSS, & JavaScript',
      'React & Next.js Frontend',
      'Node.js & Express Backend',
      'MongoDB & Relational Databases',
      'Deployment & DevOps',
    ],
  },
  {
    title: 'Data Science & Machine Learning',
    instructor: 'John Smith',
    schedule: 'Tue, Thu | 7-9 PM',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'data science chart',
    tags: ['Live', 'Online'],
    syllabus: [
      'Python for Data Science',
      'Pandas & NumPy',
      'Scikit-learn for ML',
      'Deep Learning with TensorFlow',
      'Data Visualization with Matplotlib',
    ],
  },
  {
    title: 'Cloud Computing with AWS',
    instructor: 'Samuel Green',
    schedule: 'Sat, Sun | 10 AM - 1 PM',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'cloud computing server',
    tags: ['Live', 'Online'],
    syllabus: [
      'Introduction to Cloud & AWS',
      'EC2, S3, and VPC',
      'Serverless with Lambda',
      'Databases on AWS (RDS, DynamoDB)',
      'AWS Security & Best Practices',
    ],
  },
];

export default function Courses() {
  return (
    <section id="courses" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Live Courses</div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
              Our Online Courses
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Interactive, live online courses taught by industry experts to provide you with the most in-demand IT skills.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 py-12 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-3">
          {courses.map((course) => (
            <Card key={course.title} className="flex flex-col">
              <CardHeader className="pb-4">
                <Image
                  src={course.image}
                  width="600"
                  height="400"
                  alt={course.title}
                  data-ai-hint={course.dataAiHint}
                  className="mb-4 aspect-video overflow-hidden rounded-t-lg object-cover"
                />
                <div className="flex gap-2">
                    {course.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                </div>
                <CardTitle className="mt-2 text-2xl">{course.title}</CardTitle>
                <CardDescription className="flex items-center gap-2 pt-2 text-sm">
                  <User className="h-4 w-4" />
                  <span>{course.instructor}</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <Accordion type="single" collapsible>
                  <AccordionItem value="item-1">
                    <AccordionTrigger className="text-base">
                        <div className="flex items-center gap-2">
                            <BookOpen className="h-5 w-5" /> Syllabus
                        </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
                        {course.syllabus.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
              <CardFooter className="mt-auto border-t px-6 py-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CalendarDays className="h-4 w-4" />
                  <span>{course.schedule}</span>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
