'use client';

import { useEffect, useState } from 'react';

const COOKIE_KEY = 'dca-cookie-consent';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(COOKIE_KEY);
      if (!stored) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const setChoice = (choice) => {
    try {
      localStorage.setItem(
        COOKIE_KEY,
        JSON.stringify({ choice, ts: new Date().toISOString() })
      );
    } catch {}
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-50 px-4 pb-4 sm:px-6 sm:pb-6"
    >
      <div className="mx-auto max-w-4xl rounded-xl border border-gray-200 bg-white p-5 shadow-lg sm:flex sm:items-center sm:gap-4">
        <div className="flex-1 text-sm text-gray-700">
          <p className="font-semibold text-gray-900">We value your privacy</p>
          <p className="mt-1">
            We use essential cookies to keep you logged in and optional analytics
            cookies to improve the site. You can accept all, accept only essential,
            or read our{' '}
            <a href="/privacy" className="text-brand-600 underline">
              privacy policy
            </a>
            .
          </p>
        </div>
        <div className="mt-4 flex flex-col gap-2 sm:mt-0 sm:flex-row">
          <button
            type="button"
            onClick={() => setChoice('essential')}
            className="btn-secondary"
          >
            Essential only
          </button>
          <button
            type="button"
            onClick={() => setChoice('all')}
            className="btn-primary"
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  );
}
