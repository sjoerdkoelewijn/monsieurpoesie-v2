import { useEffect, useState } from 'react';

const CONSENT_KEY = 'mp-consent';
const PLAUSIBLE_DOMAIN = import.meta.env.PUBLIC_PLAUSIBLE_DOMAIN as string | undefined;

function loadPlausible() {
  if (!PLAUSIBLE_DOMAIN) return;
  if (document.getElementById('mp-plausible')) return;
  const s = document.createElement('script');
  s.id = 'mp-plausible';
  s.defer = true;
  s.setAttribute('data-domain', PLAUSIBLE_DOMAIN);
  s.src = 'https://plausible.io/js/script.js';
  document.head.appendChild(s);
}

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let choice: string | null = null;
    try {
      choice = localStorage.getItem(CONSENT_KEY);
    } catch {
      /* localStorage niet beschikbaar */
    }
    if (choice === 'granted') {
      loadPlausible();
    } else if (choice !== 'denied') {
      setVisible(true);
    }
  }, []);

  function decide(granted: boolean) {
    try {
      localStorage.setItem(CONSENT_KEY, granted ? 'granted' : 'denied');
    } catch {
      /* negeren */
    }
    if (granted) loadPlausible();
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="cookie" role="dialog" aria-live="polite" aria-label="Cookiemelding">
      <p>
        Deze site gebruikt alleen anonieme, privacyvriendelijke statistieken (Plausible) om te zien
        welke gedichten gelezen worden. Er worden geen persoonlijke gegevens verzameld.
      </p>
      <div className="cookie__actions">
        <button type="button" onClick={() => decide(false)}>
          Weigeren
        </button>
        <button type="button" className="primary" onClick={() => decide(true)}>
          Accepteren
        </button>
      </div>
    </div>
  );
}
