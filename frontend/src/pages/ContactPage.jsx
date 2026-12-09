import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import MagneticButton from '../components/ui/MagneticButton';
import { BRAND, LOCATIONS } from '../data/siteContent';

const ContactPage = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const formRef = useRef(null);
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(titleRef.current,
        { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
        { clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 1, delay: 0.3, ease: 'power4.out' }
      );
      gsap.fromTo(formRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.6, ease: 'power3.out' }
      );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Future: POST to backend API
    alert('Thank you for your inquiry. We will get back to you shortly!');
    setFormData({ name: '', email: '', company: '', message: '' });
  };

  const inputClass = "w-full bg-transparent border border-white/[0.08] px-5 py-4 text-chalk font-body text-sm focus:outline-none focus:border-brand-light/60 transition-colors duration-300 placeholder:text-concrete/40";

  return (
    <main ref={heroRef}>
      <section className="min-h-[60vh] flex items-center section-padding pt-32">
        <div>
          <p className="text-meta uppercase tracking-[0.25em] text-brand-light font-body mb-6">Contact</p>
          <h1 ref={titleRef} className="font-display font-bold text-display-xl text-chalk clip-hidden max-w-4xl">
            Let's Build Something
          </h1>
        </div>
      </section>

      <section ref={formRef} className="section-padding pb-32 opacity-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form */}
          <div>
            <h2 className="font-display font-semibold text-display-md text-chalk mb-8">Start A Project</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your Name" className={inputClass} required />
              <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email Address" className={inputClass} required />
              <input type="text" name="company" value={formData.company} onChange={handleChange} placeholder="Company (Optional)" className={inputClass} />
              <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Tell us about your project..." rows={6} className={`${inputClass} resize-none`} required />
              <MagneticButton strength={0.3}>
                <button type="submit" className="px-10 py-5 bg-brand text-chalk font-display font-bold text-sm uppercase tracking-[0.1em] transition-all duration-300 hover:bg-chalk hover:text-vanta" data-cursor="SEND">
                  Send Message
                </button>
              </MagneticButton>
            </form>
          </div>

          {/* Contact info */}
          <div className="space-y-10">
            <div>
              <h3 className="text-meta uppercase tracking-[0.15em] text-brand-light font-body mb-4">Phone</h3>
              <a href={`tel:${BRAND.phone.replace(/\s/g, '')}`} className="text-2xl text-chalk font-display hover:text-brand-light transition-colors">{BRAND.phone}</a>
            </div>
            <div>
              <h3 className="text-meta uppercase tracking-[0.15em] text-brand-light font-body mb-4">Email</h3>
              <a href={`mailto:${BRAND.email.marketing}`} className="text-lg text-chalk font-body hover:text-brand-light transition-colors block">{BRAND.email.marketing}</a>
              <a href={`mailto:${BRAND.email.general}`} className="text-lg text-concrete font-body hover:text-brand-light transition-colors block">{BRAND.email.general}</a>
            </div>
            <div>
              <h3 className="text-meta uppercase tracking-[0.15em] text-brand-light font-body mb-4">Office Hours</h3>
              <p className="text-chalk font-body">{BRAND.hours.weekday}</p>
              <p className="text-concrete font-body">{BRAND.hours.weekend}</p>
            </div>
            <div>
              <h3 className="text-meta uppercase tracking-[0.15em] text-brand-light font-body mb-4">Headquarters</h3>
              <p className="text-chalk font-body">{LOCATIONS[0].address}</p>
              <p className="text-concrete font-body">{LOCATIONS[0].city}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ContactPage;
