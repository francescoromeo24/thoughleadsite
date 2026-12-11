// @ts-nocheck — ported from the original Vite app; loosely typed legacy UI.
'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Mail, Share2, Settings, TrendingUp, Package, Cpu, BarChart3, CheckCircle, Play, Pause, Calendar} from 'lucide-react';
import { ArticlesPage, TopicsPage, AboutPage, ContactPage } from './components/pages';
import { PWAInstallPrompt } from './components/PWAInstallPrompt';
import { Toast } from './components/Toast';
import { ScrollToTop } from './components/ScrollToTop';
import { ArticleDetail } from './components/ArticleDetail';
import { PrivacyPolicyPage, TermsPage, CookiePolicyPage } from './components/LegalPages';
import { CookieNotice } from './components/CookieNotice';
import { NewsletterSection } from './components/NewsletterSection';
import { linkProps } from './links';
import { articlePath, articleNumberFromSlug, pagePath, pageFromPath } from '@/lib/site';

function ImageWithFallback(props) {
  const [didError, setDidError] = useState(false);
  const { src, alt, style, className, ...rest } = props;

  return didError ? (
    <div
      className={`inline-block bg-gray-100 text-center align-middle ${className ?? ''}`}
      style={style}
    >
      <div className="flex items-center justify-center w-full h-full">
        <img 
          src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg==" 
          alt="Error loading image" 
          {...rest} 
          data-original-url={src} 
        />
      </div>
    </div>
  ) : (
    <img 
      src={src} 
      alt={alt} 
      className={className} 
      style={style} 
      {...rest} 
      onError={() => setDidError(true)} 
    />
  );
}

const alanGulino = '/Alan_Gulino-cropped-1.png';

export interface SiteArticle {
  id: number; title: string; excerpt: string; image: string; date: string; isoDate: string; updatedAt: string; readTime: string;
  category: string; author: string; featured: boolean; audioUrl: string | null; audioDuration: string; content: string;
}

