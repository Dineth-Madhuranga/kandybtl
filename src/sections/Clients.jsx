import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from '../components/ui/SectionHeading';
import { LogoCarousel } from '../components/ui/LogoCarousel';

gsap.registerPlugin(ScrollTrigger);

// De-duplicated client logos (87 unique)
const CLIENT_LOGOS = [
  { id: 1, src: "https://i.postimg.cc/8zGYL2ZZ/341146065-7452821770955585-2457594377324138898-n.jpg", name: "Client 1" },
  { id: 2, src: "https://i.postimg.cc/y8TbjL5s/image-removebg-preview.png", name: "Client 2" },
  { id: 3, src: "https://i.postimg.cc/CKL6QjTD/image-removebg-preview-1.png", name: "Client 3" },
  { id: 4, src: "https://i.postimg.cc/Y9vDpMSC/image-removebg-preview-10.png", name: "Client 4" },
  { id: 5, src: "https://i.postimg.cc/sfZHqj8n/image-removebg-preview-11.png", name: "Client 5" },
  { id: 6, src: "https://i.postimg.cc/sDY6fn37/image-removebg-preview-12.png", name: "Client 6" },
  { id: 7, src: "https://i.postimg.cc/K8Q0BRkY/image-removebg-preview-13.png", name: "Client 7" },
  { id: 8, src: "https://i.postimg.cc/J4VYLwCR/image-removebg-preview-14.png", name: "Client 8" },
  { id: 9, src: "https://i.postimg.cc/rwqhDSpb/image-removebg-preview-15.png", name: "Client 9" },
  { id: 10, src: "https://i.postimg.cc/5tRpKTmd/image-removebg-preview-16.png", name: "Client 10" },
  { id: 11, src: "https://i.postimg.cc/XvJQ84dk/image-removebg-preview-17.png", name: "Client 11" },
  { id: 12, src: "https://i.postimg.cc/prDZTTMR/image-removebg-preview-18.png", name: "Client 12" },
  { id: 13, src: "https://i.postimg.cc/rmRjBjhd/image-removebg-preview-19.png", name: "Client 13" },
  { id: 14, src: "https://i.postimg.cc/7LsQ8fwR/image-removebg-preview-2.png", name: "Client 14" },
  { id: 15, src: "https://i.postimg.cc/7hv9wzcK/image-removebg-preview-20.png", name: "Client 15" },
  { id: 16, src: "https://i.postimg.cc/SQ8VVZ23/image-removebg-preview-21.png", name: "Client 16" },
  { id: 17, src: "https://i.postimg.cc/Z5Ycb47z/image-removebg-preview-22.png", name: "Client 17" },
  { id: 18, src: "https://i.postimg.cc/jdbc1zy5/image-removebg-preview-23.png", name: "Client 18" },
  { id: 19, src: "https://i.postimg.cc/15rB1fKK/image-removebg-preview-24.png", name: "Client 19" },
  { id: 20, src: "https://i.postimg.cc/Dz8PG53C/image-removebg-preview-25.png", name: "Client 20" },
  { id: 21, src: "https://i.postimg.cc/4dcvLddV/image-removebg-preview-26.png", name: "Client 21" },
  { id: 22, src: "https://i.postimg.cc/qvmGgSSh/image-removebg-preview-27.png", name: "Client 22" },
  { id: 23, src: "https://i.postimg.cc/T1qVx4nP/image-removebg-preview-28.png", name: "Client 23" },
  { id: 24, src: "https://i.postimg.cc/tRhtFY8H/image-removebg-preview-29.png", name: "Client 24" },
  { id: 25, src: "https://i.postimg.cc/d1gH3p7m/image-removebg-preview-3.png", name: "Client 25" },
  { id: 26, src: "https://i.postimg.cc/zX7CP4Jt/image-removebg-preview-30.png", name: "Client 26" },
  { id: 27, src: "https://i.postimg.cc/t4g30DJX/image-removebg-preview-31.png", name: "Client 27" },
  { id: 28, src: "https://i.postimg.cc/CLSC7wVn/image-removebg-preview-32.png", name: "Client 28" },
  { id: 29, src: "https://i.postimg.cc/GmSkbYTv/image-removebg-preview-33.png", name: "Client 29" },
  { id: 30, src: "https://i.postimg.cc/xdJL8CLh/image-removebg-preview-34.png", name: "Client 30" },
  { id: 31, src: "https://i.postimg.cc/LXjfkbCV/image-removebg-preview-35.png", name: "Client 31" },
  { id: 32, src: "https://i.postimg.cc/N03mHc4M/image-removebg-preview-36.png", name: "Client 32" },
  { id: 33, src: "https://i.postimg.cc/KjNMwgyk/image-removebg-preview-37.png", name: "Client 33" },
  { id: 34, src: "https://i.postimg.cc/Rh9tgL2x/image-removebg-preview-38.png", name: "Client 34" },
  { id: 35, src: "https://i.postimg.cc/mZNCtKFL/image-removebg-preview-39.png", name: "Client 35" },
  { id: 36, src: "https://i.postimg.cc/0jmtwnDg/image-removebg-preview-4.png", name: "Client 36" },
  { id: 37, src: "https://i.postimg.cc/7YH77Xgg/image-removebg-preview-40.png", name: "Client 37" },
  { id: 38, src: "https://i.postimg.cc/15vFK6Hb/image-removebg-preview-41.png", name: "Client 38" },
  { id: 39, src: "https://i.postimg.cc/8z3r2SxH/image-removebg-preview-42.png", name: "Client 39" },
  { id: 40, src: "https://i.postimg.cc/rwzrZmZs/image-removebg-preview-43.png", name: "Client 40" },
  { id: 41, src: "https://i.postimg.cc/KYMgFW2y/image-removebg-preview-44.png", name: "Client 41" },
  { id: 42, src: "https://i.postimg.cc/2SJzk8k1/image-removebg-preview-45.png", name: "Client 42" },
  { id: 43, src: "https://i.postimg.cc/fLQDd20Z/image-removebg-preview-46.png", name: "Client 43" },
  { id: 44, src: "https://i.postimg.cc/ZRPZx8rN/image-removebg-preview-47.png", name: "Client 44" },
  { id: 45, src: "https://i.postimg.cc/yYpKjYSL/image-removebg-preview-48.png", name: "Client 45" },
  { id: 46, src: "https://i.postimg.cc/QxdscWVB/image-removebg-preview-49.png", name: "Client 46" },
  { id: 47, src: "https://i.postimg.cc/VLfs4VZk/image-removebg-preview-5.png", name: "Client 47" },
  { id: 48, src: "https://i.postimg.cc/XYTbMHLF/image-removebg-preview-50.png", name: "Client 48" },
  { id: 49, src: "https://i.postimg.cc/9XpC4BX5/image-removebg-preview-51.png", name: "Client 49" },
  { id: 50, src: "https://i.postimg.cc/wBLd9X4r/image-removebg-preview-52.png", name: "Client 50" },
  { id: 51, src: "https://i.postimg.cc/DZckX2Td/image-removebg-preview-53.png", name: "Client 51" },
  { id: 52, src: "https://i.postimg.cc/5yNc5Z9c/image-removebg-preview-54.png", name: "Client 52" },
  { id: 53, src: "https://i.postimg.cc/RVh5W5bK/image-removebg-preview-55.png", name: "Client 53" },
  { id: 54, src: "https://i.postimg.cc/SNP08Tw5/image-removebg-preview-56.png", name: "Client 54" },
  { id: 55, src: "https://i.postimg.cc/RZJkT1m0/image-removebg-preview-57.png", name: "Client 55" },
  { id: 56, src: "https://i.postimg.cc/VNy3ZSsW/image-removebg-preview-58.png", name: "Client 56" },
  { id: 57, src: "https://i.postimg.cc/XJ4t3TCZ/image-removebg-preview-59.png", name: "Client 57" },
  { id: 58, src: "https://i.postimg.cc/5thN39Th/image-removebg-preview-6.png", name: "Client 58" },
  { id: 59, src: "https://i.postimg.cc/gjB7VjBR/image-removebg-preview-60.png", name: "Client 59" },
  { id: 60, src: "https://i.postimg.cc/NMDS0p6d/image-removebg-preview-61.png", name: "Client 60" },
  { id: 61, src: "https://i.postimg.cc/tJgfnWDp/image-removebg-preview-62.png", name: "Client 61" },
  { id: 62, src: "https://i.postimg.cc/c4r2s7rc/image-removebg-preview-63.png", name: "Client 62" },
  { id: 63, src: "https://i.postimg.cc/mkhXgR2r/image-removebg-preview-64.png", name: "Client 63" },
  { id: 64, src: "https://i.postimg.cc/QMrykRS6/image-removebg-preview-65.png", name: "Client 64" },
  { id: 65, src: "https://i.postimg.cc/PxSVHNHc/image-removebg-preview-66.png", name: "Client 65" },
  { id: 66, src: "https://i.postimg.cc/MT63gVCV/image-removebg-preview-67.png", name: "Client 66" },
  { id: 67, src: "https://i.postimg.cc/pXwGRwN2/image-removebg-preview-68.png", name: "Client 67" },
  { id: 68, src: "https://i.postimg.cc/SR5ZX5Jf/image-removebg-preview-69.png", name: "Client 68" },
  { id: 69, src: "https://i.postimg.cc/66L5rX0P/image-removebg-preview-7.png", name: "Client 69" },
  { id: 70, src: "https://i.postimg.cc/YqGDcpsn/image-removebg-preview-70.png", name: "Client 70" },
  { id: 71, src: "https://i.postimg.cc/3rbfbyn0/image-removebg-preview-71.png", name: "Client 71" },
  { id: 72, src: "https://i.postimg.cc/JnYxggcC/image-removebg-preview-72.png", name: "Client 72" },
  { id: 73, src: "https://i.postimg.cc/sxtcfhNn/image-removebg-preview-73.png", name: "Client 73" },
  { id: 74, src: "https://i.postimg.cc/XqZL08QG/image-removebg-preview-74.png", name: "Client 74" },
  { id: 75, src: "https://i.postimg.cc/3r69Fsxg/image-removebg-preview-75.png", name: "Client 75" },
  { id: 76, src: "https://i.postimg.cc/x1VRWLH8/image-removebg-preview-76.png", name: "Client 76" },
  { id: 77, src: "https://i.postimg.cc/wB0QyPrR/image-removebg-preview-77.png", name: "Client 77" },
  { id: 78, src: "https://i.postimg.cc/BvqCvsmG/image-removebg-preview-78.png", name: "Client 78" },
  { id: 79, src: "https://i.postimg.cc/ydxXFjqQ/image-removebg-preview-79.png", name: "Client 79" },
  { id: 80, src: "https://i.postimg.cc/cCmx0RCW/image-removebg-preview-8.png", name: "Client 80" },
  { id: 81, src: "https://i.postimg.cc/s1dYCRMq/image-removebg-preview-81.png", name: "Client 81" },
  { id: 82, src: "https://i.postimg.cc/LXWkvP2H/image-removebg-preview-82.png", name: "Client 82" },
  { id: 83, src: "https://i.postimg.cc/L5ZtWs8j/image-removebg-preview-83.png", name: "Client 83" },
  { id: 84, src: "https://i.postimg.cc/CLktBhsZ/image-removebg-preview-84.png", name: "Client 84" },
  { id: 85, src: "https://i.postimg.cc/dQzpVkrP/image-removebg-preview-85.png", name: "Client 85" },
  { id: 86, src: "https://i.postimg.cc/FFfwvgfV/image-removebg-preview-86.png", name: "Client 86" },
  { id: 87, src: "https://i.postimg.cc/YCjrBmHc/image-removebg-preview-9.png", name: "Client 87" },
];

const Clients = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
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
    <section ref={sectionRef} className="section-padding pt-12 md:pt-16 pb-24 md:pb-32 bg-vanta relative overflow-hidden">
      {/* Subtle top divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <SectionHeading label="Our Clients" title="Trusted By Leading Brands" align="center" />



      <div ref={contentRef} className="opacity-0 max-w-6xl mx-auto">
        <LogoCarousel columnCount={8} logos={CLIENT_LOGOS} />
      </div>

      {/* Subtle bottom divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
    </section>
  );
};

export default Clients;
