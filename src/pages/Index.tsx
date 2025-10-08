import React, { useEffect, Suspense } from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';

// Preload components to reduce critical request chains
const About = React.lazy(() => 
  import('@/components/About').then(module => {
    // Preload next components
    import('@/components/Skills');
    import('@/components/Experience');
    return module;
  })
);

const Skills = React.lazy(() => 
  import('@/components/Skills').then(module => {
    // Preload next components
    import('@/components/Projects');
    return module;
  })
);

const Experience = React.lazy(() => 
  import('@/components/Experience').then(module => {
    // Preload next components
    import('@/components/Contact');
    return module;
  })
);

const Projects = React.lazy(() => 
  import('@/components/Projects').then(module => {
    // Preload footer
    import('@/components/Footer');
    return module;
  })
);

const Contact = React.lazy(() => import('@/components/Contact'));
const Footer = React.lazy(() => import('@/components/Footer'));

const Index = () => {
  useEffect(() => {
    // Initialize scroll-triggered animations
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const element = entry.target as HTMLElement;
          element.classList.add('animate');
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    // Observe all fade-in-up elements
    document.querySelectorAll('.fade-in-up').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="animate-pulse">Loading...</div></div>}>
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
        <Footer />
      </Suspense>
    </div>
  );
};

export default Index;
