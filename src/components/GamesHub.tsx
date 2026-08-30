import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { MOON_PHASES } from '../data/moonPhases';
import { QUIZ_QUESTIONS, FESTIVAL_QUESTIONS } from '../data/gamesData';
import { MoonPhase, GameMode } from '../types';
import {
  Trophy,
  Gamepad2,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Sparkles,
  Award,
  Clock,
  Compass,
  Calendar,
  Layers,
  ArrowRight,
  Sun,
  Star
} from 'lucide-react';

interface GamesHubProps {
  onJumpToModelPhase?: (phase: MoonPhase) => void;
}

export const GamesHub: React.FC<GamesHubProps> = ({ onJumpToModelPhase }) => {
  const [activeGame, setActiveGame] = useState<GameMode>('orbit_position');

  // ----------------------------------------------------
  // GAME 1: ORBIT POSITION MASTER (太空公轉軌道定位師)
  // ----------------------------------------------------
  const [orbitQuestionIndex, setOrbitQuestionIndex] = useState<number>(0);
  const [orbitScore, setOrbitScore] = useState<number>(0);
  const [orbitSelectedNode, setOrbitSelectedNode] = useState<number | null>(null);
  const [orbitAnswerSubmitted, setOrbitAnswerSubmitted] = useState<boolean>(false);
  const [orbitGameOver, setOrbitGameOver] = useState<boolean>(false);

  // Shuffle 8 phases for orbit game
  const [orbitPhasesPool, setOrbitPhasesPool] = useState<MoonPhase[]>(() =>
    [...MOON_PHASES].sort(() => Math.random() - 0.5)
  );

  const currentOrbitTarget = orbitPhasesPool[orbitQuestionIndex] || MOON_PHASES[0];

  const handleOrbitNodeClick = (nodeId: number) => {
    if (orbitAnswerSubmitted) return;
    setOrbitSelectedNode(nodeId);
  };

  const handleOrbitSubmit = () => {
    if (orbitSelectedNode === null) return;
    setOrbitAnswerSubmitted(true);
    const isCorrect = orbitSelectedNode === currentOrbitTarget.id;
    if (isCorrect) {
      setOrbitScore((s) => s + 10);
      try {
        confetti({ particleCount: 40, spread: 60, origin: { y: 0.6 } });
      } catch (e) {
        // Safe fallback
      }
    }
  };

  const handleNextOrbitQuestion = () => {
    if (orbitQuestionIndex + 1 < orbitPhasesPool.length) {
      setOrbitQuestionIndex((i) => i + 1);
      setOrbitSelectedNode(null);
      setOrbitAnswerSubmitted(false);
    } else {
      setOrbitGameOver(true);
      try {
        confetti({ particleCount: 100, spread: 80 });
      } catch (e) {}
    }
  };

  const resetOrbitGame = () => {
    setOrbitPhasesPool([...MOON_PHASES].sort(() => Math.random() - 0.5));
    setOrbitQuestionIndex(0);
    setOrbitScore(0);
    setOrbitSelectedNode(null);
    setOrbitAnswerSubmitted(false);
    setOrbitGameOver(false);
  };

  // ----------------------------------------------------
  // GAME 2: PHASE MATCHING (月相配對連連看)
  // ----------------------------------------------------
  interface MatchingCard {
    cardId: string;
    phaseId: number;
    text: string;
    type: 'name' | 'feature';
    matched: boolean;
  }

  const [matchingCards, setMatchingCards] = useState<MatchingCard[]>([]);
  const [firstSelectedCard, setFirstSelectedCard] = useState<MatchingCard | null>(null);
  const [matchingScore, setMatchingScore] = useState<number>(0);
  const [matchingCompleted, setMatchingCompleted] = useState<boolean>(false);

  const initMatchingGame = () => {
    const subset = MOON_PHASES.slice(0, 6); // 6 phases for clean grid
    const cards: MatchingCard[] = [];
    subset.forEach((p) => {
      cards.push({
        cardId: `name-${p.id}`,
        phaseId: p.id,
        text: `${p.name} (${p.lunarDayText})`,
        type: 'name',
        matched: false
      });
      cards.push({
        cardId: `feat-${p.id}`,
        phaseId: p.id,
        text: p.illuminatedSide,
        type: 'feature',
        matched: false
      });
    });
    setMatchingCards(cards.sort(() => Math.random() - 0.5));
    setFirstSelectedCard(null);
    setMatchingScore(0);
    setMatchingCompleted(false);
  };

  useEffect(() => {
    if (activeGame === 'matching' && matchingCards.length === 0) {
      initMatchingGame();
    }
  }, [activeGame]);

  const handleCardClick = (card: MatchingCard) => {
    if (card.matched) return;
    if (!firstSelectedCard) {
      setFirstSelectedCard(card);
      return;
    }
    if (firstSelectedCard.cardId === card.cardId) {
      setFirstSelectedCard(null);
      return;
    }

    // Check if match
    if (firstSelectedCard.phaseId === card.phaseId && firstSelectedCard.type !== card.type) {
      // Match!
      setMatchingCards((prev) =>
        prev.map((c) =>
          c.phaseId === card.phaseId ? { ...c, matched: true } : c
        )
      );
      setMatchingScore((s) => s + 15);
      setFirstSelectedCard(null);

      // Check all matched
      const unmatchedRemaining = matchingCards.filter(
        (c) => !c.matched && c.cardId !== card.cardId && c.cardId !== firstSelectedCard.cardId
      );
      if (unmatchedRemaining.length === 0) {
        setMatchingCompleted(true);
        try {
          confetti({ particleCount: 80, spread: 70 });
        } catch (e) {}
      }
    } else {
      // Mismatch
      setTimeout(() => {
        setFirstSelectedCard(null);
      }, 500);
    }
  };

  // ----------------------------------------------------
  // GAME 3: LUNAR FESTIVALS QUEST (傳統節日尋月記)
  // ----------------------------------------------------
  const [festivalIndex, setFestivalIndex] = useState<number>(0);
  const [festivalScore, setFestivalScore] = useState<number>(0);
  const [selectedFestivalPhaseId, setSelectedFestivalPhaseId] = useState<number | null>(null);
  const [festivalSubmitted, setFestivalSubmitted] = useState<boolean>(false);
  const [festivalGameOver, setFestivalGameOver] = useState<boolean>(false);

  const currentFestival = FESTIVAL_QUESTIONS[festivalIndex] || FESTIVAL_QUESTIONS[0];

  const handleFestivalPhaseSelect = (phaseId: number) => {
    if (festivalSubmitted) return;
    setSelectedFestivalPhaseId(phaseId);
  };

  const handleFestivalSubmit = () => {
    if (selectedFestivalPhaseId === null) return;
    setFestivalSubmitted(true);
    if (selectedFestivalPhaseId === currentFestival.correctPhaseId) {
      setFestivalScore((s) => s + 15);
      try {
        confetti({ particleCount: 40, spread: 60 });
      } catch (e) {}
    }
  };

  const handleNextFestival = () => {
    if (festivalIndex + 1 < FESTIVAL_QUESTIONS.length) {
      setFestivalIndex((i) => i + 1);
      setSelectedFestivalPhaseId(null);
      setFestivalSubmitted(false);
    } else {
      setFestivalGameOver(true);
      try {
        confetti({ particleCount: 100, spread: 80 });
      } catch (e) {}
    }
  };

  const resetFestivalGame = () => {
    setFestivalIndex(0);
    setFestivalScore(0);
    setSelectedFestivalPhaseId(null);
    setFestivalSubmitted(false);
    setFestivalGameOver(false);
  };

  // ----------------------------------------------------
  // GAME 4: P.5 SCIENCE MASTER QUIZ (五年級科學闖關測驗)
  // ----------------------------------------------------
  const [quizIndex, setQuizIndex] = useState<number>(0);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  const currentQuizQ = QUIZ_QUESTIONS[quizIndex] || QUIZ_QUESTIONS[0];

  const handleQuizOptionClick = (optIdx: number) => {
    if (quizSubmitted) return;
    setSelectedQuizOption(optIdx);
  };

  const handleQuizSubmit = () => {
    if (selectedQuizOption === null) return;
    setQuizSubmitted(true);
    if (selectedQuizOption === currentQuizQ.correctAnswer) {
      setQuizScore((s) => s + 10);
      try {
        confetti({ particleCount: 30, spread: 50 });
      } catch (e) {}
    }
  };

  const handleNextQuizQ = () => {
    if (quizIndex + 1 < QUIZ_QUESTIONS.length) {
      setQuizIndex((i) => i + 1);
      setSelectedQuizOption(null);
      setQuizSubmitted(false);
    } else {
      setQuizFinished(true);
      try {
        confetti({ particleCount: 120, spread: 90 });
      } catch (e) {}
    }
  };

  const resetQuiz = () => {
    setQuizIndex(0);
    setQuizScore(0);
    setSelectedQuizOption(null);
    setQuizSubmitted(false);
    setQuizFinished(false);
  };

  return (
    <div id="games-hub-view" className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-[#0a0f1e] to-[#1e1b4b] border border-slate-700 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-wrap items-center justify-between gap-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/20 border border-yellow-500/40 text-yellow-400 text-xs font-bold uppercase tracking-wider">
            <Gamepad2 className="w-3.5 h-3.5" />
            <span>香港小學五年級科學科・趣味遊戲闖關區</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            月相挑戰遊樂場 (4 大主題遊戲)
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm max-w-2xl">
            透過軌道空間定位、特徵配對、中華節日尋月與常識闖關題，邊玩邊學鞏固科學知識！
          </p>
        </div>
      </div>

      {/* Game Mode Navigation Tabs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
        <button
          id="btn-game-orbit"
          onClick={() => setActiveGame('orbit_position')}
          className={`p-3.5 rounded-2xl border text-left transition-all flex items-center gap-3 ${
            activeGame === 'orbit_position'
              ? 'bg-yellow-400 text-slate-950 font-black border-yellow-300 shadow-lg shadow-yellow-500/25'
              : 'bg-slate-900/60 text-slate-300 border-slate-800 hover:bg-slate-800/80 hover:text-white'
          }`}
        >
          <Compass className="w-5 h-5 shrink-0" />
          <div className="text-xs">
            <div className="font-black text-sm">遊戲 1：軌道定位師</div>
            <div className={`text-[11px] opacity-80`}>根據月相找太空位置</div>
          </div>
        </button>

        <button
          id="btn-game-matching"
          onClick={() => setActiveGame('matching')}
          className={`p-3.5 rounded-2xl border text-left transition-all flex items-center gap-3 ${
            activeGame === 'matching'
              ? 'bg-yellow-400 text-slate-950 font-black border-yellow-300 shadow-lg shadow-yellow-500/25'
              : 'bg-slate-900/60 text-slate-300 border-slate-800 hover:bg-slate-800/80 hover:text-white'
          }`}
        >
          <Layers className="w-5 h-5 shrink-0" />
          <div className="text-xs">
            <div className="font-black text-sm">遊戲 2：月相配對卡</div>
            <div className={`text-[11px] opacity-80`}>名稱、日期與亮面連線</div>
          </div>
        </button>

        <button
          id="btn-game-festivals"
          onClick={() => setActiveGame('festivals')}
          className={`p-3.5 rounded-2xl border text-left transition-all flex items-center gap-3 ${
            activeGame === 'festivals'
              ? 'bg-yellow-400 text-slate-950 font-black border-yellow-300 shadow-lg shadow-yellow-500/25'
              : 'bg-slate-900/60 text-slate-300 border-slate-800 hover:bg-slate-800/80 hover:text-white'
          }`}
        >
          <Calendar className="w-5 h-5 shrink-0" />
          <div className="text-xs">
            <div className="font-black text-sm">遊戲 3：節日尋月記</div>
            <div className={`text-[11px] opacity-80`}>中秋/元宵/端午月相</div>
          </div>
        </button>

        <button
          id="btn-game-quiz"
          onClick={() => setActiveGame('quiz')}
          className={`p-3.5 rounded-2xl border text-left transition-all flex items-center gap-3 ${
            activeGame === 'quiz'
              ? 'bg-yellow-400 text-slate-950 font-black border-yellow-300 shadow-lg shadow-yellow-500/25'
              : 'bg-slate-900/60 text-slate-300 border-slate-800 hover:bg-slate-800/80 hover:text-white'
          }`}
        >
          <Award className="w-5 h-5 shrink-0" />
          <div className="text-xs">
            <div className="font-black text-sm">遊戲 4：科學小達人</div>
            <div className={`text-[11px] opacity-80`}>10題五年級常考題庫</div>
          </div>
        </button>
      </div>

      {/* ======================================================= */}
      {/* GAME 1: ORBIT POSITION MASTER (太空軌道位置定位師) */}
      {/* ======================================================= */}
      {activeGame === 'orbit_position' && (
        <div id="game-orbit-container" className="bg-slate-900/60 backdrop-blur-md border border-slate-700 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between border-b border-slate-800 pb-4 gap-3">
            <div>
              <h2 className="text-xl font-black text-white flex items-center gap-2">
                <Compass className="w-5 h-5 text-yellow-400" />
                <span>遊戲 1：太空公轉軌道定位師</span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                題目給出地球上看到的月相，請在右方的公轉軌道圖中，點選月球所在的 1~8 號軌道位置！
              </p>
            </div>
            <div className="flex items-center gap-3 bg-slate-950 px-4 py-2 rounded-2xl border border-slate-800">
              <div className="text-xs text-slate-400">當前得分：</div>
              <div className="font-mono font-black text-yellow-400 text-lg">{orbitScore} 分</div>
              <div className="text-xs text-slate-400 ml-2">進度：{orbitQuestionIndex + 1} / {orbitPhasesPool.length}</div>
            </div>
          </div>

          {!orbitGameOver ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Left Column: Target Moon Phase Clue */}
              <div className="lg:col-span-5 flex flex-col gap-4 bg-slate-950/80 p-5 rounded-2xl border border-slate-800">
                <div className="text-xs text-yellow-400 font-bold uppercase tracking-wider">目標題目線索</div>
                <div className="space-y-2">
                  <div className="text-lg font-black text-white">請找出：【{currentOrbitTarget.name}】的軌道位置</div>
                  <div className="text-xs text-slate-300">出現時間：{currentOrbitTarget.lunarDayText}</div>
                  <div className="text-xs text-slate-400 leading-relaxed">
                    地球視角特徵：<span className="text-yellow-300 font-medium">{currentOrbitTarget.illuminatedSide}</span>
                  </div>
                </div>

                {/* Simulated Target Night Sky Preview */}
                <div className="w-full aspect-video rounded-2xl bg-[#020617] border border-slate-800 p-4 flex flex-col items-center justify-center relative overflow-hidden">
                  <div className="text-[11px] text-slate-400 absolute top-2 left-3">地球上看到的夜空形狀：</div>
                  <div className="text-3xl font-bold text-yellow-300 my-2">
                    {currentOrbitTarget.id === 1 && '🌑 (漆黑無光)'}
                    {currentOrbitTarget.id === 2 && '🌒 (右側一彎細眉)'}
                    {currentOrbitTarget.id === 3 && '🌓 (右半邊發亮 D形)'}
                    {currentOrbitTarget.id === 4 && '🌔 (右大半邊發亮)'}
                    {currentOrbitTarget.id === 5 && '🌕 (圓滿發光)'}
                    {currentOrbitTarget.id === 6 && '🌖 (左大半邊發亮)'}
                    {currentOrbitTarget.id === 7 && '🌗 (左半邊發亮 C形)'}
                    {currentOrbitTarget.id === 8 && '🌘 (左側一彎細眉)'}
                  </div>
                  <div className="text-xs text-yellow-400/90 font-medium">{currentOrbitTarget.mnemonic}</div>
                </div>

                {orbitAnswerSubmitted && (
                  <div
                    className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
                      orbitSelectedNode === currentOrbitTarget.id
                        ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-200'
                        : 'bg-rose-950/40 border-rose-500/50 text-rose-200'
                    }`}
                  >
                    <div className="font-bold mb-1 flex items-center gap-1.5">
                      {orbitSelectedNode === currentOrbitTarget.id ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          <span>答對了！太棒了！ (+10分)</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4 text-rose-400" />
                          <span>答錯了，正確軌道位置是【{currentOrbitTarget.id} 號位置】</span>
                        </>
                      )}
                    </div>
                    <p>{currentOrbitTarget.scienceDetails}</p>
                  </div>
                )}

                <div className="flex items-center gap-3 pt-2">
                  {!orbitAnswerSubmitted ? (
                    <button
                      id="btn-submit-orbit"
                      disabled={orbitSelectedNode === null}
                      onClick={handleOrbitSubmit}
                      className="w-full py-3 rounded-2xl bg-yellow-400 text-slate-950 font-black text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-yellow-300 transition shadow-lg shadow-yellow-500/20"
                    >
                      確認提交答案
                    </button>
                  ) : (
                    <button
                      id="btn-next-orbit"
                      onClick={handleNextOrbitQuestion}
                      className="w-full py-3 rounded-2xl bg-blue-500 text-white font-bold text-sm hover:bg-blue-400 transition shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2"
                    >
                      <span>下一題</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Right Column: Interactive 2D/3D Space Orbit Diagram with 8 Nodes */}
              <div className="lg:col-span-7 flex flex-col items-center bg-slate-950/60 p-4 sm:p-6 rounded-2xl border border-slate-800 relative">
                <div className="text-xs text-slate-400 mb-2 flex items-center justify-between w-full">
                  <span>太空中 North Pole 俯瞰圖（太陽光由右方直射 ☀️）</span>
                  <span className="text-yellow-400 font-semibold">點擊數字選擇軌道位置</span>
                </div>

                {/* SVG Space Orbit Interactive Graph */}
                <div className="w-full max-w-[420px] aspect-square relative flex items-center justify-center">
                  <svg viewBox="0 0 400 400" className="w-full h-full">
                    <defs>
                      <radialGradient id="orbitEarthGrad" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#38bdf8" />
                        <stop offset="80%" stopColor="#0284c7" />
                        <stop offset="100%" stopColor="#0f172a" />
                      </radialGradient>
                    </defs>

                    {/* Orbit dashed circle */}
                    <circle
                      cx="200"
                      cy="200"
                      r="140"
                      fill="none"
                      stroke="#facc15"
                      strokeWidth="2"
                      strokeDasharray="6 4"
                      opacity="0.6"
                    />

                    {/* Sunlight beam arrows on right side */}
                    <g opacity="0.8">
                      <line x1="380" y1="120" x2="330" y2="120" stroke="#facc15" strokeWidth="2" />
                      <line x1="380" y1="200" x2="330" y2="200" stroke="#facc15" strokeWidth="2" />
                      <line x1="380" y1="280" x2="330" y2="280" stroke="#facc15" strokeWidth="2" />
                      <text x="345" y="100" fill="#facc15" fontSize="10" fontWeight="bold">太陽光 ☀️</text>
                    </g>

                    {/* Earth at center */}
                    <circle cx="200" cy="200" r="32" fill="url(#orbitEarthGrad)" />
                    {/* Earth dark half (facing left away from sun) */}
                    <path d="M 200 168 A 32 32 0 0 0 200 232 Z" fill="#0f172a" opacity="0.9" />
                    <text x="200" y="204" fill="#ffffff" fontSize="11" fontWeight="bold" textAnchor="middle">地球</text>

                    {/* 8 Orbit Position Nodes */}
                    {MOON_PHASES.map((phase) => {
                      const angleRad = (phase.orbitalAngle * Math.PI) / 180;
                      const nx = 200 + 140 * Math.cos(angleRad);
                      const ny = 200 - 140 * Math.sin(angleRad);

                      const isSelected = orbitSelectedNode === phase.id;
                      const isCorrectNode = phase.id === currentOrbitTarget.id;

                      let fillColor = '#1e293b';
                      let strokeColor = '#64748b';

                      if (isSelected) {
                        fillColor = '#facc15';
                        strokeColor = '#ffffff';
                      }

                      if (orbitAnswerSubmitted) {
                        if (isCorrectNode) {
                          fillColor = '#22c55e';
                          strokeColor = '#86efac';
                        } else if (isSelected && !isCorrectNode) {
                          fillColor = '#ef4444';
                          strokeColor = '#fca5a5';
                        }
                      }

                      return (
                        <g
                          key={phase.id}
                          className="cursor-pointer transition-all transform hover:scale-110"
                          onClick={() => handleOrbitNodeClick(phase.id)}
                        >
                          {/* Node circle */}
                          <circle
                            cx={nx}
                            cy={ny}
                            r="18"
                            fill={fillColor}
                            stroke={strokeColor}
                            strokeWidth={isSelected || isCorrectNode ? '3' : '1.5'}
                          />
                          {/* Half moon lighting in space (right half always lit by sun) */}
                          <path
                            d={`M ${nx} ${ny - 18} A 18 18 0 0 1 ${nx} ${ny + 18} Z`}
                            fill="#fef08a"
                            opacity="0.4"
                          />
                          {/* Number text */}
                          <text
                            x={nx}
                            y={ny + 5}
                            fill={isSelected || (orbitAnswerSubmitted && isCorrectNode) ? '#020617' : '#ffffff'}
                            fontSize="13"
                            fontWeight="bold"
                            textAnchor="middle"
                          >
                            {phase.id}
                          </text>
                        </g>
                      );
                    })}

                    {/* Orbit counter-clockwise direction arrows */}
                    <path
                      d="M 195 58 L 205 60 L 200 52 Z"
                      fill="#facc15"
                    />
                    <text x="200" y="45" fill="#facc15" fontSize="10" fontWeight="bold" textAnchor="middle">
                      逆時針公轉方向 🔄
                    </text>
                  </svg>
                </div>
              </div>
            </div>
          ) : (
            /* Orbit Game Finished Screen */
            <div className="p-8 rounded-3xl bg-slate-950 border border-slate-800 text-center space-y-4 max-w-md mx-auto">
              <Trophy className="w-16 h-16 text-yellow-400 mx-auto animate-bounce" />
              <h3 className="text-2xl font-black text-white">軌道定位闖關完成！</h3>
              <p className="text-slate-300 text-sm">
                你的總分是：<strong className="text-yellow-400 text-xl">{orbitScore} 分</strong> / 80 分
              </p>
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs text-yellow-300 font-medium">
                {orbitScore >= 70
                  ? '🌟 太神了！你已完全精通日地月太空幾何視角！'
                  : '👍 很不錯！建議搭配 3D 模擬器再複習一下上弦月與下弦月方位！'}
              </div>
              <button
                onClick={resetOrbitGame}
                className="px-6 py-3 rounded-2xl bg-yellow-400 text-slate-950 font-black text-sm hover:bg-yellow-300 transition shadow-lg shadow-yellow-500/20"
              >
                再玩一次挑戰滿分
              </button>
            </div>
          )}
        </div>
      )}

      {/* ======================================================= */}
      {/* GAME 2: PHASE MATCHING (月相配對連連看) */}
      {/* ======================================================= */}
      {activeGame === 'matching' && (
        <div id="game-matching-container" className="bg-slate-900/60 backdrop-blur-md border border-slate-700 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
          <div className="flex flex-wrap items-center justify-between border-b border-slate-800 pb-4 gap-3">
            <div>
              <h2 className="text-xl font-black text-white flex items-center gap-2">
                <Layers className="w-5 h-5 text-yellow-400" />
                <span>遊戲 2：月相特徵與名稱配對連連看</span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                點擊一張「月相名稱」卡片，再點擊對應的「亮面形狀與特徵」卡片進行配對！
              </p>
            </div>
            <div className="flex items-center gap-3 bg-slate-950 px-4 py-2 rounded-2xl border border-slate-800">
              <div className="text-xs text-slate-400">當前得分：</div>
              <div className="font-mono font-black text-yellow-400 text-lg">{matchingScore} 分</div>
            </div>
          </div>

          {!matchingCompleted ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
              {matchingCards.map((card) => {
                const isSelected = firstSelectedCard?.cardId === card.cardId;
                return (
                  <button
                    key={card.cardId}
                    disabled={card.matched}
                    onClick={() => handleCardClick(card)}
                    className={`min-h-[110px] p-4 rounded-2xl border text-xs font-semibold flex flex-col items-center justify-center text-center transition-all ${
                      card.matched
                        ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300 opacity-60 cursor-default'
                        : isSelected
                        ? 'bg-yellow-400 text-slate-950 font-black border-yellow-300 scale-105 shadow-xl shadow-yellow-500/25'
                        : 'bg-slate-950 border-slate-800 text-slate-200 hover:border-slate-700 hover:bg-slate-900'
                    }`}
                  >
                    {card.matched && <CheckCircle2 className="w-4 h-4 text-emerald-400 mb-1" />}
                    <span className="text-xs leading-relaxed">{card.text}</span>
                    <span className="text-[10px] text-slate-400 mt-1 opacity-70">
                      {card.type === 'name' ? '【月相名稱】' : '【亮面特徵】'}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="p-8 rounded-3xl bg-slate-950 border border-slate-800 text-center space-y-4 max-w-md mx-auto">
              <Trophy className="w-16 h-16 text-yellow-400 mx-auto animate-bounce" />
              <h3 className="text-2xl font-black text-white">配對全部成功！</h3>
              <p className="text-slate-300 text-sm">
                你的配對得分：<strong className="text-yellow-400 text-xl">{matchingScore} 分</strong>
              </p>
              <button
                onClick={initMatchingGame}
                className="px-6 py-3 rounded-2xl bg-yellow-400 text-slate-950 font-black text-sm hover:bg-yellow-300 transition shadow-lg shadow-yellow-500/20"
              >
                再玩一局重排卡片
              </button>
            </div>
          )}
        </div>
      )}

      {/* ======================================================= */}
      {/* GAME 3: LUNAR FESTIVALS QUEST (傳統節日尋月記) */}
      {/* ======================================================= */}
      {activeGame === 'festivals' && (
        <div id="game-festivals-container" className="bg-slate-900/60 backdrop-blur-md border border-slate-700 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
          <div className="flex flex-wrap items-center justify-between border-b border-slate-800 pb-4 gap-3">
            <div>
              <h2 className="text-xl font-black text-white flex items-center gap-2">
                <Calendar className="w-5 h-5 text-yellow-400" />
                <span>遊戲 3：中華傳統節日尋月記</span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                中國傳統農曆與月相息息相關！請根據節日習俗與農曆日期，選擇當晚出現的正確月相！
              </p>
            </div>
            <div className="flex items-center gap-3 bg-slate-950 px-4 py-2 rounded-2xl border border-slate-800">
              <div className="text-xs text-slate-400">總分：</div>
              <div className="font-mono font-black text-yellow-400 text-lg">{festivalScore} 分</div>
              <div className="text-xs text-slate-400 ml-2">第 {festivalIndex + 1} / {FESTIVAL_QUESTIONS.length} 題</div>
            </div>
          </div>

          {!festivalGameOver ? (
            <div className="space-y-6">
              {/* Question Card */}
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-400 border border-yellow-500/40 font-bold">
                    {currentFestival.lunarDate}
                  </span>
                  <span className="text-xs text-blue-400 font-semibold">生活科學文化題</span>
                </div>
                <h3 className="text-2xl font-black text-white">{currentFestival.festivalName}</h3>
                <p className="text-slate-300 text-sm">{currentFestival.description}</p>
                <div className="text-xs text-yellow-300 font-medium pt-1">
                  ❓ 問題：在這個傳統節日的夜晚，我們仰望天空會看到哪種月相？
                </div>
              </div>

              {/* 8 Phase Option Choices */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {MOON_PHASES.map((phase) => {
                  const isSelected = selectedFestivalPhaseId === phase.id;
                  const isCorrect = phase.id === currentFestival.correctPhaseId;

                  let cardStyle = 'bg-slate-950 border-slate-800 text-slate-200 hover:border-yellow-400/60';
                  if (isSelected) {
                    cardStyle = 'bg-yellow-400 text-slate-950 font-black border-yellow-300 shadow-lg shadow-yellow-500/25';
                  }

                  if (festivalSubmitted) {
                    if (isCorrect) {
                      cardStyle = 'bg-emerald-950/60 border-emerald-500 text-emerald-200 font-bold';
                    } else if (isSelected && !isCorrect) {
                      cardStyle = 'bg-rose-950/60 border-rose-500 text-rose-200';
                    }
                  }

                  return (
                    <button
                      key={phase.id}
                      disabled={festivalSubmitted}
                      onClick={() => handleFestivalPhaseSelect(phase.id)}
                      className={`p-4 rounded-2xl border text-center flex flex-col items-center gap-1.5 transition ${cardStyle}`}
                    >
                      <span className="text-lg">
                        {phase.id === 1 && '🌑'}
                        {phase.id === 2 && '🌒'}
                        {phase.id === 3 && '🌓'}
                        {phase.id === 4 && '🌔'}
                        {phase.id === 5 && '🌕'}
                        {phase.id === 6 && '🌖'}
                        {phase.id === 7 && '🌗'}
                        {phase.id === 8 && '🌘'}
                      </span>
                      <span className="font-bold text-sm">{phase.name}</span>
                      <span className="text-[11px] opacity-80">{phase.lunarDayText}</span>
                    </button>
                  );
                })}
              </div>

              {/* Feedback and Next Action */}
              {festivalSubmitted && (
                <div
                  className={`p-4 rounded-2xl border text-xs leading-relaxed space-y-1.5 ${
                    selectedFestivalPhaseId === currentFestival.correctPhaseId
                      ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-200'
                      : 'bg-rose-950/40 border-rose-500/50 text-rose-200'
                  }`}
                >
                  <div className="font-bold flex items-center gap-1.5">
                    {selectedFestivalPhaseId === currentFestival.correctPhaseId ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <span>回答正確！ (+15分)</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-rose-400" />
                        <span>可惜選錯了！</span>
                      </>
                    )}
                  </div>
                  <p>{currentFestival.custom}</p>
                </div>
              )}

              <div className="flex items-center justify-end">
                {!festivalSubmitted ? (
                  <button
                    id="btn-submit-festival"
                    disabled={selectedFestivalPhaseId === null}
                    onClick={handleFestivalSubmit}
                    className="px-6 py-3 rounded-2xl bg-yellow-400 text-slate-950 font-black text-sm disabled:opacity-40 hover:bg-yellow-300 transition shadow-lg shadow-yellow-500/20"
                  >
                    提交答案
                  </button>
                ) : (
                  <button
                    id="btn-next-festival"
                    onClick={handleNextFestival}
                    className="px-6 py-3 rounded-2xl bg-blue-500 text-white font-bold text-sm hover:bg-blue-400 transition shadow-lg shadow-blue-500/20 flex items-center gap-2"
                  >
                    <span>下一題</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="p-8 rounded-3xl bg-slate-950 border border-slate-800 text-center space-y-4 max-w-md mx-auto">
              <Trophy className="w-16 h-16 text-yellow-400 mx-auto animate-bounce" />
              <h3 className="text-2xl font-black text-white">節日尋月通關！</h3>
              <p className="text-slate-300 text-sm">
                傳統節日月相得分：<strong className="text-yellow-400 text-xl">{festivalScore} 分</strong> / 90 分
              </p>
              <button
                onClick={resetFestivalGame}
                className="px-6 py-3 rounded-2xl bg-yellow-400 text-slate-950 font-black text-sm hover:bg-yellow-300 transition shadow-lg shadow-yellow-500/20"
              >
                重新挑戰
              </button>
            </div>
          )}
        </div>
      )}

      {/* ======================================================= */}
      {/* GAME 4: P.5 SCIENCE MASTER QUIZ (五年級科學闖關測驗) */}
      {/* ======================================================= */}
      {activeGame === 'quiz' && (
        <div id="game-quiz-container" className="bg-slate-900/60 backdrop-blur-md border border-slate-700 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
          <div className="flex flex-wrap items-center justify-between border-b border-slate-800 pb-4 gap-3">
            <div>
              <h2 className="text-xl font-black text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-yellow-400" />
                <span>遊戲 4：五年級科學科闖關大挑戰 (10 題高頻考點)</span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                包含小學五年級科學科月相概念、成因圖解、破除迷思與日常生活應用題！
              </p>
            </div>
            <div className="flex items-center gap-3 bg-slate-950 px-4 py-2 rounded-2xl border border-slate-800">
              <div className="text-xs text-slate-400">當前積分：</div>
              <div className="font-mono font-black text-yellow-400 text-lg">{quizScore} 分</div>
              <div className="text-xs text-slate-400 ml-2">第 {quizIndex + 1} / {QUIZ_QUESTIONS.length} 題</div>
            </div>
          </div>

          {!quizFinished ? (
            <div className="space-y-6">
              {/* Question */}
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs text-yellow-400 font-bold">
                  <span>第 {quizIndex + 1} 題</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-yellow-500/15 border border-yellow-500/30">
                    {currentQuizQ.category === 'misconception' && '🔥 易錯迷思辨析題'}
                    {currentQuizQ.category === 'concept' && '📘 核心概念題'}
                    {currentQuizQ.category === 'diagram' && '📐 空間幾何與方向題'}
                    {currentQuizQ.category === 'daily_life' && '🏮 生活實踐題'}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-white leading-snug">
                  {currentQuizQ.question}
                </h3>
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 gap-3">
                {currentQuizQ.options.map((opt, oIdx) => {
                  const isSelected = selectedQuizOption === oIdx;
                  const isCorrect = oIdx === currentQuizQ.correctAnswer;

                  let optClass = 'bg-slate-950 border-slate-800 text-slate-200 hover:bg-slate-900 hover:border-slate-700';
                  if (isSelected) {
                    optClass = 'bg-yellow-400 text-slate-950 font-black border-yellow-300 shadow-md shadow-yellow-500/20';
                  }

                  if (quizSubmitted) {
                    if (isCorrect) {
                      optClass = 'bg-emerald-950/60 border-emerald-500 text-emerald-200 font-bold';
                    } else if (isSelected && !isCorrect) {
                      optClass = 'bg-rose-950/60 border-rose-500 text-rose-200';
                    }
                  }

                  return (
                    <button
                      key={oIdx}
                      disabled={quizSubmitted}
                      onClick={() => handleQuizOptionClick(oIdx)}
                      className={`p-4 rounded-2xl border text-left text-sm flex items-start gap-3.5 transition ${optClass}`}
                    >
                      <span className="w-6 h-6 rounded-full bg-slate-800 text-slate-200 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                        {String.fromCharCode(65 + oIdx)}
                      </span>
                      <span className="flex-1 leading-relaxed">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {/* Explanation card */}
              {quizSubmitted && (
                <div
                  className={`p-4 rounded-2xl border text-xs leading-relaxed space-y-1.5 ${
                    selectedQuizOption === currentQuizQ.correctAnswer
                      ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-200'
                      : 'bg-rose-950/40 border-rose-500/50 text-rose-200'
                  }`}
                >
                  <div className="font-bold flex items-center gap-1.5">
                    {selectedQuizOption === currentQuizQ.correctAnswer ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <span>回答正確！ (+10分)</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-rose-400" />
                        <span>回答錯誤！</span>
                      </>
                    )}
                  </div>
                  <p>
                    <strong>【名師考點解析】：</strong>
                    {currentQuizQ.explanation}
                  </p>
                </div>
              )}

              <div className="flex items-center justify-end">
                {!quizSubmitted ? (
                  <button
                    id="btn-submit-quiz"
                    disabled={selectedQuizOption === null}
                    onClick={handleQuizSubmit}
                    className="px-6 py-3 rounded-2xl bg-yellow-400 text-slate-950 font-black text-sm disabled:opacity-40 hover:bg-yellow-300 transition shadow-lg shadow-yellow-500/20"
                  >
                    提交答案
                  </button>
                ) : (
                  <button
                    id="btn-next-quiz"
                    onClick={handleNextQuizQ}
                    className="px-6 py-3 rounded-2xl bg-blue-500 text-white font-bold text-sm hover:bg-blue-400 transition shadow-lg shadow-blue-500/20 flex items-center gap-2"
                  >
                    <span>{quizIndex + 1 === QUIZ_QUESTIONS.length ? '查看成績單' : '下一題'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* Quiz Certificate & Final Score Card */
            <div className="p-8 rounded-3xl bg-slate-950 border-2 border-yellow-400/60 text-center space-y-6 max-w-lg mx-auto shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-yellow-500/10 rounded-full blur-2xl pointer-events-none"></div>

              <div className="inline-flex p-3 rounded-full bg-yellow-500/20 border border-yellow-500/40 text-yellow-400">
                <Trophy className="w-12 h-12" />
              </div>

              <div className="space-y-1">
                <div className="text-xs text-yellow-400 font-bold uppercase tracking-wider">香港小學科學科學習認證</div>
                <h3 className="text-2xl font-black text-white">天文月相小達人榮譽證書</h3>
              </div>

              <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 space-y-2">
                <div className="text-xs text-slate-400">最終獲得成績</div>
                <div className="text-4xl font-mono font-black text-yellow-400">{quizScore} / 100 分</div>
                <div className="text-xs text-emerald-300 font-semibold pt-1">
                  {quizScore >= 80 ? '🏆 榮獲【特優天文小博士】評級！' : '🌟 榮獲【優秀科學探索者】評級！'}
                </div>
              </div>

              <button
                onClick={resetQuiz}
                className="w-full py-3 rounded-2xl bg-yellow-400 text-slate-950 font-black text-sm hover:bg-yellow-300 transition shadow-lg shadow-yellow-500/20"
              >
                再測一次鞏固滿分
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
