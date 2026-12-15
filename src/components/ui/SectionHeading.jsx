import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SectionHeading = ({ label, title, align = 'left', className = '' }) => {
  const containerRef = useRef(null);
  const labelRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          end: 'top 60%',
          toggleActions: 'play none none reverse',
        },
      });

      if (labelRef.current) {
        tl.fromTo(
          labelRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          0
        );
      }

      tl.fromTo(
        titleRef.current,
        { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
        { clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 0.8, ease: 'power4.out' },
        0.15
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const alignment = align === 'center' ? 'text-center' : 'text-left';

  return (
    <div ref={containerRef} className={`mb-16 md:mb-20 ${alignment} ${className}`}>
      {label && (
        <p
          ref={labelRef}
          className="text-meta uppercase tracking-[0.15em] text-concrete font-body mb-4"
        >
          {label}
        </p>
      )}
      <h2
        ref={titleRef}
        className="font-display font-semibold text-display-lg text-chalk"
      >
        {title}
      </h2>
    </div>
  );
};

export default SectionHeading;
