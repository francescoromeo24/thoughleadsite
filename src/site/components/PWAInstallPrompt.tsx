// @ts-nocheck — ported from the original Vite app; loosely typed legacy UI.
'use client';
import React, { useState, useEffect } from 'react';
import { Download, X } from 'lucide-react';

export function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowPrompt(true);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
      setShowPrompt(false);
    }
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    localStorage.setItem('pwa-install-dismissed', Date.now().toString());
  };

  if (!showPrompt) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-96 z-50 animate-slide-up">
      <div className="bg-gradient-to-br from-[#2F3C48] to-[#1a2128] text-white rounded-xl shadow-2xl p-5 border-2 border-[#F82B65]">
        <button
          onClick={handleDismiss}
          className="absolute top-3 right-3 p-1 hover:bg-white/20 rounded-lg transition-colors"
        >
          <X size={18} />
        </button>
        
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center flex-shrink-0">
            <span className="text-2xl font-bold bg-gradient-to-br from-[#F82B65] to-[#E01E55] bg-clip-text text-transparent">FI</span>
          </div>
          
          <div className="flex-1">
            <h4 className="font-bold text-lg mb-1">Install Mobile Workforce</h4>
            <p className="text-sm text-gray-300 mb-4">
              Get quick access and read offline
            </p>
            
            <div className="flex gap-2">
              <button
                onClick={handleInstall}
                className="flex-1 px-4 py-2 bg-[#F82B65] text-white rounded-lg hover:bg-[#E01E55] transition-colors font-semibold text-sm flex items-center justify-center gap-2"
              >
                <Download size={16} />
                Install App
              </button>
              <button
                onClick={handleDismiss}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-500 transition-colors text-sm font-medium"
              >
                Not Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}