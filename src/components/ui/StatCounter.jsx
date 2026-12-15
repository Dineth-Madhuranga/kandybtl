import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const StatCounter = ({ value, suffix = '', label, description }) => {
  const counterRef = useRef(null);
  const containerRef = useRef(null);
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const obj = { val: 0 };

      gsap.to(obj, {
        val: value,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        onUpdate: () => {
          setDisplayValue(Math.floor(obj.val));
        },
      });

      // Container fade in
      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [value]);

  return (
    <div ref={containerRef} className="text-center md:text-left group">
      <div className="flex items-baseline justify-center md:justify-start gap-1">
        <span
          ref={counterRef}
          className="font-display font-bold text-display-lg text-chalk tabular-nums"
        >
          {displayValue.toLocaleString()}
        </span>
        <span className="font-display font-bold text-display-md text-brand-light">
          {suffix}
        </span>
      </div>
      <p className="text-meta uppercase tracking-[0.15em] text-concrete font-body mt-2">
        {label}
      </p>
      {description && (
        <p className="text-sm text-concrete/60 font-body mt-2 max-w-[200px] mx-auto md:mx-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {description}
        </p>
      )}
    </div>
  );
};

export default StatCounter;
