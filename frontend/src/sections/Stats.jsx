import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import StatCounter from '../components/ui/StatCounter';
import { STATS } from '../data/siteContent';

gsap.registerPlugin(ScrollTrigger);

const Stats = () => {
  const sectionRef = useRef(null);
  const taglineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        taglineRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding py-20 md:py-28 relative">
      {/* Top accent line */}
      <div className="w-full h-[1px] bg-brand-light/40 mb-16" />

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">
        {STATS.map((stat, index) => (
          <StatCounter
            key={index}
            value={stat.value}
            suffix={stat.suffix}
            label={stat.label}
            description={stat.description}
          />
        ))}
      </div>

      {/* Tagline */}
      <div ref={taglineRef} className="mt-16 text-center opacity-0">
        <p className="font-display font-semibold text-display-md text-chalk/80">
          10 Years of <span className="text-brand-light">Undefeated Success</span>
        </p>
        <p className="text-sm text-concrete font-body mt-4 max-w-lg mx-auto">
          In outdoor advertising across the Central Province of Sri Lanka
        </p>
      </div>

      {/* Bottom accent line */}
      <div className="w-full h-[1px] bg-brand-light/40 mt-16" />
    </section>
  );
};

export default Stats;
