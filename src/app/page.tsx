import ErrorBoundary from '@/components/ErrorBoundary';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Certifications from '@/components/Certifications';
// import Experience from '@/components/Experience';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Services from '@/components/Services';
import WorkExperience from '@/components/WorkExperience';
import WhyHire from '@/components/WhyHire';
import Testimonials from '@/components/Testimonials';
import CTA from '@/components/CTA';
import Blog from '@/components/Blog';

export default function Home() {
  return (
    <ErrorBoundary>
      <main className="min-h-screen bg-slate-900">
        <Header />
        <Hero />
        <Services />
        <WorkExperience />
        <WhyHire />
        <Projects />
        <Testimonials />
        <CTA />
        <About />
        <Skills />
        <Certifications />
        {/* <Projects /> */}
        {/* <Experience /> */}
        {/* <Blog /> */}
        <Contact />
        <Footer />
      </main>
    </ErrorBoundary>
  );
}
