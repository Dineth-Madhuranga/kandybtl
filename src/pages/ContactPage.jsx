import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import MagneticButton from '../components/ui/MagneticButton';
import Turnstile from '../components/ui/Turnstile';
import { BRAND, LOCATIONS } from '../data/siteContent';

// Cloudflare Turnstile site key (public). Set VITE_TURNSTILE_SITE_KEY in .env and in Vercel.
const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY;

const ContactPage = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const formRef = useRef(null);
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [errorMessage, setErrorMessage] = useState('');
  const [turnstileToken, setTurnstileToken] = useState(null);
  const turnstileRef = useRef(null);
  const waitingForCheck = Boolean(TURNSTILE_SITE_KEY) && !turnstileToken;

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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (status === 'sent' || status === 'error') setStatus('idle');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending' || waitingForCheck) return;

    setStatus('sending');
    setErrorMessage('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...formData,
          botcheck: e.target.elements.botcheck?.checked || false,
          turnstileToken,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        // Show validation problems (400) to the visitor; keep server faults generic
        if (res.status === 400 && data.message) setErrorMessage(data.message);
        throw new Error(data.message || `Request failed (${res.status})`);
      }
      setStatus('sent');
      setFormData({ name: '', email: '', company: '', message: '' });
    } catch (err) {
      console.error('Contact form submission failed:', err);
      setStatus('error');
    } finally {
      // Turnstile tokens are single-use: get a fresh one for the next submission
      turnstileRef.current?.reset();
    }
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
              <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" aria-hidden="true" />
              {TURNSTILE_SITE_KEY && (
                <Turnstile ref={turnstileRef} siteKey={TURNSTILE_SITE_KEY} onToken={setTurnstileToken} action="contact" />
              )}
              <MagneticButton strength={0.3}>
                <button type="submit" disabled={status === 'sending' || waitingForCheck} title={waitingForCheck ? 'Please complete the security check' : undefined} className="px-10 py-5 bg-brand text-chalk font-display font-bold text-sm uppercase tracking-[0.1em] transition-all duration-300 hover:bg-chalk hover:text-vanta disabled:opacity-60 disabled:cursor-not-allowed" data-cursor="SEND">
                  {status === 'sending' ? 'Sending…' : 'Send Message'}
                </button>
              </MagneticButton>
              <div aria-live="polite">
                {status === 'sent' && (
                  <p className="text-sm font-body text-brand-light">Thank you — your message has been sent. We've emailed you a confirmation and will get back to you shortly.</p>
                )}
                {status === 'error' && (
                  <p className="text-sm font-body text-red-400">
                    {errorMessage || "Sorry, your message couldn't be sent."} Please try again, or email us at{' '}
                    <a href={`mailto:${BRAND.email.general}`} className="underline hover:text-chalk">{BRAND.email.general}</a>.
                  </p>
                )}
              </div>
            </form>
          </div>

          {/* Contact info */}
          <div className="space-y-10">
            <div>
              <h3 className="text-meta uppercase tracking-[0.15em] text-brand-light font-body mb-4">Phone</h3>
              <a href={`tel:${BRAND.phone.replace(/\s/g, '')}`} className="text-2xl text-chalk font-display hover:text-brand-light transition-colors">{BRAND.phone}</a>
              <a
                href={`https://wa.me/${BRAND.whatsapp.number}?text=${encodeURIComponent(BRAND.whatsapp.message)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex w-fit items-center gap-3 px-5 py-3 border border-white/[0.12] text-chalk font-display font-semibold text-xs uppercase tracking-[0.15em] transition-all duration-300 hover:border-[#25D366] hover:text-[#25D366]"
                aria-label={`Chat with Kandy BTL on WhatsApp at ${BRAND.phone}`}
                data-cursor="WHATSAPP"
              >
                <svg className="w-5 h-5 text-[#25D366]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
                </svg>
                Chat on WhatsApp
              </a>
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
