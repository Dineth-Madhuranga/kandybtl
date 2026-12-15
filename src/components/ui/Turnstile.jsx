import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

// Cloudflare Turnstile (spam protection). Loads Cloudflare's script once, renders the
// widget, and reports a token via onToken (null when it expires or errors).
// Parent can call ref.current.reset() after each submit: tokens are single-use.
const SCRIPT_ID = 'cf-turnstile-script';
const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

let scriptPromise;
const loadTurnstile = () => {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const existing = document.getElementById(SCRIPT_ID);
      const script = existing || Object.assign(document.createElement('script'), { id: SCRIPT_ID, src: SCRIPT_SRC, async: true, defer: true });
      script.addEventListener('load', () => resolve(window.turnstile));
      script.addEventListener('error', () => { scriptPromise = undefined; reject(new Error('Could not load Cloudflare Turnstile')); });
      if (!existing) document.head.appendChild(script);
    });
  }
  return scriptPromise;
};

const Turnstile = forwardRef(({ siteKey, onToken, action = 'contact', className = '' }, ref) => {
  const containerRef = useRef(null);
  const widgetIdRef = useRef(null);
  const onTokenRef = useRef(onToken);
  onTokenRef.current = onToken;

  useImperativeHandle(ref, () => ({
    reset() {
      onTokenRef.current?.(null);
      if (window.turnstile && widgetIdRef.current != null) window.turnstile.reset(widgetIdRef.current);
    },
  }), []);

  useEffect(() => {
    let cancelled = false;
    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !containerRef.current) return;
        widgetIdRef.current = turnstile.render(containerRef.current, {
          sitekey: siteKey,
          action,
          theme: 'dark',
          size: 'flexible',
          callback: (token) => onTokenRef.current?.(token),
          'expired-callback': () => onTokenRef.current?.(null),
          'error-callback': () => onTokenRef.current?.(null),
        });
      })
      .catch((err) => console.error(err));

    return () => {
      cancelled = true;
      if (window.turnstile && widgetIdRef.current != null) window.turnstile.remove(widgetIdRef.current);
      widgetIdRef.current = null;
    };
  }, [siteKey, action]);

  return <div ref={containerRef} className={className} />;
});

Turnstile.displayName = 'Turnstile';

export default Turnstile;
