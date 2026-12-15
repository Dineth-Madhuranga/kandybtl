import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import Services from '../sections/Services';
import Contact from '../sections/Contact';
import { BRAND } from '../data/siteContent';

const ServicesPage = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(titleRef.current,
        { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
        { clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 1, delay: 0.3, ease: 'power4.out' }
      );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <main>
      <section ref={heroRef} className="min-h-[60vh] flex items-center section-padding pt-32">
        <div>
          <p className="text-meta uppercase tracking-[0.25em] text-brand-light font-body mb-6">Our Services</p>
          <h1 ref={titleRef} className="font-display font-bold text-display-xl text-chalk clip-hidden max-w-4xl">
            Comprehensive Outdoor Solutions
          </h1>
          <p className="text-lg text-concrete font-body mt-8 max-w-2xl leading-relaxed">
            {BRAND.name} offers end-to-end outdoor advertising solutions including hoardings, bus shelter ads, roundabout branding, street marketing, and brand activations across Kandy district.
          </p>
        </div>
      </section>
      <Services />
      <Contact />
    </main>
  );
};

export default ServicesPage;
