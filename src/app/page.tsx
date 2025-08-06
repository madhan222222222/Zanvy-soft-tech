import Header from '@/components/header';
import Hero from '@/components/hero';
import Courses from '@/components/courses';
import Internships from '@/components/internships';
import Placements from '@/components/placements';
import Recommendations from '@/components/recommendations';
import Contact from '@/components/contact';
import Footer from '@/components/footer';
import TrustedBy from '@/components/trusted-by';

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <TrustedBy />
        <Courses />
        <Internships />
        <Placements />
        <Recommendations />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
