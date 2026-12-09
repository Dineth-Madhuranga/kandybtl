import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MagneticButton from '../components/ui/MagneticButton';
import { BRAND } from '../data/siteContent';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const detailsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current,
        { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
        { clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 1, ease: 'power4.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none reverse' } }
      );
      gsap.fromTo(detailsRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 60%', toggleActions: 'play none none reverse' } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding section-spacing relative">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-light/30 to-transparent" />
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-meta uppercase tracking-[0.25em] text-brand-light font-body mb-8">Get In Touch</p>
        <h2 ref={headingRef} className="font-display font-bold text-display-xl text-chalk mb-12 clip-hidden">
          LET'S WORK<br />TOGETHER
        </h2>
        <div ref={detailsRef} className="opacity-0 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-asphalt border border-white/[0.06]">
              <p className="text-meta uppercase tracking-[0.15em] text-brand-light font-body mb-3">Phone</p>
              <a href={`tel:${BRAND.phone.replace(/\s/g, '')}`} className="text-lg text-chalk font-display hover:text-brand-light transition-colors">{BRAND.phone}</a>
            </div>
            <div className="p-6 bg-asphalt border border-white/[0.06]">
              <p className="text-meta uppercase tracking-[0.15em] text-brand-light font-body mb-3">Email</p>
              <a href={`mailto:${BRAND.email.marketing}`} className="text-sm text-chalk font-body hover:text-brand-light transition-colors break-all">{BRAND.email.marketing}</a>
              <br />
              <a href={`mailto:${BRAND.email.general}`} className="text-sm text-concrete font-body hover:text-brand-light transition-colors break-all">{BRAND.email.general}</a>
            </div>
            <div className="p-6 bg-asphalt border border-white/[0.06]">
              <p className="text-meta uppercase tracking-[0.15em] text-brand-light font-body mb-3">Hours</p>
              <p className="text-sm text-chalk font-body">{BRAND.hours.weekday}</p>
              <p className="text-sm text-concrete font-body">{BRAND.hours.weekend}</p>
            </div>
          </div>
          <div className="pt-4">
            <MagneticButton strength={0.3}>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-5 bg-brand text-chalk font-display font-bold text-sm uppercase tracking-[0.1em] transition-all duration-300 hover:bg-chalk hover:text-vanta" data-cursor="CONTACT">
                Start A Project
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
