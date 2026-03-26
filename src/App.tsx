/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Music, 
  MapPin, 
  Quote as QuoteIcon, 
  ChevronRight, 
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  Play, 
  Pause, 
  SkipForward, 
  SkipBack,
  BookOpen,
  Compass,
  Menu,
  X,
  Share,
  Check,
  Volume2,
  VolumeX,
  Shuffle,
  Search,
  Fingerprint,
  RotateCcw,
  Heart,
  HeartOff,
  MessageCircle,
  Newspaper,
  Radio,
  ExternalLink,
  Map as MapIcon
} from 'lucide-react';
import ReactPlayer from 'react-player';
import { IMAMS, INITIAL_QUOTES, PLAYLISTS, PRAYERS, HADITHS, UI_TRANSLATIONS, BACKGROUND_IMAGES, LIVE_STREAMS } from './constants';
import { Imam, Quote, CulturalPlace, Prayer, Hadith, NewsItem } from './types';
import { getQuotes, getNearbyCulturalPlaces, getAlevismNews } from './services/gemini';
import { getWikipediaSummary, WikipediaData } from './services/wikipedia';
import { cn } from './lib/utils';

const Player = ReactPlayer as any;

function PrayerItem({ prayer, lang }: { prayer: Prayer, lang: 'en' | 'tr' }) {
  const [showTranslation, setShowTranslation] = useState(false);
  const t = UI_TRANSLATIONS[lang];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="card p-8 md:p-12 relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-1 h-full bg-olive/20" />
      <div className="flex items-center justify-between mb-6">
        <h3 className="serif text-2xl font-bold text-olive">{prayer.title}</h3>
        {prayer.translation && (
          <button
            onClick={() => setShowTranslation(!showTranslation)}
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-olive/60 hover:text-olive transition-colors"
          >
            {showTranslation ? t.hideMeaning : t.showMeaning}
            {showTranslation ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        )}
      </div>
      
      <div className="space-y-8">
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-olive/40 mb-3">{t.originalText}</h4>
          <p className="serif text-xl leading-relaxed italic text-ink/90">
            {prayer.content}
          </p>
        </div>

        {prayer.transliteration && (
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-olive/40 mb-3">{t.transliteration}</h4>
            <p className="text-lg leading-relaxed text-ink/80 italic">
              {prayer.transliteration}
            </p>
          </div>
        )}

        <AnimatePresence>
          {showTranslation && prayer.translation && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="pt-8 border-t border-olive/10">
                <h4 className="text-xs font-bold uppercase tracking-widest text-olive/40 mb-3">{t.meaning}</h4>
                <p className="text-ink/70 leading-relaxed">
                  {prayer.translation}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function HadithItem({ hadith, lang }: { hadith: Hadith, lang: 'en' | 'tr' }) {
  const t = UI_TRANSLATIONS[lang];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="card p-8 md:p-12 relative overflow-hidden group"
    >
      <div className="absolute top-0 left-0 w-1 h-full bg-olive/20 group-hover:bg-olive transition-colors" />
      <div className="space-y-6">
        <div className="relative">
          <QuoteIcon className="absolute -top-4 -left-4 w-12 h-12 text-olive/5 -z-10" />
          <p className="serif text-2xl leading-relaxed italic text-ink/90">
            "{lang === 'tr' ? (hadith.textTr || hadith.text) : hadith.text}"
          </p>
        </div>
        
        <div className="flex items-center gap-4 pt-6 border-t border-olive/10">
          <div className="h-px w-8 bg-olive/20" />
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-olive/40 mb-1">
              {t.hadithSource}
            </span>
            <p className="text-xs font-bold text-olive uppercase tracking-widest">
              {lang === 'tr' ? (hadith.sourceTr || hadith.source) : hadith.source}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function NewsItemCard({ item, lang }: { item: NewsItem, lang: 'en' | 'tr' }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="card p-6 flex flex-col gap-4 group cursor-pointer"
      onClick={() => window.open(item.url, '_blank')}
    >
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold uppercase tracking-widest text-olive/40 bg-olive/5 px-2 py-1 rounded">
          {item.source}
        </span>
        <span className="text-[10px] text-ink/40">{item.date}</span>
      </div>
      <h3 className="serif text-xl font-bold group-hover:text-olive transition-colors leading-tight">
        {item.title}
      </h3>
      {item.snippet && (
        <p className="text-sm text-ink/60 line-clamp-2 leading-relaxed">
          {item.snippet}
        </p>
      )}
      <div className="flex items-center gap-2 text-xs font-bold text-olive uppercase tracking-widest pt-2 border-t border-olive/5">
        Read More <ExternalLink size={14} />
      </div>
    </motion.div>
  );
}

function LiveStreamCard({ stream, lang }: { stream: any, lang: 'en' | 'tr' }) {
  return (
    <div className="card p-0 overflow-hidden group">
      <div className="aspect-video bg-ink/10 relative">
        <iframe
          src={stream.url}
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
          <span className="text-[10px] font-bold text-white uppercase tracking-widest bg-red-600/80 px-2 py-1 rounded backdrop-blur-sm">
            LIVE
          </span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="serif text-xl font-bold mb-2">{stream.name}</h3>
        <p className="text-sm text-ink/60">Canlı yayın akışı devam ediyor...</p>
      </div>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState<'en' | 'tr'>('tr');
  const t = UI_TRANSLATIONS[lang];
  const [activeTab, setActiveTab] = useState<'home' | 'imams' | 'music' | 'places' | 'prayers' | 'zikir' | 'hadiths' | 'news' | 'live'>('home');
  const [quotes, setQuotes] = useState<Quote[]>(INITIAL_QUOTES);
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const [selectedImam, setSelectedImam] = useState<Imam | null>(null);
  const [selectedImamWiki, setSelectedImamWiki] = useState<WikipediaData | null>(null);
  const [isLoadingWiki, setIsLoadingWiki] = useState(false);
  const [places, setPlaces] = useState<CulturalPlace[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [isLoadingNews, setIsLoadingNews] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [isImamCopied, setIsImamCopied] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [imamViewMode, setImamViewMode] = useState<'plate' | 'grid'>('plate');
  const [isReady, setIsReady] = useState(false);
  const [zikirCount, setZikirCount] = useState(0);
  const [zikirTarget, setZikirTarget] = useState(33);
  const [volume, setVolume] = useState(0.8);
  const [played, setPlayed] = useState(0);
  const [seeking, setSeeking] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('music_favorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);
  const playerRef = useRef<any>(null);

  const getTimeOfDay = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return 'morning';
    if (hour >= 12 && hour < 17) return 'day';
    if (hour >= 17 && hour < 21) return 'evening';
    return 'night';
  };

  const getBackgroundImage = () => {
    if (activeTab === 'home') {
      return BACKGROUND_IMAGES.times[getTimeOfDay()];
    }
    return BACKGROUND_IMAGES.sections[activeTab];
  };

  useEffect(() => {
    localStorage.setItem('music_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  useEffect(() => {
    const fetchInitialData = async () => {
      const q = await getQuotes(3);
      if (q && q.length > 0) setQuotes(prev => [...q, ...prev]);

      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(async (position) => {
          const p = await getNearbyCulturalPlaces(position.coords.latitude, position.coords.longitude);
          if (p.length > 0) setPlaces(p);
        });
      }

      setIsLoadingNews(true);
      const n = await getAlevismNews();
      setNews(n);
      setIsLoadingNews(false);
    };
    fetchInitialData();
  }, []);

  useEffect(() => {
    const fetchWiki = async () => {
      if (selectedImam?.wikipediaTitle) {
        setIsLoadingWiki(true);
        const data = await getWikipediaSummary(selectedImam.wikipediaTitle, lang);
        setSelectedImamWiki(data);
        setIsLoadingWiki(false);
      } else {
        setSelectedImamWiki(null);
      }
    };
    fetchWiki();
  }, [selectedImam, lang]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuoteIndex(prev => (prev + 1) % quotes.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [quotes.length]);

  const handleTrackChange = (direction: 'next' | 'prev') => {
    if (isShuffle && direction === 'next') {
      let nextIndex;
      do {
        nextIndex = Math.floor(Math.random() * PLAYLISTS.length);
      } while (nextIndex === currentTrackIndex && PLAYLISTS.length > 1);
      setCurrentTrackIndex(nextIndex);
      return;
    }

    if (direction === 'next') {
      setCurrentTrackIndex((prev) => (prev + 1) % PLAYLISTS.length);
    } else {
      setCurrentTrackIndex((prev) => (prev - 1 + PLAYLISTS.length) % PLAYLISTS.length);
    }
    setIsReady(false);
  };

  const formatTime = (seconds: number) => {
    const date = new Date(seconds * 1000);
    const hh = date.getUTCHours();
    const mm = date.getUTCMinutes();
    const ss = date.getUTCSeconds().toString().padStart(2, '0');
    if (hh) {
      return `${hh}:${mm.toString().padStart(2, '0')}:${ss}`;
    }
    return `${mm}:${ss}`;
  };

  const handleImamShare = async (imam: Imam) => {
    const shareData = {
      title: '12 - On İki İmam',
      text: `${imam.name} - ${imam.title}`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      try {
        await navigator.clipboard.writeText(`${imam.name} - ${imam.title}`);
        setIsImamCopied(true);
        setTimeout(() => setIsImamCopied(false), 2000);
      } catch (err) {
        console.error('Error copying to clipboard:', err);
      }
    }
  };

  const handleShare = async () => {
    const track = PLAYLISTS[currentTrackIndex];
    const shareData = {
      title: '12 - On İki İmam',
      text: `Şu an dinliyorum: ${track.name}`,
      url: track.url,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      try {
        await navigator.clipboard.writeText(track.url);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
      } catch (err) {
        console.error('Error copying to clipboard:', err);
      }
    }
  };

  return (
    <div className="min-h-screen relative bg-warm-bg text-ink selection:bg-olive/20 pb-24 md:pb-0 overflow-x-hidden">
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={getBackgroundImage()}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.15, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${getBackgroundImage()})` }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-warm-bg/40 via-transparent to-warm-bg/40" />
      </div>

      <div className="relative z-10">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-warm-bg/80 backdrop-blur-md border-b border-olive/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => setActiveTab('home')}
          >
            <div className="w-10 h-10 bg-olive rounded-full flex items-center justify-center text-white font-serif text-2xl shadow-lg shadow-olive/20 group-hover:scale-110 transition-transform">
              12
            </div>
            <h1 className="serif text-2xl font-semibold tracking-wide">On İki İmam</h1>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {['home', 'imams', 'music', 'hadiths', 'news', 'live', 'places', 'prayers', 'zikir'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={cn(
                  "serif text-lg transition-all relative py-1",
                  activeTab === tab ? "text-olive font-medium" : "text-ink/60 hover:text-ink"
                )}
              >
                {t[tab as keyof typeof t] || tab.charAt(0).toUpperCase() + tab.slice(1)}
                {activeTab === tab && (
                  <motion.div
                    layoutId="underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-olive"
                  />
                )}
              </button>
            ))}
            
            {/* Language Toggle */}
            <div className="flex items-center gap-2 border-l border-olive/10 pl-8">
              <button 
                onClick={() => setLang('tr')}
                className={cn(
                  "text-xs font-bold px-2 py-1 rounded transition-colors",
                  lang === 'tr' ? "bg-olive text-white" : "text-olive/40 hover:bg-olive/5"
                )}
              >
                TR
              </button>
              <button 
                onClick={() => setLang('en')}
                className={cn(
                  "text-xs font-bold px-2 py-1 rounded transition-colors",
                  lang === 'en' ? "bg-olive text-white" : "text-olive/40 hover:bg-olive/5"
                )}
              >
                EN
              </button>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-t border-olive/5 md:hidden">
        <div className="flex items-center justify-around h-20 px-4">
          {[
            { id: 'home', icon: Play },
            { id: 'imams', icon: BookOpen },
            { id: 'music', icon: Music },
            { id: 'news', icon: Newspaper },
            { id: 'live', icon: Radio },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={cn(
                "flex flex-col items-center gap-1 transition-all",
                activeTab === item.id ? "text-olive scale-110" : "text-ink/30"
              )}
            >
              <item.icon size={24} />
              <span className="text-[10px] font-bold uppercase tracking-widest">
                {t[item.id as keyof typeof t]?.slice(0, 5)}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-warm-bg pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4 mb-4 border-b border-olive/10 pb-4">
                <button 
                  onClick={() => setLang('tr')}
                  className={cn(
                    "text-sm font-bold px-4 py-2 rounded transition-colors",
                    lang === 'tr' ? "bg-olive text-white" : "text-olive/40 border border-olive/10"
                  )}
                >
                  Türkçe
                </button>
                <button 
                  onClick={() => setLang('en')}
                  className={cn(
                    "text-sm font-bold px-4 py-2 rounded transition-colors",
                    lang === 'en' ? "bg-olive text-white" : "text-olive/40 border border-olive/10"
                  )}
                >
                  English
                </button>
              </div>
              {['home', 'imams', 'music', 'hadiths', 'news', 'live', 'places', 'prayers', 'zikir'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab as any);
                    setIsMenuOpen(false);
                  }}
                  className="serif text-3xl text-left py-4 border-b border-olive/10"
                >
                  {t[tab as keyof typeof t] || tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="max-w-7xl mx-auto px-6 pt-32 pb-32">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              {/* Hero Quote Carousel */}
              <div className="card p-12 md:p-20 text-center relative overflow-hidden bg-gradient-to-br from-white to-olive/5 border-none shadow-2xl shadow-olive/5 min-h-[400px] flex flex-col justify-center">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-olive to-transparent opacity-30" />
                <QuoteIcon className="w-16 h-16 text-olive/10 mx-auto mb-10" />
                <span className="text-olive/60 uppercase tracking-[0.3em] text-[10px] font-bold mb-6 block">
                  {t.dailyWisdom}
                </span>
                
                <div className="relative h-full">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentQuoteIndex}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      transition={{ duration: 0.5 }}
                      className="space-y-10"
                    >
                      <h2 className="serif text-3xl md:text-5xl italic leading-tight max-w-4xl mx-auto">
                        "{lang === 'tr' ? (quotes[currentQuoteIndex].textTr || quotes[currentQuoteIndex].text) : quotes[currentQuoteIndex].text}"
                      </h2>
                      <div className="flex items-center justify-center gap-4">
                        <div className="h-px w-12 bg-olive/20" />
                        <p className="text-olive font-bold tracking-widest uppercase text-xs">
                          {quotes[currentQuoteIndex].author}
                        </p>
                        <div className="h-px w-12 bg-olive/20" />
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Carousel Indicators */}
                <div className="flex justify-center gap-2 mt-12">
                  {quotes.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentQuoteIndex(idx)}
                      className={cn(
                        "w-2 h-2 rounded-full transition-all",
                        idx === currentQuoteIndex ? "bg-olive w-6" : "bg-olive/20"
                      )}
                    />
                  ))}
                </div>
              </div>

              {/* Now Playing Card (Bible App Style) */}
              <div 
                className="card p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 cursor-pointer hover:bg-olive/5 transition-colors border-none shadow-xl shadow-ink/5"
                onClick={() => setActiveTab('music')}
              >
                <div className="w-24 h-24 md:w-32 md:h-32 bg-olive/10 rounded-3xl flex items-center justify-center text-olive shrink-0 overflow-hidden relative group">
                  <img 
                    src={`https://picsum.photos/seed/${PLAYLISTS[currentTrackIndex].id}/200/200`} 
                    alt="Cover"
                    className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                  <div className="relative z-10">
                    {isPlaying ? <Pause size={40} /> : <Play size={40} className="ml-1" />}
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <span className="text-olive/60 uppercase tracking-widest text-[10px] font-bold mb-2 block">
                    {t.nowPlaying}
                  </span>
                  <h3 className="serif text-2xl md:text-3xl font-bold mb-4">
                    {PLAYLISTS[currentTrackIndex].name}
                  </h3>
                  <div className="flex items-center justify-center md:justify-start gap-4">
                    <div className="flex items-center gap-2 text-xs text-ink/40 font-bold uppercase tracking-widest">
                      <Music size={14} />
                      {t.music}
                    </div>
                    <div className="h-4 w-px bg-olive/10" />
                    <div className="text-xs text-olive font-bold uppercase tracking-widest">
                      {t.playing}
                    </div>
                  </div>
                </div>
                <ChevronRight className="hidden md:block text-olive/20" size={32} />
              </div>

                  {/* Quick Actions */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { id: 'imams', icon: BookOpen, color: 'bg-blue-50 text-blue-600' },
                  { id: 'music', icon: Music, color: 'bg-purple-50 text-purple-600' },
                  { id: 'hadiths', icon: QuoteIcon, color: 'bg-rose-50 text-rose-600' },
                  { id: 'zikir', icon: Fingerprint, color: 'bg-amber-50 text-amber-600' }
                ].map((action) => (
                  <button
                    key={action.id}
                    onClick={() => setActiveTab(action.id as any)}
                    className="card p-8 flex flex-col items-center gap-4 hover:scale-105 transition-transform border-none shadow-xl shadow-ink/5"
                  >
                    <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center", action.color)}>
                      <action.icon size={28} />
                    </div>
                    <span className="serif text-lg font-bold">{t[action.id as keyof typeof t]}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'imams' && (
            <motion.div
              key="imams"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              {/* Search and View Toggle */}
              <div className="flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl mx-auto mb-12">
                <div className="relative group w-full max-w-md">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-olive/40 group-focus-within:text-olive transition-colors w-5 h-5" />
                  <input
                    type="text"
                    placeholder={t.searchPlaceholder}
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      if (e.target.value) setImamViewMode('grid');
                    }}
                    className="w-full bg-white border border-olive/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-olive/20 focus:border-olive/30 transition-all serif text-lg"
                  />
                </div>
                
                <div className="flex bg-olive/5 p-1 rounded-xl border border-olive/10">
                  <button
                    onClick={() => setImamViewMode('plate')}
                    className={cn(
                      "px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all",
                      imamViewMode === 'plate' ? "bg-white text-olive shadow-sm" : "text-olive/40 hover:text-olive/60"
                    )}
                  >
                    Plate
                  </button>
                  <button
                    onClick={() => setImamViewMode('grid')}
                    className={cn(
                      "px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all",
                      imamViewMode === 'grid' ? "bg-white text-olive shadow-sm" : "text-olive/40 hover:text-olive/60"
                    )}
                  >
                    Grid
                  </button>
                </div>
              </div>

              {imamViewMode === 'plate' && !searchTerm ? (
                <div className="relative w-full max-w-3xl mx-auto aspect-square flex items-center justify-center p-4 md:p-12">
                  {/* Decorative Plate Background */}
                  <div className="absolute inset-0 rounded-full border-[12px] border-olive/10 bg-white/30 backdrop-blur-sm shadow-[0_0_100px_rgba(128,128,0,0.1)] flex items-center justify-center">
                    <div className="w-[95%] h-[95%] rounded-full border-2 border-dashed border-olive/20 animate-[spin_60s_linear_infinite]" />
                  </div>
                  
                  {/* Center Imam (Imam Ali) */}
                  {IMAMS.find(i => i.id === 1) && (
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      onClick={() => {
                        setSelectedImam(IMAMS.find(i => i.id === 1)!);
                        setCurrentImageIndex(0);
                      }}
                      className="relative z-20 w-1/3 aspect-square rounded-full overflow-hidden border-4 border-olive shadow-2xl cursor-pointer group"
                    >
                      <img 
                        src={IMAMS.find(i => i.id === 1)!.image} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col items-center justify-end pb-6 px-4 text-center">
                        <span className="text-white font-serif text-lg md:text-2xl font-bold leading-tight drop-shadow-lg">
                          {IMAMS.find(i => i.id === 1)!.name}
                        </span>
                        <span className="text-white/60 text-[10px] uppercase tracking-[0.2em] font-bold mt-1">
                          {IMAMS.find(i => i.id === 1)!.title}
                        </span>
                      </div>
                    </motion.div>
                  )}

                  {/* Orbiting Imams */}
                  {IMAMS.filter(i => i.id !== 1).map((imam, idx, arr) => {
                    const angle = (idx * (360 / arr.length)) - 90;
                    const radius = 38; // percentage
                    const x = 50 + radius * Math.cos(angle * Math.PI / 180);
                    const y = 50 + radius * Math.sin(angle * Math.PI / 180);

                    return (
                      <motion.div
                        key={imam.id}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.05, type: 'spring' }}
                        whileHover={{ scale: 1.15, zIndex: 30 }}
                        onClick={() => {
                          setSelectedImam(imam);
                          setCurrentImageIndex(0);
                        }}
                        className="absolute w-[15%] aspect-square rounded-full overflow-hidden border-2 border-olive/40 shadow-xl cursor-pointer group bg-white"
                        style={{ 
                          left: `${x}%`, 
                          top: `${y}%`, 
                          transform: 'translate(-50%, -50%)' 
                        }}
                      >
                        <img 
                          src={imam.image} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-2 text-center">
                          <span className="text-white text-[8px] md:text-[10px] font-bold leading-tight">
                            {imam.name.split(' ').slice(0, 2).join(' ')}
                          </span>
                        </div>
                        {/* Connector Line */}
                        <div 
                          className="absolute top-1/2 left-1/2 w-20 h-px bg-olive/10 -z-10 origin-left"
                          style={{ 
                            transform: `rotate(${angle + 180}deg)`,
                            width: '100px'
                          }}
                        />
                      </motion.div>
                    );
                  })}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {IMAMS.filter(imam => 
                    imam.name.toLowerCase().includes(searchTerm.toLowerCase())
                  ).map((imam) => (
                    <motion.div
                      key={imam.id}
                      whileHover={{ scale: 1.02 }}
                      className="card p-8 cursor-pointer group"
                      onClick={() => {
                        setSelectedImam(imam);
                        setCurrentImageIndex(0);
                      }}
                    >
                      <div className="flex items-start justify-between mb-6">
                        <span className="serif text-5xl text-olive/10 font-bold leading-none">
                          {imam.id.toString().padStart(2, '0')}
                        </span>
                        <div className="w-12 h-12 rounded-full border border-olive/20 flex items-center justify-center group-hover:bg-olive group-hover:text-white transition-colors">
                          <BookOpen size={20} />
                        </div>
                      </div>
                      {imam.image && (
                        <div className="w-full aspect-video rounded-xl overflow-hidden mb-6">
                          <img 
                            src={imam.image} 
                            alt={imam.name} 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      )}
                      <h3 className="serif text-2xl font-semibold mb-2">{imam.name}</h3>
                      <p className="text-olive/60 italic text-sm mb-4">{imam.title}</p>
                      <p className="text-ink/70 line-clamp-3">
                        {lang === 'tr' ? (imam.descriptionTr || imam.description) : imam.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              )}

              {IMAMS.filter(imam => 
                imam.name.toLowerCase().includes(searchTerm.toLowerCase())
              ).length === 0 && (
                <div className="text-center py-20">
                  <p className="serif text-2xl text-ink/40 italic">{t.noImamFound}</p>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'music' && (
            <motion.div
              key="music"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-4xl mx-auto"
            >
              <div className="card p-8 md:p-12">
                <div className="flex flex-col md:flex-row gap-12 items-center">
                  {/* Player Visualizer/Art */}
                  <div className="w-64 h-64 bg-olive/5 rounded-full flex items-center justify-center relative">
                    <motion.div 
                      animate={{ rotate: isPlaying ? 360 : 0 }}
                      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                      className="w-48 h-48 border-2 border-dashed border-olive/20 rounded-full flex items-center justify-center"
                    >
                      <Music className="w-16 h-16 text-olive/40" />
                    </motion.div>
                    {isPlaying && (
                      <motion.div 
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute inset-0 border-2 border-olive/10 rounded-full"
                      />
                    )}
                  </div>

                  {/* Player Controls */}
                  <div className="flex-1 text-center md:text-left">
                    <span className="text-olive/60 uppercase tracking-widest text-xs font-bold mb-2 block">
                      {t.nowPlaying}
                    </span>
                    <h3 className="serif text-4xl font-semibold mb-8">
                      {PLAYLISTS[currentTrackIndex].name}
                    </h3>

                    {/* Seek Bar */}
                    <div className="mt-8 mb-6 group/seek">
                      <div className="relative w-full h-1.5 bg-olive/10 rounded-lg overflow-hidden">
                        <motion.div 
                          className="absolute top-0 left-0 h-full bg-olive"
                          style={{ width: `${played * 100}%` }}
                        />
                        <input
                          type="range"
                          min={0}
                          max={0.999999}
                          step="any"
                          value={played}
                          onMouseDown={() => setSeeking(true)}
                          onChange={(e) => setPlayed(parseFloat(e.target.value))}
                          onMouseUp={(e) => {
                            setSeeking(false);
                            playerRef.current?.seekTo(parseFloat((e.target as HTMLInputElement).value));
                          }}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        />
                      </div>
                      <div className="flex justify-between text-[10px] font-bold text-olive/40 uppercase tracking-widest mt-2">
                        <span>{formatTime(played * duration)}</span>
                        <span>{formatTime(duration)}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-center md:justify-start gap-4 md:gap-6">
                      <button 
                        onClick={() => setIsShuffle(!isShuffle)}
                        className={cn(
                          "p-2 rounded-full transition-colors",
                          isShuffle ? "text-olive bg-olive/10" : "text-olive/40 hover:bg-olive/5"
                        )}
                        title={t.shuffle}
                      >
                        <Shuffle className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={() => handleTrackChange('prev')}
                        className="p-3 rounded-full hover:bg-olive/5 transition-colors"
                      >
                        <SkipBack className="w-6 h-6" />
                      </button>
                      <button 
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="w-16 h-16 bg-olive text-white rounded-full flex items-center justify-center shadow-lg shadow-olive/20 hover:scale-105 transition-transform"
                      >
                        {isPlaying ? <Pause size={28} /> : <Play size={28} className="ml-1" />}
                      </button>
                      <button 
                        onClick={() => handleTrackChange('next')}
                        className="p-3 rounded-full hover:bg-olive/5 transition-colors"
                      >
                        <SkipForward className="w-6 h-6" />
                      </button>
                      <button 
                        onClick={handleShare}
                        className="p-3 rounded-full hover:bg-olive/5 transition-colors relative"
                        title={t.share}
                      >
                        {isCopied ? <Check className="w-5 h-5 text-green-600" /> : <Share className="w-5 h-5" />}
                        {isCopied && (
                          <motion.span 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs font-bold text-green-600 bg-white px-2 py-1 rounded shadow-sm"
                          >
                            {t.copied}
                          </motion.span>
                        )}
                      </button>

                      {/* Volume Control */}
                      <div className="flex items-center gap-3 ml-4">
                        <button 
                          onClick={() => setVolume(volume === 0 ? 0.8 : 0)}
                          className="text-olive/40 hover:text-olive transition-colors"
                        >
                          {volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                        </button>
                        <input
                          type="range"
                          min={0}
                          max={1}
                          step="any"
                          value={volume}
                          onChange={(e) => setVolume(parseFloat(e.target.value))}
                          className="w-20 md:w-24 h-1 bg-olive/10 rounded-lg appearance-none cursor-pointer accent-olive"
                        />
                      </div>
                    </div>

                    <div className="mt-12 p-4 bg-olive/5 rounded-xl text-sm text-olive/70 italic">
                      {t.dilBizden}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 flex items-center justify-between mb-6">
                <h3 className="serif text-2xl font-semibold text-olive">
                  {showOnlyFavorites ? t.favorites : t.allSongs}
                </h3>
                <button 
                  onClick={() => setShowOnlyFavorites(!showOnlyFavorites)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-full transition-all text-sm font-medium",
                    showOnlyFavorites 
                      ? "bg-olive text-white shadow-lg shadow-olive/20" 
                      : "bg-olive/5 text-olive hover:bg-olive/10"
                  )}
                >
                  <Heart className={cn("w-4 h-4", showOnlyFavorites && "fill-current")} />
                  {showOnlyFavorites ? t.allSongs : t.favorites}
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {PLAYLISTS.filter(track => !showOnlyFavorites || favorites.includes(track.id)).map((track, idx) => {
                  const originalIdx = PLAYLISTS.findIndex(p => p.id === track.id);
                  const isFavorite = favorites.includes(track.id);
                  
                  return (
                    <div
                      key={track.id}
                      className={cn(
                        "card p-6 flex items-center justify-between group hover:bg-olive/5 transition-all",
                        currentTrackIndex === originalIdx && "border-2 border-olive/20 bg-olive/5"
                      )}
                    >
                      <button
                        onClick={() => {
                          setCurrentTrackIndex(originalIdx);
                          setIsPlaying(true);
                          setIsReady(false);
                        }}
                        className="flex-1 flex items-center gap-4 text-left"
                      >
                        <div className={cn(
                          "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
                          currentTrackIndex === originalIdx ? "bg-olive text-white" : "bg-olive/5 text-olive"
                        )}>
                          {currentTrackIndex === originalIdx && isPlaying ? <Pause size={16} /> : <Play size={16} />}
                        </div>
                        <span className="serif text-xl font-medium">{track.name}</span>
                      </button>
                      
                      <div className="flex items-center gap-4">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(track.id);
                          }}
                          className={cn(
                            "p-2 rounded-full transition-colors",
                            isFavorite ? "text-red-500 bg-red-50" : "text-olive/20 hover:bg-olive/5 hover:text-olive/40"
                          )}
                        >
                          <Heart className={cn("w-5 h-5", isFavorite && "fill-current")} />
                        </button>
                        <Music className="w-5 h-5 text-olive/20 group-hover:text-olive/40 transition-colors" />
                      </div>
                    </div>
                  );
                })}

                {showOnlyFavorites && favorites.length === 0 && (
                  <div className="text-center py-20 bg-olive/5 rounded-3xl border-2 border-dashed border-olive/10">
                    <HeartOff className="w-12 h-12 text-olive/20 mx-auto mb-4" />
                    <p className="serif text-xl text-olive/40 italic">{t.noFavorites}</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'news' && (
            <motion.div
              key="news"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              <div className="text-center mb-12">
                <h2 className="serif text-4xl font-semibold mb-4">{t.news}</h2>
                <p className="text-ink/60 italic">Alevilik ve Bektaşilik dünyasından son gelişmeler.</p>
              </div>

              {isLoadingNews ? (
                <div className="flex flex-col items-center gap-4 py-24">
                  <div className="w-12 h-12 border-4 border-olive/20 border-t-olive rounded-full animate-spin" />
                  <p className="text-xs font-bold uppercase tracking-widest text-olive/40">Haberler Yükleniyor...</p>
                </div>
              ) : news.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {news.map((item) => (
                    <NewsItemCard key={item.id} item={item} lang={lang} />
                  ))}
                </div>
              ) : (
                <div className="card p-12 text-center">
                  <Newspaper className="w-16 h-16 text-olive/10 mx-auto mb-6" />
                  <p className="text-ink/40 italic">{t.noNews}</p>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'live' && (
            <motion.div
              key="live"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-4xl mx-auto space-y-12"
            >
              <div className="text-center mb-12">
                <h2 className="serif text-4xl font-semibold mb-4">{t.live}</h2>
                <p className="text-ink/60 italic">{t.liveDescription}</p>
              </div>

              <div className="grid grid-cols-1 gap-8">
                {LIVE_STREAMS.map((stream) => (
                  <LiveStreamCard key={stream.id} stream={stream} lang={lang} />
                ))}
              </div>

              <div className="card p-12 text-center bg-olive/5 border-dashed border-2 border-olive/20">
                <Radio className="w-16 h-16 text-olive/20 mx-auto mb-6" />
                <p className="text-ink/40 italic">{t.livePlaceholder}</p>
              </div>
            </motion.div>
          )}

          {activeTab === 'places' && (
            <motion.div
              key="places"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-12"
            >
              <div className="space-y-6">
                <div className="mb-8">
                  <h2 className="serif text-4xl font-semibold mb-4">{t.places}</h2>
                  <p className="text-ink/60">{t.nearbyPlaces}</p>
                </div>

                {places.length > 0 ? (
                  places.map((place) => (
                    <motion.div
                      key={place.id}
                      whileHover={{ x: 10 }}
                      className="card p-6 flex items-start gap-6 group cursor-pointer"
                      onClick={() => window.open(place.address, '_blank')}
                    >
                      <div className="w-14 h-14 bg-olive/5 rounded-2xl flex items-center justify-center text-olive group-hover:bg-olive group-hover:text-white transition-all">
                        <MapPin size={24} />
                      </div>
                      <div>
                        <h3 className="serif text-xl font-semibold mb-1">{place.name}</h3>
                        <p className="text-sm text-ink/50 mb-3">{place.type.toUpperCase()}</p>
                        <div className="flex items-center text-olive text-sm font-medium">
                          {t.seeMap} <ChevronRight size={16} />
                        </div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="card p-12 text-center">
                    <Compass className="w-12 h-12 text-olive/20 mx-auto mb-4 animate-pulse" />
                    <p className="text-ink/40 italic">{t.scanningPlaces}</p>
                  </div>
                )}
              </div>

              <div className="card overflow-hidden h-[600px] bg-olive/5 relative group">
                {places.length > 0 ? (
                  <iframe
                    title="Map"
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    style={{ border: 0 }}
                    src={`https://www.google.com/maps/embed/v1/search?key=${process.env.GOOGLE_MAPS_API_KEY || ''}&q=cemevi,türbe,aleviler&center=${places[0].location.lat},${places[0].location.lng}&zoom=12`}
                    allowFullScreen
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center p-12 text-center z-10">
                    <div>
                      <div className="w-24 h-24 bg-white rounded-full shadow-xl flex items-center justify-center mx-auto mb-8">
                        <MapPin className="w-10 h-10 text-olive" />
                      </div>
                      <h3 className="serif text-2xl font-semibold mb-4">{t.interactiveMap}</h3>
                      <p className="text-ink/60 mb-8 max-w-xs mx-auto">
                        {t.mapDescription}
                      </p>
                    </div>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-warm-bg/60 to-transparent pointer-events-none" />
              </div>
            </motion.div>
          )}

          {activeTab === 'prayers' && (
            <motion.div
              key="prayers"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-4xl mx-auto space-y-8"
            >
              <div className="mb-12 text-center">
                <h2 className="serif text-4xl font-semibold mb-4">{t.prayers}</h2>
                <p className="text-ink/60 italic">{t.dilBizden}</p>
              </div>

              {PRAYERS.map((prayer) => (
                <PrayerItem key={prayer.id} prayer={prayer} lang={lang} />
              ))}
            </motion.div>
          )}

          {activeTab === 'hadiths' && (
            <motion.div
              key="hadiths"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-4xl mx-auto space-y-8"
            >
              <div className="mb-12 text-center">
                <h2 className="serif text-4xl font-semibold mb-4">{t.hadiths}</h2>
                <p className="text-ink/60 italic">{t.dilBizden}</p>
              </div>

              {HADITHS.map((hadith) => (
                <HadithItem key={hadith.id} hadith={hadith} lang={lang} />
              ))}
            </motion.div>
          )}
          {activeTab === 'zikir' && (
            <motion.div
              key="zikir"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-md mx-auto"
            >
              <div className="card p-12 text-center relative overflow-hidden bg-gradient-to-b from-white to-olive/5">
                <div className="absolute top-0 left-0 w-full h-1 bg-olive/20" />
                
                <div className="mb-12">
                  <h2 className="serif text-4xl font-bold mb-2">{t.zikir}</h2>
                  <p className="text-ink/40 text-sm uppercase tracking-widest font-bold">
                    {t.zikirTarget}: {zikirTarget}
                  </p>
                </div>

                <div className="relative w-64 h-64 mx-auto mb-12">
                  <svg className="w-full h-full -rotate-90">
                    <circle
                      cx="128"
                      cy="128"
                      r="120"
                      className="stroke-olive/5 fill-none"
                      strokeWidth="8"
                    />
                    <motion.circle
                      cx="128"
                      cy="128"
                      r="120"
                      className="stroke-olive fill-none"
                      strokeWidth="8"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: zikirCount / zikirTarget }}
                      transition={{ type: 'spring', bounce: 0, duration: 0.5 }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <motion.span 
                      key={zikirCount}
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="serif text-7xl font-bold text-olive"
                    >
                      {zikirCount}
                    </motion.span>
                    {zikirCount >= zikirTarget && (
                      <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-green-600 font-bold text-xs uppercase tracking-widest mt-2"
                      >
                        {t.zikirComplete}
                      </motion.span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-6">
                  <button
                    onClick={() => {
                      setZikirCount(prev => prev + 1);
                      if (navigator.vibrate) navigator.vibrate(50);
                    }}
                    className="zikir-button w-full h-24 text-white rounded-3xl flex items-center justify-center active:scale-95 transition-all group"
                  >
                    <Fingerprint size={48} className="group-active:scale-110 transition-transform" />
                  </button>
                  
                  <div className="flex gap-4">
                    <button
                      onClick={() => setZikirCount(0)}
                      className="flex-1 py-4 bg-white border border-olive/10 rounded-2xl text-ink/40 hover:text-olive transition-colors flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-widest"
                    >
                      <RotateCcw size={16} />
                      {t.zikirReset}
                    </button>
                    <select
                      value={zikirTarget}
                      onChange={(e) => setZikirTarget(Number(e.target.value))}
                      className="bg-white border border-olive/10 rounded-2xl px-4 py-4 font-bold text-xs text-olive focus:outline-none"
                    >
                      {[33, 99, 100, 1000].map(val => (
                        <option key={val} value={val}>{val}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Imam Detail Modal */}
      <AnimatePresence>
        {selectedImam && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-warm-bg/95 backdrop-blur-xl overflow-y-auto"
          >
            <div className="max-w-5xl mx-auto min-h-screen p-6 md:p-12 flex flex-col">
              <div className="flex items-center justify-between mb-8 sticky top-0 z-10 bg-warm-bg/80 backdrop-blur-md py-4">
                <button 
                  onClick={() => setSelectedImam(null)}
                  className="w-12 h-12 rounded-full bg-olive/10 flex items-center justify-center text-olive hover:bg-olive hover:text-white transition-all"
                >
                  <X size={24} />
                </button>
                <div className="flex gap-4">
                  <button 
                    onClick={() => handleImamShare(selectedImam)}
                    className="w-12 h-12 rounded-full bg-olive/10 flex items-center justify-center text-olive hover:bg-olive hover:text-white transition-all"
                  >
                    {isImamCopied ? <Check size={20} /> : <Share size={20} />}
                  </button>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-12 items-start">
                <div className="space-y-8 sticky top-24">
                  <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl group">
                    {selectedImam.images && selectedImam.images.length > 0 && (
                      <motion.img
                        key={currentImageIndex}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        src={selectedImam.images[currentImageIndex]}
                        alt={`${selectedImam.name} - ${currentImageIndex + 1}`}
                        className="w-full h-full object-cover"
                      />
                    )}
                    
                    {/* Image Navigation */}
                    {selectedImam.images && selectedImam.images.length > 1 && (
                      <div className="absolute inset-0 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setCurrentImageIndex((prev) => (prev === 0 ? selectedImam.images!.length - 1 : prev - 1));
                          }}
                          className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40"
                        >
                          <ChevronLeft size={20} />
                        </button>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setCurrentImageIndex((prev) => (prev === selectedImam.images!.length - 1 ? 0 : prev + 1));
                          }}
                          className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40"
                        >
                          <ChevronRight size={20} />
                        </button>
                      </div>
                    )}

                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                      {selectedImam.images && selectedImam.images.map((_, idx) => (
                        <div 
                          key={idx}
                          className={cn(
                            "w-1.5 h-1.5 rounded-full transition-all",
                            currentImageIndex === idx ? "w-4 bg-white" : "bg-white/40"
                          )}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-10">
                  <div className="space-y-2">
                    <span className="text-olive/40 font-bold text-4xl serif">
                      {selectedImam.id.toString().padStart(2, '0')}
                    </span>
                    <h2 className="serif text-3xl font-bold leading-tight">{selectedImam.name}</h2>
                    <p className="text-olive italic text-base">{selectedImam.title}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    {selectedImam.period && (
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-olive/40">{t.period}</span>
                        <p className="text-ink/80 font-medium text-sm">{selectedImam.period}</p>
                      </div>
                    )}
                    {(selectedImam.burialPlace || selectedImam.burialPlaceTr) && (
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-olive/40">{t.burialPlace}</span>
                        <p className="text-ink/80 font-medium text-sm">
                          {lang === 'tr' ? (selectedImam.burialPlaceTr || selectedImam.burialPlace) : selectedImam.burialPlace}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="space-y-4">
                    <p className="text-ink/70 leading-relaxed text-sm">
                      {lang === 'tr' ? (selectedImam.descriptionTr || selectedImam.description) : selectedImam.description}
                    </p>
                  </div>

                {/* Wikipedia Content */}
                {isLoadingWiki ? (
                  <div className="flex flex-col items-center gap-4 py-12">
                    <div className="w-10 h-10 border-4 border-olive/20 border-t-olive rounded-full animate-spin" />
                    <p className="text-xs font-bold uppercase tracking-widest text-olive/40">Wikipedia Loading...</p>
                  </div>
                ) : selectedImamWiki && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-8 pt-8 border-t border-olive/10"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="serif text-2xl font-bold text-olive">Wikipedia</h3>
                      <button 
                        onClick={() => window.open(selectedImamWiki.content_urls?.desktop.page, '_blank')}
                        className="text-[10px] font-bold uppercase tracking-widest text-olive/40 hover:text-olive transition-colors flex items-center gap-2"
                      >
                        {t.openMap} <ChevronRight size={12} />
                      </button>
                    </div>
                    
                    {selectedImamWiki.originalimage && (
                      <div className="w-full aspect-video rounded-2xl overflow-hidden mb-6 shadow-lg">
                        <img 
                          src={selectedImamWiki.originalimage.source} 
                          alt="Wikipedia"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    )}
                    
                    <p className="text-ink/70 leading-relaxed mb-6">
                      {selectedImamWiki.extract}
                    </p>
                  </motion.div>
                )}

                {(selectedImam.biography || selectedImam.biographyTr) && (
                  <div className="mt-8 pt-8 border-t border-olive/10">
                    <h3 className="serif text-2xl font-bold mb-4 text-olive">{t.biography}</h3>
                    <p className="text-ink/70 leading-relaxed italic">
                      {lang === 'tr' ? (selectedImam.biographyTr || selectedImam.biography) : selectedImam.biography}
                    </p>
                  </div>
                )}

                <div className="mt-8 p-6 bg-olive/5 rounded-2xl border-l-4 border-olive italic text-olive/80">
                  {t.imamQuote}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>

      {/* Mini Player (Persistent) */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-3rem)] max-w-lg"
      >
        <div className="card p-0 overflow-hidden border border-olive/10 backdrop-blur-xl bg-white/90">
          {/* Progress Bar for Mini Player */}
          <div className="h-1 w-full bg-olive/5">
            <motion.div 
              className="h-full bg-olive"
              style={{ width: `${played * 100}%` }}
            />
          </div>
          
          <div className="p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 overflow-hidden">
              <div className={cn(
                "w-12 h-12 bg-olive rounded-xl flex items-center justify-center text-white shrink-0",
                isPlaying && "animate-pulse"
              )}>
                <Music size={20} />
              </div>
              <div className="overflow-hidden">
                <p className="text-xs font-bold text-olive/60 uppercase tracking-widest truncate">{t.playing}</p>
                <p className="serif text-lg font-semibold truncate">{PLAYLISTS[currentTrackIndex].name}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              {/* Mini Player Volume */}
              <div className="hidden sm:flex items-center gap-2">
                <button 
                  onClick={() => setVolume(volume === 0 ? 0.8 : 0)}
                  className="text-olive/40 hover:text-olive transition-colors"
                >
                  {volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step="any"
                  value={volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  className="w-16 h-1 bg-olive/10 rounded-lg appearance-none cursor-pointer accent-olive"
                />
              </div>
              
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-12 h-12 bg-olive text-white rounded-full flex items-center justify-center hover:scale-105 transition-transform"
              >
                {isPlaying ? <Pause size={20} /> : <Play size={20} className="ml-0.5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Hidden Player for Background Play - Moved to root level */}
      <div className="hidden">
        <Player
          ref={playerRef}
          url={PLAYLISTS[currentTrackIndex].url}
          playing={isPlaying && isReady}
          volume={volume}
          onProgress={(state: any) => {
            if (!seeking) {
              setPlayed(state.played);
            }
          }}
          onReady={(player: any) => {
            setDuration(player.getDuration());
            setIsReady(true);
          }}
          onEnded={() => handleTrackChange('next')}
        />
      </div>
      </div>
    </div>
  );
}
