// @ts-nocheck — ported from the original Vite app; loosely typed legacy UI.
'use client';
import React, { useRef, useState } from 'react';
import { renderContent } from '../renderContent';
import { linkProps } from '../links';
import { ArrowLeft, Play, Pause, Volume2, SkipForward, SkipBack } from 'lucide-react';
const alanGulino = '/Alan_Gulino-cropped-1.png';

interface ArticleDetailProps {
  article: any;
  onBack: () => void;
  backHref?: string;
  ImageWithFallback: any;
  onStartListening: () => void;
  isPlaying: boolean;
  onTogglePlayPause: () => void;
  speechRate: number;
  onChangeSpeechRate: () => void;
  audioProgress: number;
  audioDuration: number;
  formatTime: (seconds: number) => string;
  onSkipForward?: () => void;
  onSkipBackward?: () => void;
  onSeek?: (time: number) => void;
  availableVoices?: SpeechSynthesisVoice[];
  selectedVoice?: SpeechSynthesisVoice | null;
  onVoiceChange?: (voice: SpeechSynthesisVoice | null) => void;
  getFriendlyVoiceName?: (voice: SpeechSynthesisVoice) => string;
}

export function ArticleDetail({ 
  article, 
  onBack, 
  backHref = '/',
  ImageWithFallback,
  onStartListening,
  isPlaying,
  onTogglePlayPause,
  speechRate,
  onChangeSpeechRate,
  audioProgress,
  audioDuration,
  formatTime,
  onSkipForward,
  onSkipBackward,
  onSeek,
  availableVoices = [],
  selectedVoice,
  onVoiceChange,
  getFriendlyVoiceName
}: ArticleDetailProps) {
  const isProgressDraggingRef = useRef(false);
  const [dragProgress, setDragProgress] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  // Function to render article content with proper formatting

  return (
    <div className="min-h-screen bg-white">
     {/* Back button + Copy link */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex items-center justify-between">
        <a 
          {...linkProps(backHref, onBack)}
          className="inline-flex items-center space-x-2 text-[#F82B65] hover:text-[#E01E55] transition-colors group font-medium"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span>{backHref === '/' ? 'Back to Home' : 'Back'}</span>
        </a>
        <button
          onClick={() => {
            navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          }}
          className="inline-flex items-center space-x-2 text-gray-600 hover:text-[#F82B65] transition-colors font-medium text-sm"
        >
          <span>{copied ? '✓ Link copied' : 'Copy link'}</span>
        </button>
      </div>

      {/* Article Header */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        {/* Hero Image */}
        <div className="relative w-full h-64 sm:h-96 mb-8 rounded-2xl overflow-hidden">
          <ImageWithFallback
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Article Meta */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600 mb-6">
            <span>{article.date}</span>
            <span>•</span>
            <span>{article.readTime}</span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6 leading-tight">
            {article.title}
          </h1>
          
          {/* Author Info */}
          <div className="flex items-center gap-3 mb-8 flex-wrap">
            <div className="w-12 h-12 rounded-full bg-[#2F3C48] flex-shrink-0 overflow-hidden">
              <ImageWithFallback
                src={alanGulino}
                alt="Alan Gulino"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600 flex-wrap">
              <span className="font-semibold text-gray-900">{article.author}</span>
              <span>·</span>
              <span>{article.date}</span>
              <span>·</span>
              <span>{article.readTime}</span>
            </div>
          </div>
        </div>

        {/* Audio Version Section */}
        <div className="mb-12 bg-gradient-to-br from-[#2F3C48] via-[#1a2329] to-[#0f1419] rounded-2xl p-6 sm:p-8 shadow-xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-full bg-[#F82B65] flex items-center justify-center flex-shrink-0">
              <Volume2 size={24} className="text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2">Listen to this article</h3>
            
            </div>
          </div>

          {/* Audio Player Controls */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3 mb-3">
              <button 
                onClick={onSkipBackward}
                className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center hover:bg-slate-600 transition-colors flex-shrink-0 text-white"
                title="Skip backward 10s"
              >
                <SkipBack size={18} />
              </button>

              <button 
                onClick={onTogglePlayPause}
                className="w-12 h-12 rounded-full bg-white flex items-center justify-center hover:bg-gray-100 transition-colors flex-shrink-0"
              >
                {isPlaying ? (
                  <Pause size={20} className="text-gray-900" fill="currentColor" />
                ) : (
                  <Play size={20} className="text-gray-900 ml-0.5" fill="currentColor" />
                )}
              </button>

              <button 
                onClick={onSkipForward}
                className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center hover:bg-slate-600 transition-colors flex-shrink-0 text-white"
                title="Skip forward 10s"
              >
                <SkipForward size={18} />
              </button>
                
                {/* Waveform visualization */}
                <div className="flex items-center gap-0.5">
                  {[...Array(8)].map((_, i) => (
                    <div 
                      key={i}
                      className="w-1 bg-[#F82B65] rounded-full transition-all"
                      style={{ 
                        height: `${isPlaying ? [16, 28, 20, 32, 24, 36, 20, 28][i] : 16}px`,
                        animation: isPlaying ? `pulse ${1 + i * 0.1}s ease-in-out infinite` : 'none'
                      }}
                    />
                  ))}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">
                    {article.title}
                  </p>
                </div>

                <div className="hidden sm:flex items-center gap-3 text-gray-400 text-sm flex-shrink-0">
                  <span>{formatTime(audioProgress)} / {formatTime(audioDuration)}</span>
                </div>
            </div>
            
            {/* Progress bar - draggable for seeking */}
            {(() => {
              const displayPct = audioDuration > 0
                ? ((dragProgress ?? audioProgress) / audioDuration) * 100
                : 0;
              const getPct = (e: React.PointerEvent<HTMLDivElement>) => {
                const rect = e.currentTarget.getBoundingClientRect();
                return Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
              };
              return (
                <div
                  className="h-1.5 bg-slate-700 rounded-full overflow-hidden cursor-pointer"
                  onPointerDown={(e) => {
                    isProgressDraggingRef.current = true;
                    e.currentTarget.setPointerCapture(e.pointerId);
                    setDragProgress(getPct(e) * audioDuration);
                  }}
                  onPointerMove={(e) => {
                    if (!isProgressDraggingRef.current) return;
                    setDragProgress(getPct(e) * audioDuration);
                  }}
                  onPointerUp={(e) => {
                    if (!isProgressDraggingRef.current) return;
                    isProgressDraggingRef.current = false;
                    const t = getPct(e) * audioDuration;
                    setDragProgress(null);
                    if (onSeek) onSeek(t);
                  }}
                  onPointerCancel={() => {
                    isProgressDraggingRef.current = false;
                    setDragProgress(null);
                  }}
                >
                  <div
                    className="h-full bg-[#F82B65] transition-all"
                    style={{ width: `${displayPct}%` }}
                  ></div>
                </div>
              );
            })()}
          </div>
        </div>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none">
          {renderContent(article.content || article.excerpt)}
        </div>

        {/* Author CTA at bottom */}
        <div className="mt-16 pt-8 border-t border-gray-200">
          <div className="bg-gradient-to-br from-slate-50 to-gray-100 rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-3">Want to discuss this further?</h3>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Schedule a free 10-minute conversation with Alan Gulino to explore how these insights apply to your organization.
            </p>
            <a 
              href="https://calendly.com/agu-2bm/informal-inspirational-call?utm_source=schedule_from_linkedin"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 bg-[#F82B65] text-white rounded-lg hover:bg-[#E01E55] transition-colors font-medium"
            >
              Book a Conversation
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}