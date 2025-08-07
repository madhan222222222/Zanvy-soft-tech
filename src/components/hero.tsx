
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  return (
    <section id="hero" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <h1 className="font-body text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                <span className="text-blue-600">Elevate Your IT Career with Expert-Led</span>{' '}
                <span className="text-pink-600">Training &amp; Placement!</span>
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                Join Zanvy Soft Tech for live online courses, hands-on internships with real-time projects, and guaranteed placement assistance to launch your tech career.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button asChild size="lg">
                <Link href="https://forms.gle/YvRxatgVsWdZAK7K9" target="_blank">Apply Now</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#courses">Explore Courses</Link>
              </Button>
            </div>
          </div>
          <Image
            src="https://placehold.co/600x400.png"
            width="600"
            height="400"
            alt="Hero"
            data-ai-hint="students learning computers"
            className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
          />
        </div>
      </div>
    </section>
  );
}