export default function SiteApp({
  articles,
  initialPage = 'home',
  initialArticleId = null,
}: {
  articles: SiteArticle[];
  initialPage?: string;
  initialArticleId?: number | null;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const AUTHOR_PHOTO = "data:image/jpeg;base64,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";
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [toast, setToast] = useState<{message: string; type: 'success' | 'error' | 'info'} | null>(null);
  const [selectedArticleId, setSelectedArticleId] = useState<number | null>(initialArticleId);
  const [showAudioBar, setShowAudioBar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
 const [currentArticleAudio, setCurrentArticleAudio] = useState<number | null>(null);
  const [audioProgress, setAudioProgress] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);
  const isProgressDraggingRef = React.useRef(false);
  const [dragProgress, setDragProgress] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setIsSubmitting(true);
      
      try {
        console.log('🔄 Attempting to subscribe:', email);
        
        const response = await fetch('https://app.kit.com/forms/9596054/subscriptions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            api_key: '7S0nw50t1-aMCWEgvqU1AQ',
            email: email,
          }),
        });

        console.log('📡 Response status:', response.status, response.statusText);
        
        const data = await response.json().catch(() => ({}));
        console.log('📦 Response data:', data);

        if (response.ok) {
          console.log('✅ Successfully subscribed to Kit newsletter:', email);
          console.log('📧 Note: Check your spam folder. Kit may send a confirmation email first.');
          setSubscribed(true);
          setEmail('');
        } else {
          console.error('❌ Subscription failed:', data);
          throw new Error(data.message || 'Failed to subscribe');
        }
      } catch (error) {
        console.error('Failed to subscribe:', error);
        setToast({ 
          message: 'Something went wrong. Please try again or contact agulino@2bm.com', 
          type: 'error' 
        });
      } finally {
        setIsSubmitting(false);
      }
    } else {
      setToast({ 
        message: 'Please enter a valid email address', 
        type: 'error' 
      });
    }
  };

  const navigateToPage = (page: string) => {
    setCurrentPage(page);
    setSelectedArticleId(null);
    setMobileMenuOpen(false);
    syncUrl({ page });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle scroll to show/hide audio bar
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Show audio bar if:
      // 1. Audio is playing, OR
      // 2. User is scrolling up, OR
      // 3. User is at the top of the page (within 200px)
      if (isPlaying || currentScrollY < lastScrollY || currentScrollY < 200) {
        setShowAudioBar(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 200) {
        // Hide when scrolling down and past 200px
        setShowAudioBar(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, isPlaying]);



  // Audio playback (MP3 files via HTML audio element)
  const startListening = (articleId: number) => {
    const article = articles.find(a => a.id === articleId);
    if (!article || !article.audioUrl) return;
    const el = audioRef.current;
    if (!el) return;

    if (currentArticleAudio !== articleId) {
      el.src = article.audioUrl as string;
      el.currentTime = 0;
      setCurrentArticleAudio(articleId);
      setAudioProgress(0);
    }
    el.play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  };

  const togglePlayPause = () => {
    const el = audioRef.current;
    if (!el) return;
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
    } else if (currentArticleAudio) {
      el.play().then(() => setIsPlaying(true)).catch(() => {});
    } else if (featuredArticle && featuredArticle.audioUrl) {
      startListening(featuredArticle.id);
    }
  };

  const seekAudio = (timeInSeconds: number) => {
    const el = audioRef.current;
    if (!el) return;
    el.currentTime = Math.max(0, Math.min(timeInSeconds, el.duration || timeInSeconds));
    setAudioProgress(el.currentTime);
  };

  const skipForward = () => seekAudio(audioProgress + 10);
  const skipBackward = () => seekAudio(audioProgress - 10);

  // Format time from seconds to MM:SS
  const formatTime = (seconds: number) => {
    if (!seconds || isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const categories = ['All', 'SAP EAM', 'Maintenance', 'AI', 'Frontline Ops', 'Supply Chain', 'Asset Management'];


  const topics = [
    { icon: Settings, name: "SAP EAM", color: "text-blue-600" },
    { icon: Cpu, name: "AI for Frontline Ops", color: "text-purple-600" },
    { icon: CheckCircle, name: "Maintenance Excellence", color: "text-green-600" },
    { icon: Package, name: "Asset Management", color: "text-orange-600" },
    { icon: TrendingUp, name: "Digital Supply Chain", color: "text-indigo-600" }
  ];


  // Sort articles: featured first, then by date (newest first)
  const sortedArticles = [...articles].sort((a, b) => {
    // Featured articles come first
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    // Then sort by date (newest first)
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    return dateB - dateA;
  });

  const featuredArticle = sortedArticles.find(a => a.featured) || sortedArticles[0];
  const filteredArticles = selectedCategory === 'All'
    ? sortedArticles
    : sortedArticles.filter(a => a.category === selectedCategory);
  const regularArticles = [];
  const selectedArticle = selectedArticleId ? sortedArticles.find(a => a.id === selectedArticleId) : null;

  // ---- URL routing (path based: /articles/12-title, /about, ...) ----
  // Every view has its own server-rendered URL. In the browser we switch views
  // without a reload (so audio keeps playing) and keep the address bar in sync.
  const syncUrl = (params: { article?: number | null; page?: string }) => {
    let path = pagePath(params.page || 'home');
    if (params.article != null) {
      const article = articles.find(a => a.id === params.article);
      if (article) path = articlePath(article);
    }
    if (window.location.pathname !== path) window.history.pushState({}, '', path);
  };

  // Back/forward buttons restore the view for the URL.
  React.useEffect(() => {
    const applyFromUrl = () => {
      const { pathname } = window.location;
      const articleMatch = pathname.match(/^\/articles\/([^/]+)\/?$/);
      if (articleMatch) {
        const id = articleNumberFromSlug(articleMatch[1]);
        if (id != null && articles.some(a => a.id === id)) {
          setSelectedArticleId(id);
          return;
        }
      }
      setSelectedArticleId(null);
      setCurrentPage(pageFromPath(pathname));
    };
    window.addEventListener('popstate', applyFromUrl);
    return () => window.removeEventListener('popstate', applyFromUrl);
  }, []);

  const articleLink = (articleId: number) => {
    const article = articles.find(a => a.id === articleId);
    return linkProps(article ? articlePath(article) : '/articles', () => viewArticle(articleId));
  };
  const pageLink = (page: string) => linkProps(pagePath(page), () => navigateToPage(page));

  // Function to view an article
  const viewArticle = (articleId: number) => {
    setSelectedArticleId(articleId);
    syncUrl({ article: articleId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Function to go back from article view
   const goBackFromArticle = () => {
    setSelectedArticleId(null);
    syncUrl({ page: currentPage });   // return to whatever page you were on
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // If viewing an article, show the article detail view
 const audioElement = (
    <audio
      ref={audioRef}
      onTimeUpdate={(e) => setAudioProgress(e.currentTarget.currentTime)}
      onLoadedMetadata={(e) => setAudioDuration(e.currentTarget.duration)}
      onEnded={() => { setIsPlaying(false); setAudioProgress(0); }}
    />
  );

  const articleView = selectedArticle ? (
    <ArticleDetail 
      article={selectedArticle} 
      onBack={goBackFromArticle}
      backHref={pagePath(currentPage)}
      ImageWithFallback={ImageWithFallback}
      onStartListening={() => startListening(selectedArticle.id)}
      isPlaying={isPlaying && currentArticleAudio === selectedArticle.id}
      onTogglePlayPause={() => {
        if (currentArticleAudio !== selectedArticle.id) startListening(selectedArticle.id);
        else togglePlayPause();
      }}
      audioProgress={audioProgress}
      audioDuration={audioDuration}
      formatTime={formatTime}
      onSkipForward={skipForward}
      onSkipBackward={skipBackward}
      onSeek={seekAudio}
    />
  ) : null;

 

  return (
     <>
   {audioElement}
         {articleView ? articleView : (
   <div className="bg-white scroll-smooth">
      {/* Header */}
      <header className="border-b border-gray-200 sticky top-0 bg-white/95 backdrop-blur-lg z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a {...pageLink('home')} className="flex items-center space-x-3" aria-label="Mobile Workforce by Alan Gulino, home">
              <div>
                {React.createElement(currentPage === 'home' ? 'h1' : 'div', { className: "text-xl sm:text-2xl font-bold tracking-tight text-[#2F3C48] flex items-center" },
                  <>Mobile Workforc<span className="relative">e<span className="absolute top-[0.35em] -right-1.5 w-1.5 h-1.5 bg-[#F82B65] rounded-full"></span></span><span className="sr-only"> – SAP frontline and industrial AI briefings by Alan Gulino</span></>
                )}
                <p className="text-xs text-gray-600 mt-0.5">By Alan Gulino</p>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <a {...pageLink('home')} className={`text-sm transition-colors font-medium ${currentPage === 'home' ? 'text-[#F82B65]' : 'text-gray-700 hover:text-[#F82B65]'}`}>
                Home
              </a>
              <a {...pageLink('articles')} className={`text-sm transition-colors font-medium ${currentPage === 'articles' ? 'text-[#F82B65]' : 'text-gray-700 hover:text-[#F82B65]'}`}>
                All Articles
              </a>
              <a {...pageLink('topics')} className={`text-sm transition-colors font-medium ${currentPage === 'topics' ? 'text-[#F82B65]' : 'text-gray-700 hover:text-[#F82B65]'}`}>
                Topics
              </a>
              <a {...pageLink('about')} className={`text-sm transition-colors font-medium ${currentPage === 'about' ? 'text-[#F82B65]' : 'text-gray-700 hover:text-[#F82B65]'}`}>
                About
              </a>
              <a {...pageLink('contact')} className="px-4 py-2 bg-[#F82B65] text-white rounded-lg hover:bg-[#E01E55] transition-colors text-sm font-medium shadow-lg shadow-[#F82B65]/20">
                Contact
              </a>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden pt-4 pb-2 flex flex-col space-y-3 border-t border-gray-100 mt-4">
              <a {...pageLink('home')} className={`text-sm transition-colors font-medium text-left ${currentPage === 'home' ? 'text-[#F82B65]' : 'text-gray-700 hover:text-[#F82B65]'}`}>
                Home
              </a>
              <a {...pageLink('articles')} className={`text-sm transition-colors font-medium text-left ${currentPage === 'articles' ? 'text-[#F82B65]' : 'text-gray-700 hover:text-[#F82B65]'}`}>
                All Articles
              </a>
              <a {...pageLink('topics')} className={`text-sm transition-colors font-medium text-left ${currentPage === 'topics' ? 'text-[#F82B65]' : 'text-gray-700 hover:text-[#F82B65]'}`}>
                Topics
              </a>
              <a {...pageLink('about')} className={`text-sm transition-colors font-medium text-left ${currentPage === 'about' ? 'text-[#F82B65]' : 'text-gray-700 hover:text-[#F82B65]'}`}>
                About
              </a>
              <a {...pageLink('contact')} className="text-sm text-gray-700 hover:text-[#F82B65] transition-colors font-medium text-left">
                Contact
              </a>
            </nav>
          )}
        </div>
      </header>

      {/* Audio Player Bar */}
      <div className="bg-[#2F3C48] border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center gap-4">
            <button 
              onClick={togglePlayPause}
              className="w-8 h-8 rounded-full bg-white flex items-center justify-center hover:bg-gray-100 transition-colors flex-shrink-0"
            >
              {isPlaying ? (
                <Pause size={14} className="text-[#2F3C48]" fill="currentColor" />
              ) : (
                <Play size={14} className="text-[#2F3C48] ml-0.5" fill="currentColor" />
              )}
            </button>
            
            {/* Waveform visualization */}
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <div 
                  key={i}
                  className="w-0.5 bg-[#F82B65] rounded-full transition-all"
                  style={{ 
                    height: `${isPlaying ? [12, 20, 16, 24, 14][i] : 12}px`,
                    animation: isPlaying ? `pulse ${1 + i * 0.1}s ease-in-out infinite` : 'none'
                  }}
                />
              ))}
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">
               {currentArticleAudio ? articles.find(a => a.id === currentArticleAudio)?.title : featuredArticle?.title || 'Select an article to listen'} {currentArticleAudio ? '— ' + articles.find(a => a.id === currentArticleAudio)?.date : '— ' + featuredArticle?.date}
              </p>
            </div>

            <div className="hidden sm:flex items-center gap-3 text-gray-300 text-sm flex-shrink-0">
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
                className="mt-2 h-1 bg-gray-600 rounded-full overflow-hidden cursor-pointer"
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
                  seekAudio(t);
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


      {/* Page Content - Conditional Rendering */}
      {currentPage === 'home' && (<>
      {/* Hero Section - Today's Morning Briefing */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#2F3C48] via-[#2F3C48] to-[#1a2128] text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40"></div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-14">
          <div>
            {/* Today's Morning Briefing Badge */}
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-[#F82B65]/20 backdrop-blur-sm rounded-full text-sm border border-[#F82B65]/50 mb-6">
              <span className="text-[#F82B65]">Today's Featured Article</span>
              <span className="text-gray-200">·</span>
              <span className="text-gray-200">{featuredArticle.date}</span>
            </div>
            
            {/* H1 */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
              {featuredArticle.title}
            </h2>
            
            {/* Subtitle */}
            <p className="text-xl sm:text-2xl text-gray-100 mb-6 leading-relaxed">
              {featuredArticle.excerpt}
            </p>

            {/* Author Row */}
            <div className="flex items-center gap-3 mb-8 flex-wrap">
              <div className="w-10 h-10 rounded-full bg-[#F82B65] flex items-center justify-center text-white font-semibold overflow-hidden">
                <ImageWithFallback
                 src={AUTHOR_PHOTO}
                  alt="Alan Gulino"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-200 flex-wrap">
                <span className="text-white font-medium">{featuredArticle.author}</span>
                <span>·</span>
                <span>{featuredArticle.date}</span>
                <span>·</span>
                <span>{featuredArticle.readTime}</span>
                {featuredArticle.audioDuration && (
                  <>
                    <span>·</span>
                    <span>🎧 {featuredArticle.audioDuration} listen</span>
                  </>
                )}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                {...articleLink(featuredArticle.id)}
                className="inline-flex items-center justify-center space-x-2 px-6 py-3 bg-[#F82B65] text-white rounded-lg hover:bg-[#E01E55] transition-all hover:shadow-xl hover:shadow-[#F82B65]/30 font-medium"
              >
                <span>Read Article</span>
                <ArrowRight size={18} />
              </a>
              <button 
                onClick={() => {
                  startListening(featuredArticle.id);
                }}
                className="inline-flex items-center justify-center space-x-2 px-6 py-3 bg-transparent text-white rounded-lg border-2 border-[#F82B65] hover:bg-[#F82B65]/20 transition-all font-medium"
              >
                <Play size={18} />
                <span>Listen Now</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Briefings Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="mb-8">
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">Recent Briefings</h3>
          <p className="text-gray-600 text-lg">Stay updated with the latest insights</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sortedArticles.slice(0, 4).map((briefing) => (
            <a 
              key={briefing.id}
              {...articleLink(briefing.id)}
              className="block group cursor-pointer bg-white border border-gray-200 rounded-xl p-6 hover:shadow-xl transition-all hover:border-[#F82B65]"
            >
              <h4 className="text-xl font-bold tracking-tight mb-3 group-hover:text-[#F82B65] transition-colors leading-tight">
                {briefing.title}
              </h4>
              
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                {briefing.excerpt}
              </p>
              
              <div className="flex items-center gap-3 text-sm">
                <div className="w-6 h-6 rounded-full bg-[#F82B65] flex items-center justify-center text-white text-xs font-semibold flex-shrink-0 overflow-hidden">
                  <ImageWithFallback
                   src={AUTHOR_PHOTO}
                    alt="Alan Gulino"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-gray-500">{briefing.date}</span>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            {...pageLink('articles')}
            className="inline-flex items-center space-x-2 px-6 py-3 bg-[#F82B65] text-white rounded-lg hover:bg-[#E01E55] transition-colors font-semibold shadow-lg shadow-[#F82B65]/20"
          >
            <span>View Other Articles</span>
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* Ask Alan CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-gradient-to-br from-[#2F3C48] via-[#2F3C48] to-[#1a2128] rounded-2xl p-8 sm:p-12 lg:p-16 text-center shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-40"></div>
          
          <div className="relative">
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4 text-white">
              Have a question for Alan?
            </h3>
            <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              Schedule a free 10-minute Ask Alan conversation — no pitch, just expert insight.
            </p>
            
            <a 
              href="https://calendly.com/agu-2bm/informal-inspirational-call?utm_source=schedule_from_linkedin"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-[#F82B65] text-white rounded-lg hover:bg-[#E01E55] transition-all hover:shadow-xl hover:shadow-[#F82B65]/30 font-semibold text-lg"
            >
              <Calendar size={20} />
              <span>Book Your 10 Minutes</span>
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* Topics Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16" id="topics">
        <div className="text-center mb-10">
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">Coverage Areas</h3>
          <p className="text-gray-600 text-lg">Deep expertise across enterprise operations and technology</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {topics.map((topic, index) => {
            const Icon = topic.icon;
            return (
              <a
                key={index}
                {...pageLink('topics')}
                className="block bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all hover:border-[#F82B65] cursor-pointer group"
              >
                <Icon size={32} className={`${topic.color} mb-3 group-hover:scale-110 transition-transform`} />
                <h4 className="text-sm font-semibold text-gray-900 leading-tight">{topic.name}</h4>
              </a>
            );
          })}
        </div>
      </section>

      {/* Featured Article */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12" id="articles">
        <div className="mb-6">
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">Featured Article</h3>
        </div>

        <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl overflow-hidden border border-gray-200 hover:shadow-2xl transition-all duration-300">
          <div className="grid lg:grid-cols-2 gap-0">
            <div className="relative h-64 sm:h-80 lg:h-auto min-h-[400px]">
              <ImageWithFallback
                src={featuredArticle.image}
                alt={featuredArticle.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 px-3 py-1 bg-[#F82B65] text-white text-xs font-semibold rounded-full">
                FEATURED
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent lg:hidden"></div>
            </div>
            
            <div className="p-6 sm:p-8 lg:p-12 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600 mb-4">
                <span className="text-xs sm:text-sm">{featuredArticle.date}</span>
                <span>•</span>
                <span className="text-xs sm:text-sm">{featuredArticle.readTime}</span>
              </div>
              
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-4 leading-tight">
                {featuredArticle.title}
              </h3>
              
              <p className="text-base sm:text-lg text-gray-600 mb-6 leading-relaxed">
                {featuredArticle.excerpt}
              </p>
              
              <a
                {...articleLink(featuredArticle.id)}
                className="inline-flex items-center space-x-2 text-[#F82B65] hover:text-[#E01E55] transition-colors group font-medium cursor-pointer"
              >
                <span>Read full article</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Author bridge */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12 text-center">
        <p className="text-sm font-semibold tracking-widest uppercase text-[#F82B65] mb-3">The Voice Behind Mobile Workforce</p>
        <h3 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Meet Alan Gulino</h3>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
          Director of Business Development at 2BM Software, with over 15 years helping industrial enterprises transform their operations through SAP EAM and AI-driven strategies.
        </p>
        <a
          {...pageLink('about')}
          className="inline-flex items-center space-x-2 px-6 py-3 bg-[#F82B65] text-white rounded-lg hover:bg-[#E01E55] transition-colors font-medium shadow-lg shadow-[#F82B65]/20"
        >
          <span>About Alan</span>
          <ArrowRight size={18} />
        </a>
      </section>

      {/* Kit Newsletter Section */}
      <NewsletterSection />

      {/* About Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-20" id="about">
        <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 sm:p-10 lg:p-12 border border-gray-200 shadow-lg">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div className="md:col-span-1 flex items-start justify-center">
              <img
                src={alanGulino}
                alt="Alan Gulino"
                className="w-full max-w-xs rounded-2xl object-cover shadow-xl"
                style={{ aspectRatio: '1 / 1' }}
                onError={(e) => { (e.target as HTMLImageElement).src = AUTHOR_PHOTO; }}
              />
            </div>
            
            <div className="md:col-span-2 space-y-5">
              <div>
                <h3 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">Alan Gulino</h3>
                <p className="text-lg font-semibold text-gray-700">
                  Director of Business Development & Chief Sales Officer
                </p>
                <p className="text-[#F82B65] font-semibold text-lg">2BM Software</p>
              </div>
              
              <p className="text-gray-700 leading-relaxed text-base">
                With extensive experience in enterprise software and industrial operations, Alan Gulino 
                specializes in SAP EAM implementations, AI-driven frontline operations, and digital transformation 
                strategies for manufacturing and asset-intensive industries. Through Mobile Workforce, 
                he shares practical insights on maintenance excellence, asset performance management, and 
                supply chain digitization.
              </p>

              <div className="pt-2">
                <p className="text-sm font-semibold text-gray-700 mb-3">Areas of Expertise:</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-[#2F3C48] text-white rounded-full text-xs font-medium">SAP EAM</span>
                  <span className="px-3 py-1 bg-[#2F3C48] text-white rounded-full text-xs font-medium">AI Operations</span>
                  <span className="px-3 py-1 bg-[#2F3C48] text-white rounded-full text-xs font-medium">Maintenance</span>
                  <span className="px-3 py-1 bg-[#2F3C48] text-white rounded-full text-xs font-medium">Asset Management</span>
                  <span className="px-3 py-1 bg-[#2F3C48] text-white rounded-full text-xs font-medium">Supply Chain</span>
                </div>
              </div>
              
              <div className="flex items-center gap-3 pt-4">
                <a 
                  href="https://www.linkedin.com/in/alangulino/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2.5 bg-white rounded-lg hover:bg-gray-50 transition-colors border border-gray-300 shadow-sm"
                  title="LinkedIn"
                >
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-[#F82B65]" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/></svg>
                </a>
                <a 
                  href="mailto:alan.gulino@2bmsoftware.com"
                  className="p-2.5 bg-white rounded-lg hover:bg-gray-50 transition-colors border border-gray-300 shadow-sm"
                  title="Email"
                >
                  <Mail size={20} className="text-[#F82B65]" />
                </a>
                <a 
                  href="https://2bmsoftware.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="ml-2 px-4 py-2.5 bg-[#F82B65] text-white rounded-lg hover:bg-[#E01E55] transition-colors text-sm font-medium shadow-sm"
                >
                  Visit 2BM Software
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>



      
      </>)}
      {currentPage === 'articles' && <ArticlesPage articles={sortedArticles} ImageWithFallback={ImageWithFallback} viewArticle={viewArticle} articleLink={articleLink} />}
      {currentPage === 'topics' && <TopicsPage topics={topics} articles={sortedArticles} ImageWithFallback={ImageWithFallback} navigateToPage={navigateToPage} pageLink={pageLink} onCategorySelect={(cat) => setSelectedCategory(cat)} />}
      {currentPage === 'about' && <AboutPage ImageWithFallback={ImageWithFallback} />}
  {currentPage === 'contact' && <ContactPage />}
  {currentPage === 'privacy' && <PrivacyPolicyPage navigateToPage={navigateToPage} pageLink={pageLink} />}
  {currentPage === 'terms' && <TermsPage navigateToPage={navigateToPage} pageLink={pageLink} />}
  {currentPage === 'cookies' && <CookiePolicyPage navigateToPage={navigateToPage} pageLink={pageLink} />}

   <footer className="border-t border-gray-200 bg-gray-50 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="text-xl font-bold tracking-tight text-[#2F3C48] flex items-center">
                  Mobile Workforc<span className="relative">e<span className="absolute top-0 -right-1.5 w-1.5 h-1.5 bg-[#F82B65] rounded-full"></span></span>
                </div>
              </div>
              <p className="text-gray-600 text-sm max-w-sm leading-relaxed">
                Strategic insights on SAP EAM, AI-driven frontline operations, maintenance excellence, 
                asset management, and digital supply chain transformation.
              </p>
              <p className="text-sm text-gray-500 mt-3">
                By Alan Gulino
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-gray-900">Topics</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a {...pageLink('topics')} className="hover:text-[#F82B65] transition-colors">SAP EAM</a></li>
                <li><a {...pageLink('topics')} className="hover:text-[#F82B65] transition-colors">AI for Frontline Ops</a></li>
                <li><a {...pageLink('topics')} className="hover:text-[#F82B65] transition-colors">Maintenance Excellence</a></li>
                <li><a {...pageLink('topics')} className="hover:text-[#F82B65] transition-colors">Asset Management</a></li>
                <li><a {...pageLink('topics')} className="hover:text-[#F82B65] transition-colors">Digital Supply Chain</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-gray-900">Connect</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a {...pageLink('about')} className="hover:text-[#F82B65] transition-colors">About</a></li>
                <li><a {...pageLink('contact')} className="hover:text-[#F82B65] transition-colors">Contact</a></li>

              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-300 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-600">
            <p>© 2026 Mobile Workforce. All rights reserved.</p>
            <div className="flex items-center space-x-6 mt-4 sm:mt-0">
              <a {...pageLink('privacy')} className="hover:text-[#F82B65] transition-colors">Privacy Policy</a>
              <a {...pageLink('terms')} className="hover:text-[#F82B65] transition-colors">Terms</a>
              <a {...pageLink('cookies')} className="hover:text-[#F82B65] transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
      
      {/* PWA Components */}
      <PWAInstallPrompt />
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <ScrollToTop />
      <CookieNotice onNavigateToCookies={() => navigateToPage('cookies')} />


      {/* Global CSS for animations */}
      <style>{`
        @keyframes slide-up {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        
        @keyframes slide-left {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
        
        .animate-slide-left {
          animation: slide-left 0.3s ease-out;
        }
        
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
        )}
  </>
  );
}
