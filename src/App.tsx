/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Palette, 
  Compass, 
  Briefcase, 
  History as HistoryIcon, 
  CloudSnow, 
  Sprout, 
  Cpu, 
  Shield, 
  Users, 
  BookOpen, 
  MapPin, 
  Bookmark, 
  BookmarkCheck, 
  Volume2, 
  Search, 
  Layers, 
  Award, 
  CheckCircle, 
  Info, 
  ChevronLeft, 
  ChevronRight, 
  RotateCcw, 
  Sparkles, 
  Check, 
  Play, 
  Plus, 
  Clock,
  ThumbsUp,
  AlertCircle
} from 'lucide-react';

import { alphabetData } from './data/alphabet';
import { countryInfoData } from './data/countryInfo';
import { essentialReadingWords, essentialSentences, vocabularyData, TOTAL_REQUIRED_TARGET } from './data/vocabulary';
import { AlphabetLetter, VocabularyWord, SentencePhrase, CountrySection } from './types';

// Voice state type
interface VoiceStatus {
  supported: boolean;
  message: string;
}

export default function App() {
  // Main Navigation: 'russia-info' or 'learn-russian'
  const [activeTab, setActiveTab] = useState<'russia-info' | 'learn-russian'>('russia-info');

  // --- RUSSIA INFO STATES ---
  const [selectedSection, setSelectedSection] = useState<string>('culture');

  // --- LEARN RUSSIAN STATES ---
  // Sub-sections: 'alphabet' | 'reading-words' | 'reading-sentences' | 'vocab-levels' | 'interactive-quiz'
  const [subTab, setSubTab] = useState<'alphabet' | 'reading-words' | 'reading-sentences' | 'vocab-levels' | 'interactive-quiz'>('alphabet');
  
  // Alphabet search
  const [alphabetSearch, setAlphabetSearch] = useState<string>('');
  const [selectedLetter, setSelectedLetter] = useState<AlphabetLetter | null>(alphabetData[0]);

  // Vocab Levels states
  const [selectedLevel, setSelectedLevel] = useState<'A1' | 'A2' | 'B1' | 'B2'>('A1');
  const [vocabSearch, setVocabSearch] = useState<string>('');
  const [selectedVocabCategory, setSelectedVocabCategory] = useState<string>('All');
  
  // Gamification & Progress tracking
  const [learnedWordIds, setLearnedWordIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('ru_learned_words');
    return saved ? JSON.parse(saved) : ['a1_1', 'a1_5', 'a2_1']; // initial seed
  });
  
  const [bookmarkedWordIds, setBookmarkedWordIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('ru_bookmarked_words');
    return saved ? JSON.parse(saved) : [];
  });

  // Custom added words (allowing users to add words towards the 2500 goal!)
  const [customWords, setCustomWords] = useState<VocabularyWord[]>(() => {
    const saved = localStorage.getItem('ru_custom_words');
    return saved ? JSON.parse(saved) : [];
  });

  // Voice synthesis status
  const [voiceStatus, setVoiceStatus] = useState<VoiceStatus>({
    supported: false,
    message: 'ئامادەکردنی دەنگ...'
  });

  // Flashcard states
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  // Custom Word Form Modal state
  const [showAddWordModal, setShowAddWordModal] = useState(false);
  const [newWordRu, setNewWordRu] = useState('');
  const [newWordKu, setNewWordKu] = useState('');
  const [newWordPhonetic, setNewWordPhonetic] = useState('');
  const [newWordLevel, setNewWordLevel] = useState<'A1' | 'A2' | 'B1' | 'B2'>('A1');
  const [newWordCategory, setNewWordCategory] = useState('گشتی');

  // Interactive Quiz State
  const [quizLevel, setQuizLevel] = useState<'A1' | 'A2' | 'B1' | 'B2'>('A1');
  const [quizQuestions, setQuizQuestions] = useState<Array<{
    word: VocabularyWord;
    options: string[];
    correctIndex: number;
  }>>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswerIndex, setSelectedAnswerIndex] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [isQuizFinished, setIsQuizFinished] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);

  // Map icon strings to Lucide components
  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Palette': return <Palette className="w-5 h-5" />;
      case 'Compass': return <Compass className="w-5 h-5" />;
      case 'Briefcase': return <Briefcase className="w-5 h-5" />;
      case 'History': return <HistoryIcon className="w-5 h-5" />;
      case 'CloudSnow': return <CloudSnow className="w-5 h-5" />;
      case 'Sprout': return <Sprout className="w-5 h-5" />;
      case 'Cpu': return <Cpu className="w-5 h-5" />;
      case 'Shield': return <Shield className="w-5 h-5" />;
      case 'Users': return <Users className="w-5 h-5" />;
      default: return <Info className="w-5 h-5" />;
    }
  };

  // Check Web Speech Synthesis capabilities
  useEffect(() => {
    if ('speechSynthesis' in window) {
      const checkRussianVoice = () => {
        const voices = window.speechSynthesis.getVoices();
        const ruVoiceExists = voices.some(v => v.lang.startsWith('ru'));
        if (ruVoiceExists) {
          setVoiceStatus({
            supported: true,
            message: 'دەنگی ڕووسی چالاکە و ئامادەیە بۆ بەکارهێنان!'
          });
        } else {
          setVoiceStatus({
            supported: true,
            message: 'دەنگ لە سیستەمەکەدا هەیە بەڵام ڕەنگە تێکەڵکردنی ڕووسی پێویستی بە هێڵی ئینتەرنێت بێت.'
          });
        }
      };

      checkRussianVoice();
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = checkRussianVoice;
      }
    } else {
      setVoiceStatus({
        supported: false,
        message: 'ئەم وێبگەرە پشتگیری لە خوێندنەوەی دەنگی ناکات.'
      });
    }
  }, []);

  // Text to Speech voice play
  const speakRussian = (text: string) => {
    if ('speechSynthesis' in window) {
      // Cancel any ongoing speeches
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ru-RU';
      utterance.rate = 0.85; // slightly slower for better learning
      
      // Try to find native Russian voice
      const voices = window.speechSynthesis.getVoices();
      const ruVoice = voices.find(v => v.lang.startsWith('ru'));
      if (ruVoice) {
        utterance.voice = ruVoice;
      }
      
      window.speechSynthesis.speak(utterance);
    }
  };

  // Local storage effects
  useEffect(() => {
    localStorage.setItem('ru_learned_words', JSON.stringify(learnedWordIds));
  }, [learnedWordIds]);

  useEffect(() => {
    localStorage.setItem('ru_bookmarked_words', JSON.stringify(bookmarkedWordIds));
  }, [bookmarkedWordIds]);

  useEffect(() => {
    localStorage.setItem('ru_custom_words', JSON.stringify(customWords));
  }, [customWords]);

  // Combine static and custom vocabulary
  const allVocabWords = [...vocabularyData, ...customWords];

  // Helper toggle functions
  const toggleLearned = (wordId: string) => {
    if (learnedWordIds.includes(wordId)) {
      setLearnedWordIds(learnedWordIds.filter(id => id !== wordId));
    } else {
      setLearnedWordIds([...learnedWordIds, wordId]);
    }
  };

  const toggleBookmark = (wordId: string) => {
    if (bookmarkedWordIds.includes(wordId)) {
      setBookmarkedWordIds(bookmarkedWordIds.filter(id => id !== wordId));
    } else {
      setBookmarkedWordIds([...bookmarkedWordIds, wordId]);
    }
  };

  // Handle custom word creation
  const handleAddCustomWord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWordRu || !newWordKu || !newWordPhonetic) return;

    const newId = `custom_${Date.now()}`;
    const newWord: VocabularyWord = {
      id: newId,
      russian: newWordRu,
      translation: newWordKu,
      phonetic: newWordPhonetic,
      level: newWordLevel,
      category: newWordCategory || 'گشتی',
      exampleRu: `${newWordRu} в предложении.`,
      exampleKu: `ڕستەی نموونە بۆ ${newWordKu}.`
    };

    setCustomWords([newWord, ...customWords]);
    setLearnedWordIds([...learnedWordIds, newId]); // default to learned
    
    // reset form
    setNewWordRu('');
    setNewWordKu('');
    setNewWordPhonetic('');
    setNewWordCategory('گشتی');
    setShowAddWordModal(false);
  };

  // Filter vocabulary lists
  const filteredVocab = allVocabWords.filter(word => {
    if (word.level !== selectedLevel) return false;
    
    // filter by search query (supports Russian, Kurdish, and phonetic guides)
    const query = vocabSearch.toLowerCase();
    if (query) {
      const matchRu = word.russian.toLowerCase().includes(query);
      const matchKu = word.translation.toLowerCase().includes(query);
      const matchPh = word.phonetic.toLowerCase().includes(query);
      if (!matchRu && !matchKu && !matchPh) return false;
    }

    // filter by category
    if (selectedVocabCategory !== 'All' && word.category !== selectedVocabCategory) return false;

    return true;
  });

  // Extract all categories for current level
  const categoriesForLevel = ['All', ...Array.from(new Set(
    allVocabWords.filter(w => w.level === selectedLevel).map(w => w.category)
  ))];

  // Alphabet filtered list
  const filteredAlphabet = alphabetData.filter(item => {
    const query = alphabetSearch.toLowerCase();
    return (
      item.letter.toLowerCase().includes(query) ||
      item.pronunciation.includes(query) ||
      item.soundDescription.includes(query)
    );
  });

  // --- QUIZ ENGINE FUNCTIONS ---
  const startQuiz = (level: 'A1' | 'A2' | 'B1' | 'B2') => {
    const levelWords = allVocabWords.filter(w => w.level === level);
    if (levelWords.length < 4) {
      alert('ببوورە، پێویستە لانی کەم ٤ وشە لەم ئاستەدا هەبێت بۆ تاقیکردنەوە.');
      return;
    }

    // Shuffle and pick 5 questions (or less if fewer words)
    const shuffled = [...levelWords].sort(() => 0.5 - Math.random());
    const questionsCount = Math.min(5, shuffled.length);
    const selectedWords = shuffled.slice(0, questionsCount);

    const generatedQuestions = selectedWords.map(word => {
      // Pick 3 wrong options from other words (any level or same level)
      const otherWords = allVocabWords.filter(w => w.id !== word.id);
      const wrongShuffled = otherWords.sort(() => 0.5 - Math.random());
      const wrongOptions = wrongShuffled.slice(0, 3).map(w => w.translation);
      
      const options = [word.translation, ...wrongOptions].sort(() => 0.5 - Math.random());
      const correctIndex = options.indexOf(word.translation);

      return {
        word,
        options,
        correctIndex
      };
    });

    setQuizLevel(level);
    setQuizQuestions(generatedQuestions);
    setCurrentQuestionIndex(0);
    setSelectedAnswerIndex(null);
    setIsAnswerSubmitted(false);
    setQuizScore(0);
    setIsQuizFinished(false);
    setQuizStarted(true);
  };

  const submitAnswer = () => {
    if (selectedAnswerIndex === null) return;
    
    setIsAnswerSubmitted(true);
    if (selectedAnswerIndex === quizQuestions[currentQuestionIndex].correctIndex) {
      setQuizScore(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    setSelectedAnswerIndex(null);
    setIsAnswerSubmitted(false);
    
    if (currentQuestionIndex + 1 < quizQuestions.length) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setIsQuizFinished(true);
    }
  };

  // Progress Calculations
  const learnedCount = learnedWordIds.length;
  const progressPercent = Math.min(100, Math.round((learnedCount / TOTAL_REQUIRED_TARGET) * 100));

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-800" dir="rtl">
      
      {/* HEADER SECTION WITH MODERN RUSSIAN/SLAVIC INFUSED DESIGN */}
      <header className="relative bg-gradient-to-r from-rose-800 via-rose-700 to-amber-700 text-white overflow-hidden shadow-lg border-b-4 border-amber-500">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent)] pointer-events-none" />
        
        {/* Subtle decorative gold line */}
        <div className="h-1.5 bg-gradient-to-r from-amber-300 via-amber-400 to-amber-300 w-full" />
        
        <div className="max-w-6xl mx-auto px-4 py-8 sm:py-12 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
          
          {/* Logo / Title */}
          <div className="text-center md:text-right flex-1">
            <div className="inline-flex items-center gap-2 bg-rose-900/50 backdrop-blur-md text-amber-300 border border-amber-500/30 px-3 py-1 rounded-full text-xs font-semibold mb-3 tracking-wide shadow-sm">
              <Sparkles className="w-3.5 h-3.5 animate-pulse text-amber-400" />
              ڕووسیای مەزن و فێربوونی زمان
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white drop-shadow-md mb-2 flex items-center justify-center md:justify-start gap-3">
              <span className="text-amber-400">РУССКИЙ</span> 
              <span>کۆرسی زمان و وڵات</span>
            </h1>
            
            <p className="text-rose-100 text-sm sm:text-base max-w-xl leading-relaxed font-light">
              بەرنامەیەکی ناوازە بە زمانی شیرینی کوردی بۆ ناسینی وڵاتی ڕووسیا (مێژوو، کلتوور، ئابووری، هێزی سەربازی) لەگەڵ کۆرسی تێر و تەسەلی فێربوونی پیت، وشە و ڕستەکانی زمانی ڕووسی.
            </p>
          </div>

          {/* Target Progress Wheel & Stats Card */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/15 w-full md:w-auto min-w-[280px] shadow-xl flex flex-col justify-between">
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs text-rose-200 font-medium">ئاستی پێشکەوتن لە فێربوونی زماندا</span>
              <span className="bg-amber-400 text-rose-950 font-bold text-xxs px-2 py-0.5 rounded-full">نیشانەی ٢٥٠٠ وشە</span>
            </div>
            
            {/* Progress bar */}
            <div className="space-y-2">
              <div className="flex justify-between items-end">
                <div className="text-right">
                  <span className="text-2xl font-black text-amber-300">{learnedCount}</span>
                  <span className="text-xs text-rose-200"> / {TOTAL_REQUIRED_TARGET} وشە</span>
                </div>
                <span className="text-sm font-bold text-white">{progressPercent}%</span>
              </div>
              
              <div className="w-full bg-rose-950/40 rounded-full h-3.5 border border-rose-900/30 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-amber-400 to-amber-300 h-full rounded-full transition-all duration-500 ease-out shadow-[0_0_8px_rgba(251,191,36,0.5)]"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/10 flex justify-between text-xxs text-rose-200">
              <div className="flex items-center gap-1">
                <BookmarkCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>{bookmarkedWordIds.length} وشەی نیشانەکراو</span>
              </div>
              <div className="flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-amber-400 animate-bounce" />
                <span>ئامانجی ٢٥٠٠ وشە بپێکە!</span>
              </div>
            </div>
          </div>

        </div>

        {/* Big Navigation Bar */}
        <div className="bg-rose-950/70 backdrop-blur-md border-t border-rose-900/50">
          <div className="max-w-6xl mx-auto px-4 flex justify-center sm:justify-start">
            <div className="flex space-x-reverse space-x-2 py-3 overflow-x-auto">
              
              <button 
                id="btn-tab-info"
                onClick={() => setActiveTab('russia-info')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 shadow-sm cursor-pointer ${
                  activeTab === 'russia-info'
                    ? 'bg-rose-600 text-white border-b-2 border-amber-400 shadow-[0_3px_10px_rgba(225,29,72,0.3)]'
                    : 'text-rose-200 hover:text-white hover:bg-white/5'
                }`}
              >
                <Compass className="w-4 h-4" />
                زانیاری دەربارەی ڕووسیا
              </button>

              <button 
                id="btn-tab-learn"
                onClick={() => setActiveTab('learn-russian')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 shadow-sm cursor-pointer ${
                  activeTab === 'learn-russian'
                    ? 'bg-rose-600 text-white border-b-2 border-amber-400 shadow-[0_3px_10px_rgba(225,29,72,0.3)]'
                    : 'text-rose-200 hover:text-white hover:bg-white/5'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                فێربوونی زمانی ڕووسی
              </button>

            </div>
          </div>
        </div>
      </header>

      {/* VOICE SYNTHESIS BAR (ALERT STYLE) */}
      <div className="bg-amber-50 border-b border-amber-200/60 text-amber-900 py-2 px-4 text-xs">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 font-medium">
          <div className="flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-amber-600 animate-pulse shrink-0" />
            <span>{voiceStatus.message}</span>
          </div>
          <span className="text-amber-700 text-xxs font-normal">
            * کلیک لەسەر دوگمەی <span className="inline-flex bg-amber-100 text-amber-800 px-1 py-0.5 rounded border border-amber-200">🔊</span> بکە بۆ بیستنی خوێندنەوەی دەنگی لە کۆرسەکەدا.
          </span>
        </div>
      </div>

      {/* MAIN BODY AREA */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        
        {/* TAB 1: RUSSIA INFORMATION */}
        {activeTab === 'russia-info' && (
          <div className="space-y-6">
            
            {/* Introductory statement */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
              <h2 className="text-xl font-extrabold text-slate-900 mb-2 flex items-center gap-2">
                <span className="p-1.5 bg-rose-50 text-rose-700 rounded-lg"><Info className="w-4 h-4" /></span>
                وڵاتناسی ڕووسیا
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                لەم بەشەدا، پێداچوونەوەیەکی قووڵ و گشتگیر پێشکەش دەکەین بەپێی ٩ ڕەهەندی سەرەکی و فەرمی دەربارەی وڵاتی ڕووسیا. زانیارییەکان بە زمانی کوردی پاراو و بە هاوکاری سەرچاوەی متمانەپێکراو بۆ توێژەران و خوێندکاران ئامادەکراون.
              </p>
            </div>

            {/* Split layout for Categories (Left Sidebar on desktop, top on mobile) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Vertical Sidebar Tabs */}
              <div className="lg:col-span-4 flex flex-col gap-2">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest px-2 mb-1">
                  مایکرۆ بەشەکانی ناسینی وڵات
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                  {countryInfoData.map((sec) => {
                    const isSelected = selectedSection === sec.id;
                    return (
                      <button
                        key={sec.id}
                        onClick={() => setSelectedSection(sec.id)}
                        className={`flex items-center gap-3 p-3.5 rounded-xl text-right transition-all duration-200 text-sm font-bold shadow-xs cursor-pointer group ${
                          isSelected 
                            ? 'bg-rose-50 text-rose-800 border-r-4 border-rose-600 shadow-[0_2px_8px_rgba(225,29,72,0.08)]' 
                            : 'bg-white text-slate-700 border-r-4 border-transparent hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        <span className={`p-2 rounded-lg transition-colors duration-200 ${
                          isSelected ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200'
                        }`}>
                          {getIconComponent(sec.iconName)}
                        </span>
                        
                        <div className="flex-1 min-w-0">
                          <p className="truncate text-sm font-extrabold">{sec.title}</p>
                          <p className={`text-xxs truncate ${isSelected ? 'text-rose-600' : 'text-slate-400'}`}>
                            {sec.summary}
                          </p>
                        </div>
                        
                        <ChevronLeft className={`w-4 h-4 transition-transform ${
                          isSelected ? 'text-rose-600 translate-x-1' : 'text-slate-300 group-hover:translate-x-1'
                        }`} />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Detail Content panel */}
              <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
                {/* Decorative background circle */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-tr from-rose-50/20 to-amber-50/20 rounded-full blur-2xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
                
                {(() => {
                  const data = countryInfoData.find(s => s.id === selectedSection);
                  if (!data) return null;
                  
                  return (
                    <div className="space-y-6 relative z-10">
                      
                      {/* Section Header */}
                      <div className="border-b border-slate-100 pb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <span className="p-4 bg-rose-600 text-white rounded-2xl shadow-md shadow-rose-600/15">
                            {getIconComponent(data.iconName)}
                          </span>
                          <div>
                            <span className="text-xs font-bold text-rose-600 uppercase tracking-widest bg-rose-50 px-2.5 py-0.5 rounded-full">
                              بەشی فەرمی
                            </span>
                            <h3 className="text-2xl font-black text-slate-900 mt-1">{data.title}</h3>
                          </div>
                        </div>
                      </div>

                      {/* Content summary box */}
                      <div className="bg-amber-50/40 border-r-4 border-amber-500 p-4 rounded-l-xl">
                        <p className="text-amber-950 font-bold text-sm leading-relaxed">
                          {data.summary}
                        </p>
                      </div>

                      {/* Body paragraphs */}
                      <div className="space-y-4 text-slate-600 text-sm leading-relaxed font-light">
                        {data.paragraphs.map((para, idx) => (
                          <p key={idx}>{para}</p>
                        ))}
                      </div>

                      {/* Key Facts list */}
                      <div className="mt-8 pt-6 border-t border-slate-100">
                        <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">
                          ڕاستی و ژمارە مێژووییە گرنگەکان
                        </h4>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {data.facts.map((fact, fidx) => (
                            <div key={fidx} className="bg-slate-50 border border-slate-150 p-3.5 rounded-xl hover:border-slate-300 transition-colors duration-200">
                              <span className="text-xxs font-medium text-slate-400 block mb-1">
                                {fact.label}
                              </span>
                              <span className="text-sm font-extrabold text-slate-900">
                                {fact.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  );
                })()}

              </div>

            </div>

          </div>
        )}

        {/* TAB 2: LEARN RUSSIAN LANGUAGE */}
        {activeTab === 'learn-russian' && (
          <div className="space-y-6">
            
            {/* Secondary Navigation (Vertical / Horizontal Pills) */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-3 shadow-xs flex flex-wrap gap-2 justify-center">
              
              <button
                onClick={() => setSubTab('alphabet')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all duration-200 cursor-pointer ${
                  subTab === 'alphabet'
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                🔠 فێربوونی پیتەکان (Cyrillic)
              </button>

              <button
                onClick={() => setSubTab('reading-words')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all duration-200 cursor-pointer ${
                  subTab === 'reading-words'
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                🗣️ خوێندنەوەی وشەکان
              </button>

              <button
                onClick={() => setSubTab('reading-sentences')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all duration-200 cursor-pointer ${
                  subTab === 'reading-sentences'
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                💬 خوێندنەوەی ڕستەکان
              </button>

              <button
                onClick={() => setSubTab('vocab-levels')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all duration-200 cursor-pointer ${
                  subTab === 'vocab-levels'
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                📖 فێربوونی مانای وشەکان (A1-B2)
              </button>

              <button
                onClick={() => setSubTab('interactive-quiz')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all duration-200 cursor-pointer ${
                  subTab === 'interactive-quiz'
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                🏆 تاقیکردنەوە و کویز
              </button>

            </div>

            {/* --- SUBTAB 2.1: ALPHABET --- */}
            {subTab === 'alphabet' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in">
                
                {/* Left block: Detail panel */}
                <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-md flex flex-col justify-between">
                  {selectedLetter ? (
                    <div className="space-y-6">
                      
                      <div className="text-center bg-rose-50 rounded-2xl p-6 border border-rose-100 relative">
                        {/* Audio speaker float icon */}
                        <button
                          onClick={() => speakRussian(selectedLetter.letter)}
                          className="absolute top-4 left-4 p-2 bg-white hover:bg-rose-100 text-rose-600 hover:text-rose-800 rounded-full shadow-xs transition-colors duration-200 cursor-pointer"
                          title="خوێندنەوەی دەنگی"
                        >
                          <Volume2 className="w-5 h-5" />
                        </button>

                        <div className="text-8xl font-black text-rose-700 tracking-normal select-none">
                          {selectedLetter.letter}
                          <span className="text-4xl text-rose-400 font-normal ml-2">
                            {selectedLetter.lowercase}
                          </span>
                        </div>
                        
                        <div className="text-sm text-slate-500 font-mono mt-3">
                          ناوی پیتەکە: <span className="font-bold text-slate-800 text-base">{selectedLetter.name}</span>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                          <h4 className="text-xs font-bold text-slate-400 block mb-1">چۆنیەتی دەربڕین بە کوردی</h4>
                          <p className="text-sm font-bold text-slate-800">
                            {selectedLetter.soundDescription}
                          </p>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                            <h4 className="text-xs font-bold text-slate-400 block mb-1">هاوتای ئینگلیزی</h4>
                            <p className="text-sm font-bold text-slate-800 font-mono">{selectedLetter.englishEquivalent || 'نەخێر'}</p>
                          </div>
                          <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                            <h4 className="text-xs font-bold text-slate-400 block mb-1">دەنگی نزیکەیی</h4>
                            <p className="text-sm font-bold text-rose-700 font-mono text-base">{selectedLetter.pronunciation}</p>
                          </div>
                        </div>

                        <div className="bg-amber-50/50 rounded-xl p-4 border border-amber-100">
                          <div className="flex justify-between items-center mb-2">
                            <h4 className="text-xs font-extrabold text-amber-800 uppercase tracking-widest">
                              وشەی نموونە
                            </h4>
                            <button
                              onClick={() => speakRussian(selectedLetter.exampleWordRu)}
                              className="text-amber-700 hover:text-amber-900 flex items-center gap-1 text-xs cursor-pointer"
                            >
                              <Volume2 className="w-4 h-4" /> گۆکردن
                            </button>
                          </div>
                          <div className="flex justify-between items-center bg-white p-3 rounded-lg border border-amber-200">
                            <div>
                              <p className="text-lg font-black text-amber-950">{selectedLetter.exampleWordRu}</p>
                              <p className="text-xs text-slate-500">خوێندنەوە: <span className="font-bold text-slate-700">{selectedLetter.exampleWordKuTrans}</span></p>
                            </div>
                            <div className="text-left">
                              <span className="bg-amber-100 text-amber-900 px-2.5 py-1 rounded-md text-xs font-bold">
                                {selectedLetter.exampleWordKuMean}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                    </div>
                  ) : (
                    <div className="text-center py-12 text-slate-400">
                      پیتێک دیاری بکە بۆ پیشاندانی زانیاری گۆکردن.
                    </div>
                  )}
                </div>

                {/* Right block: Letter Grid */}
                <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-md">
                  
                  {/* Search inside alphabet */}
                  <div className="mb-4 relative">
                    <input
                      type="text"
                      placeholder="لێرەدا بگەرێ بۆ پیتەکان (ئەلفوبێ)..."
                      value={alphabetSearch}
                      onChange={(e) => setAlphabetSearch(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white transition-all duration-200 text-slate-800 placeholder-slate-400 font-medium"
                    />
                    <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
                  </div>

                  <div className="text-xs text-slate-400 font-bold mb-3">
                    کۆی ٣٣ پیتی فەرمی سیریلیک (کرتە لە هەر یەکێکیان بکە):
                  </div>

                  {/* Grid */}
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                    {filteredAlphabet.map((item) => {
                      const isSelected = selectedLetter?.letter === item.letter;
                      return (
                        <button
                          key={item.letter}
                          onClick={() => {
                            setSelectedLetter(item);
                            speakRussian(item.letter);
                          }}
                          className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-200 cursor-pointer ${
                            isSelected 
                              ? 'bg-rose-600 text-white border-rose-600 shadow-md shadow-rose-600/25 scale-105' 
                              : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-rose-400 hover:bg-rose-50/50'
                          }`}
                        >
                          <span className="text-3xl font-black">{item.letter}</span>
                          <span className={`text-xxs font-medium mt-1 ${isSelected ? 'text-rose-100' : 'text-slate-400'}`}>
                            {item.pronunciation}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {filteredAlphabet.length === 0 && (
                    <div className="text-center py-12 text-slate-400 text-sm">
                      هیچ پیتێک نەدۆزرایەوە کە لەگەڵ گەڕانەکەتدا بگونجێت.
                    </div>
                  )}

                </div>

              </div>
            )}

            {/* --- SUBTAB 2.2: READING WORDS --- */}
            {subTab === 'reading-words' && (
              <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-md space-y-6">
                <div>
                  <h3 className="text-lg font-black text-slate-900 mb-1">خوێندنەوە و بیستنی وشە سەرەتاییە گشتییەکان</h3>
                  <p className="text-slate-500 text-xs">کۆمەڵێک وشەی باو لە دەربڕینەکانی ڕۆژانە بە نیشاندانی شێوازی خوێندنەوە بە پیتەکانی کوردی و بیستنی شێوازی خوێندنەوەی دروستی ڕووسی.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {essentialReadingWords.map((word, idx) => (
                    <div 
                      key={idx}
                      className="flex justify-between items-center p-4 bg-slate-50 hover:bg-rose-50/20 border border-slate-200 hover:border-rose-300 rounded-xl transition-all duration-200"
                    >
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => speakRussian(word.russian)}
                          className="p-3 bg-white hover:bg-rose-100 text-rose-600 rounded-xl shadow-xs transition-colors duration-200 cursor-pointer"
                        >
                          <Volume2 className="w-5 h-5" />
                        </button>
                        <div>
                          <div className="text-lg font-black text-slate-900 tracking-wide font-mono">
                            {word.russian}
                          </div>
                          <div className="text-xs text-slate-400">
                            خوێندنەوە: <span className="font-bold text-slate-600">{word.phonetic}</span>
                          </div>
                        </div>
                      </div>

                      <div className="text-left">
                        <span className="bg-rose-50 text-rose-700 font-bold text-xs px-3 py-1.5 rounded-lg border border-rose-100">
                          {word.translation}
                        </span>
                        <span className="block text-xxs text-slate-400 mt-1">{word.category}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* --- SUBTAB 2.3: READING SENTENCES --- */}
            {subTab === 'reading-sentences' && (
              <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-md space-y-6">
                <div>
                  <h3 className="text-lg font-black text-slate-900 mb-1">خوێندنەوەی ڕستە گشتییە مژارییەکان</h3>
                  <p className="text-slate-500 text-xs">ڕستەی تەواو بۆ هاوکاریکردنت لە تێگەیشتن و وەڵامدانەوە لە گفتوگۆکانی ژیانی ڕۆژانەدا.</p>
                </div>

                <div className="space-y-3">
                  {essentialSentences.map((phrase) => (
                    <div 
                      key={phrase.id}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 bg-slate-50 hover:bg-rose-50/30 border border-slate-200 hover:border-rose-300 rounded-xl gap-4 transition-all duration-200"
                    >
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => speakRussian(phrase.russian)}
                          className="p-3 bg-white hover:bg-rose-100 text-rose-600 rounded-xl shadow-xs cursor-pointer"
                        >
                          <Volume2 className="w-5 h-5" />
                        </button>
                        <div>
                          <div className="text-lg font-black text-slate-900 tracking-wide font-mono">
                            {phrase.russian}
                          </div>
                          <p className="text-xs text-slate-400 mt-0.5">
                            دەربڕینی کوردی: <span className="font-bold text-slate-600">{phrase.phonetic}</span>
                          </p>
                        </div>
                      </div>

                      <div className="flex justify-between sm:justify-start items-center gap-4 border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-200">
                        <div className="text-right sm:text-left">
                          <p className="text-sm font-extrabold text-slate-800">{phrase.translation}</p>
                          <span className="text-xxs text-slate-400">{phrase.category}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* --- SUBTAB 2.4: VOCAB LEVELS A1-B2 --- */}
            {subTab === 'vocab-levels' && (
              <div className="space-y-6">
                
                {/* Milestone Info */}
                <div className="bg-gradient-to-r from-rose-50 to-amber-50 rounded-2xl p-6 border border-rose-100 flex flex-col md:flex-row justify-between items-center gap-4 shadow-sm">
                  <div className="space-y-2">
                    <span className="inline-flex bg-amber-200 text-amber-900 px-3 py-0.5 rounded-full text-xs font-extrabold">
                      یاسای زێڕینی فێربوون
                    </span>
                    <h3 className="text-base sm:text-lg font-black text-slate-900">
                      🔰 بە گشتی بۆ ئەمەی زمانەکە بە شێوەیەکی باش بزانی دەبێت بەلایەنی کەمەوە ٢٥٠٠ وشە بزانیت 🔰
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm">
                      ئەم پلاتفۆرمە نەخشەی ڕێگا پێکدەهێنێت بە دابەشکردنی وشەکان لەسەر ٤ ئاستی جیاوازی زمانەوانی جیهانی (CEFR): ئاستی سەرەتایی (A1)، ئاستی ناوەندی نزم (A2)، ئاستی ناوەندی بەرز (B1)، و ئاستی پێشکەوتوو (B2).
                    </p>
                  </div>
                  <button
                    onClick={() => setShowAddWordModal(true)}
                    className="flex items-center gap-2 px-5 py-3 bg-amber-500 hover:bg-amber-600 text-rose-950 font-bold text-sm rounded-xl transition-colors duration-200 shadow-sm shrink-0 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    وشەیەکی نوێ زیادبکە
                  </button>
                </div>

                {/* Level Tabs Selectors */}
                <div className="grid grid-cols-4 gap-2">
                  {(['A1', 'A2', 'B1', 'B2'] as const).map((lvl) => {
                    const isSelected = selectedLevel === lvl;
                    let desc = '';
                    if (lvl === 'A1') desc = 'ئاستی یەکەم (٥٠٠ وشە)';
                    if (lvl === 'A2') desc = 'ئاستی دووەم (٦٠٠ وشە)';
                    if (lvl === 'B1') desc = 'ئاستی سێیەم (٦٠٠ وشە)';
                    if (lvl === 'B2') desc = 'ئاستی چوارەم (٦٠٠ وشە)';
                    
                    return (
                      <button
                        key={lvl}
                        onClick={() => {
                          setSelectedLevel(lvl);
                          setSelectedVocabCategory('All');
                          setCurrentCardIndex(0);
                          setIsCardFlipped(false);
                        }}
                        className={`flex flex-col items-center justify-center py-3 px-2 rounded-xl border transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? 'bg-rose-600 text-white border-rose-600 shadow-md shadow-rose-600/15'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-rose-400 hover:bg-rose-50/50'
                        }`}
                      >
                        <span className="text-xl sm:text-2xl font-black">{lvl}</span>
                        <span className={`text-xxs mt-1 text-center truncate w-full ${isSelected ? 'text-rose-100' : 'text-slate-400'}`}>
                          {desc}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Sub-Layout: Flashcards or Directory list toggles */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  
                  {/* Left panel: Flashcard deck (Gamified Active Recall) */}
                  <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-md flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1">
                          <Layers className="w-3.5 h-3.5 text-rose-500" />
                          کارتەکانی فێربوون (مەمۆری)
                        </span>
                        
                        <span className="text-xxs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full">
                          کارتەکەت وەربگێڕە
                        </span>
                      </div>

                      {filteredVocab.length > 0 ? (
                        <div className="space-y-4">
                          {/* Flashcard Body */}
                          <div 
                            onClick={() => setIsCardFlipped(!isCardFlipped)}
                            className={`min-h-[200px] flex flex-col items-center justify-center p-6 rounded-2xl border-2 border-dashed cursor-pointer transition-all duration-300 relative text-center select-none ${
                              isCardFlipped 
                                ? 'bg-amber-50/40 border-amber-300 shadow-sm' 
                                : 'bg-rose-50/10 border-slate-200 hover:bg-slate-50'
                            }`}
                          >
                            <span className="absolute top-2.5 right-3 text-xxs text-slate-400 font-bold">
                              {isCardFlipped ? 'بۆ بینینی وشە ڕووسیەکە دیسان کلیک بکە' : 'بۆ بینینی مانا کوردییەکەی کلیک بکە'}
                            </span>

                            {!isCardFlipped ? (
                              <div className="space-y-3">
                                <span className="text-xs bg-rose-100 text-rose-700 px-3 py-1 rounded-full font-bold">
                                  ڕووسی
                                </span>
                                <div className="text-3xl sm:text-4xl font-black text-rose-700 font-mono tracking-wide">
                                  {filteredVocab[currentCardIndex].russian}
                                </div>
                                <div className="text-xs text-slate-400">
                                  دەنگی کوردی: <span className="font-bold text-slate-600">{filteredVocab[currentCardIndex].phonetic}</span>
                                </div>
                              </div>
                            ) : (
                              <div className="space-y-3">
                                <span className="text-xs bg-amber-200 text-amber-900 px-3 py-1 rounded-full font-bold">
                                  کوردی
                                </span>
                                <div className="text-2xl sm:text-3xl font-black text-slate-800">
                                  {filteredVocab[currentCardIndex].translation}
                                </div>
                                <span className="inline-block text-xxs text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                                  ئاستی {filteredVocab[currentCardIndex].level} • مژار: {filteredVocab[currentCardIndex].category}
                                </span>
                              </div>
                            )}

                            {/* Voice Button floating in center */}
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                speakRussian(filteredVocab[currentCardIndex].russian);
                              }}
                              className="absolute bottom-3 left-3 p-2 bg-white hover:bg-slate-100 text-slate-700 rounded-full border border-slate-200 shadow-xxs transition-colors duration-200"
                              title="گۆکردن"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          </div>

                          {/* Deck controls */}
                          <div className="flex justify-between items-center px-2">
                            <button
                              onClick={() => {
                                setIsCardFlipped(false);
                                setCurrentCardIndex(prev => prev > 0 ? prev - 1 : filteredVocab.length - 1);
                              }}
                              className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-all duration-200 cursor-pointer"
                            >
                              <ChevronRight className="w-5 h-5" />
                            </button>

                            <span className="text-xs font-bold text-slate-500">
                              کۆمەڵەی ئاستەکە {currentCardIndex + 1} لە {filteredVocab.length} وشە
                            </span>

                            <button
                              onClick={() => {
                                setIsCardFlipped(false);
                                setCurrentCardIndex(prev => prev < filteredVocab.length - 1 ? prev + 1 : 0);
                              }}
                              className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-all duration-200 cursor-pointer"
                            >
                              <ChevronLeft className="w-5 h-5" />
                            </button>
                          </div>

                          {/* Mark learned directly from Flashcards */}
                          <div className="pt-2">
                            <button
                              onClick={() => toggleLearned(filteredVocab[currentCardIndex].id)}
                              className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-xs border transition-all duration-200 cursor-pointer ${
                                learnedWordIds.includes(filteredVocab[currentCardIndex].id)
                                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                              }`}
                            >
                              {learnedWordIds.includes(filteredVocab[currentCardIndex].id) ? (
                                <>
                                  <Check className="w-4 h-4 text-emerald-600" />
                                  لەم ئاستەدا بە سەرکەوتوویی خوێندراوە!
                                </>
                              ) : (
                                <>
                                  <CheckCircle className="w-4 h-4 text-slate-400" />
                                  من ئەم وشەیەم خوێند، زیادی بکە بۆ پێشکەوتنم
                                </>
                              )}
                            </button>
                          </div>

                        </div>
                      ) : (
                        <div className="text-center py-16 text-slate-400">
                          هیچ وشەیەک بۆ فلاشکارت نییە.
                        </div>
                      )}
                    </div>

                    {/* Fun note */}
                    <div className="mt-6 pt-4 border-t border-slate-100 text-xxs text-slate-400 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                      <span>ڕاهێنان بە فلاشکارت یارمەتیت دەدات خێراتر مانای وشە ڕووسییەکانت لەبەر بێت.</span>
                    </div>
                  </div>

                  {/* Right panel: Searchable Word list with learn indicators */}
                  <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-md space-y-4">
                    
                    {/* Filter and Search controls */}
                    <div className="flex flex-col sm:flex-row gap-3">
                      <div className="flex-1 relative">
                        <input
                          type="text"
                          placeholder="بگەرێ بۆ وشە لەم ئاستەدا..."
                          value={vocabSearch}
                          onChange={(e) => {
                            setVocabSearch(e.target.value);
                            setCurrentCardIndex(0);
                          }}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-4 pr-10 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white transition-all duration-200 text-slate-800 placeholder-slate-400 font-medium"
                        />
                        <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
                      </div>

                      <select
                        value={selectedVocabCategory}
                        onChange={(e) => {
                          setSelectedVocabCategory(e.target.value);
                          setCurrentCardIndex(0);
                        }}
                        className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-rose-500 cursor-pointer"
                      >
                        {categoriesForLevel.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat === 'All' ? 'هەموو جۆرەکان' : cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Word Table Directory */}
                    <div className="max-h-[420px] overflow-y-auto space-y-2 pr-1 border border-slate-100 rounded-xl p-1">
                      {filteredVocab.map((word, idx) => {
                        const isLearned = learnedWordIds.includes(word.id);
                        const isBookmarked = bookmarkedWordIds.includes(word.id);
                        
                        return (
                          <div 
                            key={word.id}
                            className={`flex flex-col sm:flex-row sm:items-center justify-between p-3.5 rounded-xl border transition-all duration-200 gap-3 ${
                              isLearned 
                                ? 'bg-emerald-50/30 border-emerald-100 hover:border-emerald-200' 
                                : 'bg-slate-50 border-slate-200 hover:border-rose-200'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              {/* Audio Speak */}
                              <button
                                onClick={() => speakRussian(word.russian)}
                                className="p-2 bg-white hover:bg-rose-100 text-rose-600 rounded-lg shadow-xxs transition-all duration-200 cursor-pointer"
                                title="خوێندنەوەی دەنگی"
                              >
                                <Volume2 className="w-4 h-4" />
                              </button>

                              <div>
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="text-base font-black text-slate-900 font-mono tracking-wide">
                                    {word.russian}
                                  </span>
                                  <span className="text-xxs text-slate-400 bg-white border border-slate-200 px-1.5 py-0.5 rounded font-mono">
                                    /{word.phonetic}/
                                  </span>
                                </div>
                                <div className="text-xs text-slate-500 mt-1">
                                  نموونە: <span className="font-bold text-slate-700">{word.exampleRu}</span>
                                </div>
                                <div className="text-xs text-slate-400 font-light mt-0.5">
                                  کورد مانا: {word.exampleKu}
                                </div>
                              </div>
                            </div>

                            <div className="flex justify-between sm:justify-start items-center gap-3 border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-100">
                              <div className="text-right sm:text-left">
                                <span className="bg-rose-50 text-rose-800 font-bold text-xs px-2.5 py-1 rounded-md border border-rose-100 inline-block">
                                  {word.translation}
                                </span>
                              </div>

                              <div className="flex gap-1">
                                {/* Bookmark */}
                                <button
                                  onClick={() => toggleBookmark(word.id)}
                                  className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                                    isBookmarked 
                                      ? 'bg-amber-100 border-amber-300 text-amber-700' 
                                      : 'bg-white border-slate-200 text-slate-400 hover:text-amber-500'
                                  }`}
                                  title="نیشانەکردن"
                                >
                                  <Bookmark className="w-4 h-4" />
                                </button>

                                {/* Learned Checkbox */}
                                <button
                                  onClick={() => toggleLearned(word.id)}
                                  className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                                    isLearned 
                                      ? 'bg-emerald-500 border-emerald-500 text-white' 
                                      : 'bg-white border-slate-200 text-slate-400 hover:text-emerald-500'
                                  }`}
                                  title={isLearned ? "لابردن لە فێربووەکان" : "نیشانەکردن وەک خوێندراو"}
                                >
                                  <Check className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}

                      {filteredVocab.length === 0 && (
                        <div className="text-center py-16 text-slate-400 text-sm">
                          هیچ وشەیەک بەو زانیارییانەوە نەدۆزرایەوە.
                        </div>
                      )}
                    </div>

                  </div>

                </div>

              </div>
            )}

            {/* --- SUBTAB 2.5: INTERACTIVE QUIZ --- */}
            {subTab === 'interactive-quiz' && (
              <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-md max-w-2xl mx-auto space-y-6">
                
                {/* Intro Screen */}
                {!quizStarted && (
                  <div className="text-center py-8 space-y-6">
                    <div className="w-20 h-20 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                      <Award className="w-10 h-10 animate-bounce text-amber-500" />
                    </div>
                    
                    <div className="space-y-2">
                      <h3 className="text-2xl font-black text-slate-900">سەنتەری تاقیکردنەوەی زمان</h3>
                      <p className="text-slate-500 text-sm max-w-md mx-auto leading-relaxed">
                        لێرەدا دەتوانیت توانای خۆت بسەلمێنیت! تاقیکردنەوەیەکی کورت لە ٥ پرسیار لەسەر مانا و گۆکردنی وشەکان ئەنجام بدە و نمرەکەت وەربگرە.
                      </p>
                    </div>

                    <div className="space-y-3">
                      <span className="text-xs font-black text-slate-400 block uppercase tracking-wider">ئاستی تاقیکردنەوە دیاری بکە:</span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 max-w-md mx-auto">
                        {(['A1', 'A2', 'B1', 'B2'] as const).map((lvl) => (
                          <button
                            key={lvl}
                            onClick={() => startQuiz(lvl)}
                            className="bg-slate-50 hover:bg-rose-50 hover:border-rose-400 border border-slate-200 rounded-xl py-3 font-bold text-sm text-slate-800 hover:text-rose-800 transition-all duration-200 cursor-pointer"
                          >
                            ئاستی {lvl}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Active Quiz Screen */}
                {quizStarted && !isQuizFinished && (
                  <div className="space-y-6">
                    
                    {/* Quiz Progress header */}
                    <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                      <div>
                        <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full">
                          ئاستی {quizLevel}
                        </span>
                        <h4 className="text-sm text-slate-400 mt-1">پرسیاری {currentQuestionIndex + 1} لە {quizQuestions.length}</h4>
                      </div>
                      <div className="text-left">
                        <span className="text-xs text-slate-400">نمرەی ئێستا: </span>
                        <span className="font-extrabold text-slate-800">{quizScore}</span>
                      </div>
                    </div>

                    {/* Question Word block */}
                    <div className="bg-rose-50/40 rounded-2xl p-6 border border-rose-100 text-center space-y-4">
                      <span className="text-xs text-slate-400 font-bold block uppercase tracking-widest">واتای دروستی ئەم وشەیە چییە؟</span>
                      
                      <div className="text-4xl font-black text-rose-700 font-mono tracking-wide flex items-center justify-center gap-3">
                        {quizQuestions[currentQuestionIndex].word.russian}
                        <button
                          onClick={() => speakRussian(quizQuestions[currentQuestionIndex].word.russian)}
                          className="p-1.5 bg-white text-slate-700 hover:text-rose-600 rounded-full border border-slate-200 shadow-xxs transition-colors cursor-pointer"
                        >
                          <Volume2 className="w-4.5 h-4.5" />
                        </button>
                      </div>

                      <div className="text-xs text-slate-500">
                        دەنگی خوێندنەوە: <span className="font-bold">/{quizQuestions[currentQuestionIndex].word.phonetic}/</span>
                      </div>
                    </div>

                    {/* Answer Options list */}
                    <div className="space-y-2">
                      {quizQuestions[currentQuestionIndex].options.map((option, idx) => {
                        const isSelected = selectedAnswerIndex === idx;
                        const isCorrect = idx === quizQuestions[currentQuestionIndex].correctIndex;
                        
                        let optionStyle = 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800';
                        if (isSelected && !isAnswerSubmitted) {
                          optionStyle = 'bg-rose-50 border-rose-500 text-rose-800 ring-2 ring-rose-500/10';
                        } else if (isAnswerSubmitted) {
                          if (isCorrect) {
                            optionStyle = 'bg-emerald-50 border-emerald-500 text-emerald-800 ring-2 ring-emerald-500/10 font-bold';
                          } else if (isSelected) {
                            optionStyle = 'bg-rose-50 border-rose-500 text-rose-800 font-bold';
                          } else {
                            optionStyle = 'opacity-50 bg-slate-50 border-slate-200';
                          }
                        }

                        return (
                          <button
                            key={idx}
                            disabled={isAnswerSubmitted}
                            onClick={() => setSelectedAnswerIndex(idx)}
                            className={`w-full p-4 rounded-xl border text-right text-sm transition-all duration-200 flex items-center justify-between cursor-pointer ${optionStyle}`}
                          >
                            <span>{option}</span>
                            
                            {isAnswerSubmitted && isCorrect && (
                              <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Actions button */}
                    <div className="pt-4 border-t border-slate-100 flex justify-between gap-3">
                      <button
                        onClick={() => {
                          setQuizStarted(false);
                          setIsQuizFinished(false);
                        }}
                        className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors cursor-pointer"
                      >
                        وەستان و دەرچوون
                      </button>

                      {!isAnswerSubmitted ? (
                        <button
                          onClick={submitAnswer}
                          disabled={selectedAnswerIndex === null}
                          className="px-6 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm rounded-xl transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                        >
                          پەسەندکردنی وەڵام
                        </button>
                      ) : (
                        <button
                          onClick={nextQuestion}
                          className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-rose-950 font-bold text-xs sm:text-sm rounded-xl transition-all duration-200 shadow-sm cursor-pointer"
                        >
                          {currentQuestionIndex + 1 === quizQuestions.length ? 'بینینی ئەنجامەکان' : 'پرسیاری دواتر'}
                        </button>
                      )}
                    </div>

                  </div>
                )}

                {/* Finished Screen */}
                {isQuizFinished && (
                  <div className="text-center py-8 space-y-6">
                    <div className="w-24 h-24 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center mx-auto shadow-sm">
                      <Award className="w-12 h-12" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-2xl font-black text-slate-900">کۆتایی تاقیکردنەوەکە!</h3>
                      <p className="text-slate-500 text-sm">ئەنجامەکەت بە سەرکەوتوویی کۆکرایەوە لە ئاستی {quizLevel}</p>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 max-w-xs mx-auto space-y-2">
                      <div className="text-xs text-slate-400 uppercase tracking-widest font-bold">وەڵامی دروست</div>
                      <div className="text-4xl font-black text-slate-900">
                        {quizScore} <span className="text-lg text-slate-400 font-normal">لە کۆی {quizQuestions.length}</span>
                      </div>
                      <div className="text-xs text-slate-500 font-medium pt-1">
                        {quizScore === quizQuestions.length ? '🌟 نایابە! تۆ هەموو وەڵامەکانت ڕاست بوو.' : '👍 زۆر باشە! بەردەوام بە لە ڕاهێنانکردن.'}
                      </div>
                    </div>

                    <div className="flex justify-center gap-3">
                      <button
                        onClick={() => startQuiz(quizLevel)}
                        className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm rounded-xl transition-all duration-200 shadow-sm cursor-pointer"
                      >
                        دووبارە تاقیکردنەوە
                      </button>
                      <button
                        onClick={() => setQuizStarted(false)}
                        className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm rounded-xl transition-all duration-200 cursor-pointer"
                      >
                        گەڕانەوە بۆ لای لیستی وشەکان
                      </button>
                    </div>

                  </div>
                )}

              </div>
            )}

          </div>
        )}

      </main>

      {/* FOOTER SECTION PRESERVING CORE INSTRUCTIONS FOR "MUHAMAD MAZHAR" */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-4 border-t border-slate-800">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="text-center md:text-right space-y-2">
            <div className="flex items-center justify-center md:justify-start gap-2 text-white font-bold text-lg">
              <span className="p-1 bg-rose-600 rounded">🇷🇺</span>
              <span>ڕووسیا: زانیاری و فێربوونی زمانی ڕووسی</span>
            </div>
            <p className="text-slate-500 text-xs max-w-sm">
              پرۆژەیەکی پێشەنگ و ڕوونبیرییە کە زانیاری دەوڵەمەند دەربارەی دانیشتووان، جوگرافیا، کلتوور، و سوپای ڕووسیا نیشان دەدات لەگەڵ ئامرازی بەهێز بۆ لەبەرکردنی ٢٥٠٠ وشەی سەرەکی زمانەکە.
            </p>
          </div>

          {/* Core instruction display creator (MUST NOT BE REMOVED/CHANGED) */}
          <div className="bg-slate-950 border border-slate-800 p-5 rounded-2xl flex flex-col items-center text-center gap-2 min-w-[240px]">
            <span className="text-[10px] text-slate-500 tracking-widest uppercase font-bold">بەرپرسی دروستکردن و دیزاین</span>
            
            <div className="flex items-center gap-1.5 text-amber-400 font-black text-sm tracking-wide">
              <Award className="w-4 h-4" />
              <span>MUHAMAD MAZHAR</span>
            </div>
            
            <span className="text-[11px] text-slate-400 font-semibold bg-rose-950/40 border border-rose-900/30 px-3 py-0.5 rounded-full mt-1">
              دروستکەر MUHAMAD MAZHAR
            </span>
          </div>

        </div>

        <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-slate-800 text-center text-slate-600 text-xxs">
          © 2026 هەموو مافەکان پارێزراون بۆ بەرنامەی فێربوونی زمانی ڕووسی بە کوردی. پەرەپێدراوە بۆ خزمەتگوزاری ناوخۆیی.
        </div>
      </footer>

      {/* ADD CUSTOM WORD MODAL */}
      {showAddWordModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 max-w-md w-full shadow-2xl space-y-4">
            
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-lg font-black text-slate-900">زیادکردنی وشەیەکی نوێ بۆ ڕاهێنان</h3>
              <button 
                onClick={() => setShowAddWordModal(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold cursor-pointer"
              >
                داخستن
              </button>
            </div>

            <form onSubmit={handleAddCustomWord} className="space-y-4">
              
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 block">وشەکە بە زمانی ڕووسی (Cyrillic)</label>
                <input
                  type="text"
                  required
                  placeholder="بۆ نموونە: Солнце"
                  value={newWordRu}
                  onChange={(e) => setNewWordRu(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 font-mono tracking-wide"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 block">واتاکەی بە زمانی کوردی</label>
                <input
                  type="text"
                  required
                  placeholder="بۆ نموونە: خۆر"
                  value={newWordKu}
                  onChange={(e) => setNewWordKu(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 block">گۆکردنی بە پیتەکانی کوردی (فۆنێتیک)</label>
                <input
                  type="text"
                  required
                  placeholder="بۆ نموونە: سۆنتسێ"
                  value={newWordPhonetic}
                  onChange={(e) => setNewWordPhonetic(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 block">ئاستی زمانی</label>
                  <select
                    value={newWordLevel}
                    onChange={(e) => setNewWordLevel(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-rose-500"
                  >
                    <option value="A1">A1 (سەرەتایی)</option>
                    <option value="A2">A2 (ناوەندی نزم)</option>
                    <option value="B1">B1 (ناوەندی بەرز)</option>
                    <option value="B2">B2 (پێشکەوتوو)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 block">جۆر/مژاری وشەکە</label>
                  <input
                    type="text"
                    placeholder="بۆ نموونە: سروشت"
                    value={newWordCategory}
                    onChange={(e) => setNewWordCategory(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddWordModal(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl"
                >
                  پاشگەزبوونەوە
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl"
                >
                  زیادکردن و خەزنکردن
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
