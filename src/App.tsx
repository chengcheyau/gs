import React, { useState } from 'react';
import { Moon3DScene } from './components/Moon3DScene';
import { ConceptExploration } from './components/ConceptExploration';
import { GamesHub } from './components/GamesHub';
import { CheatSheet } from './components/CheatSheet';
import { MoonPhase, ViewTab } from './types';
import { MOON_PHASES } from './data/moonPhases';
import {
  Globe2,
  BookOpen,
  Gamepad2,
  BookMarked,
  Sparkles,
  Sun,
  Moon,
  Info,
  GraduationCap
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ViewTab>('model3d');
  const [currentDay, setCurrentDay] = useState<number>(1);

  const handleSelectPhase = (phase: MoonPhase) => {
    const day = (phase.lunarDayRange[0] + phase.lunarDayRange[1]) / 2;
    setCurrentDay(day);
    setActiveTab('model3d');
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 flex flex-col font-sans selection:bg-yellow-400 selection:text-slate-950">
      {/* Top Main Navigation Bar */}
      <header className="h-16 px-4 sm:px-8 flex items-center justify-between bg-slate-900/60 backdrop-blur-md border-b border-slate-800 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between">
          {/* Logo & Curriculum Header */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center shadow-[0_0_15px_rgba(250,204,21,0.5)] shrink-0">
              <div className="w-6 h-6 border-4 border-slate-900 rounded-full border-t-transparent animate-spin-slow"></div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-bold tracking-tight text-white">
                  小學五年級科學：<span className="text-yellow-400 font-extrabold">月相變化</span>
                </h1>
                <span className="hidden sm:inline-flex text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-yellow-500/20 text-yellow-300 border border-yellow-500/40 uppercase tracking-wider">
                  3D 互動探索
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden md:block">
                日地月運行公轉模型・概念微課堂・趣味闖關遊戲
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center gap-1.5 sm:gap-2.5">
            <button
              id="tab-btn-model3d"
              onClick={() => setActiveTab('model3d')}
              className={`px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-all ${
                activeTab === 'model3d'
                  ? 'bg-yellow-400 text-slate-950 font-bold shadow-[0_0_15px_rgba(250,204,21,0.4)] scale-[1.02]'
                  : 'bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-300 hover:text-white'
              }`}
            >
              <Globe2 className="w-4 h-4" />
              <span>3D 模擬視角</span>
            </button>

            <button
              id="tab-btn-concept"
              onClick={() => setActiveTab('concept')}
              className={`px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-all ${
                activeTab === 'concept'
                  ? 'bg-yellow-400 text-slate-950 font-bold shadow-[0_0_15px_rgba(250,204,21,0.4)] scale-[1.02]'
                  : 'bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-300 hover:text-white'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>課程精華</span>
            </button>

            <button
              id="tab-btn-games"
              onClick={() => setActiveTab('games')}
              className={`px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-all ${
                activeTab === 'games'
                  ? 'bg-blue-600 hover:bg-blue-500 border border-blue-400 text-white font-bold shadow-lg shadow-blue-900/30 scale-[1.02]'
                  : 'bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-300 hover:text-white'
              }`}
            >
              <Gamepad2 className="w-4 h-4" />
              <span className="flex items-center gap-1.5">
                <span>遊戲挑戰</span>
                <span className="w-2 h-2 rounded-full bg-yellow-400 animate-ping"></span>
              </span>
            </button>

            <button
              id="tab-btn-cheatsheet"
              onClick={() => setActiveTab('cheatsheet')}
              className={`px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-all ${
                activeTab === 'cheatsheet'
                  ? 'bg-yellow-400 text-slate-950 font-bold shadow-[0_0_15px_rgba(250,204,21,0.4)] scale-[1.02]'
                  : 'bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-300 hover:text-white'
              }`}
            >
              <BookMarked className="w-4 h-4" />
              <span className="hidden sm:inline">溫習秘笈</span>
              <span className="sm:hidden">秘笈</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative overflow-x-hidden">
        {activeTab === 'model3d' && (
          <div className="flex-1 w-full min-h-[calc(100vh-64px)] flex flex-col">
            <Moon3DScene
              currentDay={currentDay}
              onDayChange={setCurrentDay}
              onPhaseSelect={handleSelectPhase}
            />
          </div>
        )}

        {activeTab === 'concept' && (
          <div className="py-6">
            <ConceptExploration onSelectPhaseForModel={handleSelectPhase} />
          </div>
        )}

        {activeTab === 'games' && (
          <div className="py-6">
            <GamesHub onJumpToModelPhase={handleSelectPhase} />
          </div>
        )}

        {activeTab === 'cheatsheet' && (
          <div className="py-6">
            <CheatSheet onSelectPhase={handleSelectPhase} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-950/90 border-t border-slate-800/80 py-3.5 px-6 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>香港教育局小學五年級小學科學科課程配套教材 ✦「月相的成因與規律」</span>
          <span className="text-yellow-400/90 font-medium">✨ 太陽・地球・月球 3D 立體互動教學空間</span>
        </div>
      </footer>
    </div>
  );
}
