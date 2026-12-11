// @ts-nocheck — ported from the original Vite app; loosely typed legacy UI.
'use client';
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const STORAGE_KEY = 'mw_cookie_notice_dismissed';

interface CookieNoticeProps {
  onNavigateToCookies: () => void;
}

export function CookieNotice({ onNavigateToCookies }: CookieNoticeProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        const t = setTimeout(() => setShow(true), 800);
        return () => clearTimeout(t);
      }
    } catch {
      // localStorage blocked (sandboxed iframe) — show banner anyway
      const t = setTimeout(() => setShow(true), 800);
      return () => clearTimeout(t);
    }
  }, []);

  const dismiss = () => {
    try { localStorage.setItem(STORAGE_KEY, '1'); } catch { /* ignore */ }
    setShow(false);
  };

  const handleCookiePolicy = () => {
    dismiss();
    onNavigateToCookies();
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          role="region"
          aria-label="Cookie notice"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-[700px]"
        >
          <div className="bg-white border border-gray-200 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.08)] px-6 py-5">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 mb-1">Cookies</p>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Mobile Workforce uses essential cookies to ensure the website functions properly. We do not use analytics, advertising, or tracking cookies.{' '}
                  <button
                    onClick={handleCookiePolicy}
                    className="text-[#F82B65] hover:text-[#E01E55] underline underline-offset-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F82B65] focus-visible:ring-offset-2 rounded-sm"
                  >
                    Cookie Policy
                  </button>
                </p>
              </div>

              <div className="flex-shrink-0">
                <button
                  onClick={dismiss}
                  autoFocus
                  className="px-5 py-2 bg-[#F82B65] text-white text-sm font-semibold rounded-lg hover:bg-[#E01E55] transition-colors shadow-md shadow-[#F82B65]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F82B65] focus-visible:ring-offset-2 whitespace-nowrap"
                  aria-label="Accept cookies and dismiss this notice"
                >
                  Got it
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
