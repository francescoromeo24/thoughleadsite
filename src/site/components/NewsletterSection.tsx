// @ts-nocheck — ported from the original Vite app; loosely typed legacy UI.
'use client';
import React, { useState } from 'react';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

 const handleSubmit = async () => {
    if (!email || status === 'submitting') return;
    setStatus('submitting');
    try {
      const formData = new FormData();
      formData.append('email_address', email);
      await fetch('https://app.kit.com/forms/9770919/subscriptions', {
        method: 'POST',
        body: formData,
        mode: 'no-cors',
      });
      setEmail('');
      setStatus('success');
      // Revert back to the input + button after 2 seconds
      setTimeout(() => setStatus('idle'), 2000);
    } catch {
      setStatus('error');
    }
  };

  // Clean up the timer if the component unmounts mid-message
  return (
    <section className="w-full px-4 sm:px-6 py-12 sm:py-16">
      <div className="max-w-[700px] mx-auto">
        <div
          className="rounded border border-[#e3e3e3] overflow-hidden relative"
          style={{ backgroundColor: 'rgb(47, 60, 72)' }}
        >
          <div className="p-5 sm:p-10">
            {/* Header */}
            <h2 className="text-white text-center font-bold mb-5" style={{ fontSize: '27px' }}>
              Subscribe to Mobile Workforce
            </h2>
            <p className="text-white text-center mb-6" style={{ fontSize: '18px' }}>
              Get weekly insights on SAP EAM, AI-driven operations, maintenance strategies, and digital transformation delivered to your inbox.
            </p>

            {/* Input row OR success message in the same spot */}
            {status === 'success' ? (
              <div className="bg-[#f9fafb] border border-[#e3e3e3] rounded text-center text-gray-800 py-3 px-4">
               Thanks for signing up! Check your inbox, or spam.
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleSubmit(); }}
                  placeholder="Email Address"
                  aria-label="Email Address"
                  required
                  className="flex-1 bg-white text-black rounded px-3 py-3 border border-[#e3e3e3] focus:outline-none focus:border-[#1677be]"
                  style={{ fontSize: '15px' }}
                />
                <button
                  onClick={handleSubmit}
                  disabled={status === 'submitting'}
                  className="rounded px-6 py-3 text-white font-medium transition-colors disabled:opacity-70"
                  style={{ backgroundColor: 'rgb(248, 43, 101)', fontSize: '15px' }}
                >
                  {status === 'submitting' ? 'Subscribing…' : 'Subscribe'}
                </button>
              </div>
            )}

            {status === 'error' && (
              <p className="text-center text-red-300 text-sm mt-3">
                Something went wrong. Please try again.
              </p>
            )}

            {/* Guarantee */}
            <p className="text-white text-center mt-4" style={{ fontSize: '13px' }}>
              Join 5,000+ operations and technology professionals. No spam, unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
