import React, { useState } from 'react';
import { CURRICULUM_TOPICS, CurriculumTopic } from '../data/curriculumData';
import { MOON_PHASES } from '../data/moonPhases';
import { MoonPhase } from '../types';
import {
  BookOpen,
  HelpCircle,
  Lightbulb,
  CheckCircle2,
  AlertTriangle,
  Compass,
  Sparkles,
  ArrowRight,
  Sun,
  ShieldCheck,
  Calendar
} from 'lucide-react';

interface ConceptExplorationProps {
  onSelectPhaseForModel?: (phase: MoonPhase) => void;
}

export const ConceptExploration: React.FC<ConceptExplorationProps> = ({
  onSelectPhaseForModel
}) => {
  const [selectedTopicId, setSelectedTopicId] = useState<string>(CURRICULUM_TOPICS[0].id);
  const activeTopic = CURRICULUM_TOPICS.find((t) => t.id === selectedTopicId) || CURRICULUM_TOPICS[0];

  return (
    <div id="concept-exploration-view" className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-[#0a0f1e] to-[#1e1b4b] border border-slate-700 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/20 border border-yellow-500/40 text-yellow-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>香港教育局小學五年級科學科核心單元</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            月相變化 5 大核心概念與常考秘笈
          </h1>
          <p className="text-slate-300 text-sm max-w-2xl">
            從月球反光特性、公轉成因、農曆月相規律到上弦月與下弦月超強口訣，系統化破除考試失分陷阱！
          </p>
        </div>
      </div>

      {/* Main Grid: Sidebar Topics + Active Lesson Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Topics List */}
        <div className="lg:col-span-4 flex flex-col gap-2.5">
          <div className="text-xs font-bold text-yellow-400 uppercase tracking-wider px-1 flex items-center justify-between">
            <span>學習單元目錄 (5 堂精華課)</span>
            <BookOpen className="w-3.5 h-3.5 text-yellow-400" />
          </div>
          {CURRICULUM_TOPICS.map((topic, idx) => {
            const isSelected = topic.id === selectedTopicId;
            return (
              <button
                key={topic.id}
                id={`btn-topic-${topic.id}`}
                onClick={() => setSelectedTopicId(topic.id)}
                className={`w-full text-left p-4 rounded-2xl border transition-all text-sm flex items-start gap-3.5 relative overflow-hidden ${
                  isSelected
                    ? 'bg-gradient-to-r from-blue-900/60 to-indigo-900/60 border-blue-400 text-white shadow-lg shadow-blue-900/30'
                    : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-extrabold text-xs shrink-0 mt-0.5 ${
                    isSelected
                      ? 'bg-yellow-400 text-slate-950 font-black shadow-[0_0_10px_rgba(250,204,21,0.5)]'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {idx + 1}
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-100">{topic.title.replace(/^第.課：/, '')}</span>
                  </div>
                  <div className={`text-xs font-semibold ${isSelected ? 'text-yellow-300' : 'text-blue-400'}`}>{topic.tag}</div>
                </div>
                {isSelected && <ArrowRight className="w-4 h-4 text-yellow-400 shrink-0 self-center" />}
              </button>
            );
          })}
        </div>

        {/* Right Active Topic Detail Box */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div
            id="active-topic-card"
            className="bg-slate-900/60 backdrop-blur-md border border-slate-700 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6"
          >
            {/* Header */}
            <div className="border-b border-slate-800 pb-4 space-y-1.5">
              <div className="text-xs text-yellow-400 font-bold tracking-wider uppercase">{activeTopic.tag}</div>
              <h2 className="text-xl sm:text-2xl font-black text-white">{activeTopic.title}</h2>
              <p className="text-slate-400 text-sm">{activeTopic.subtitle}</p>
            </div>

            {/* Key Takeaway Bullet Points */}
            <div className="space-y-3">
              <div className="text-xs font-bold text-blue-400 uppercase tracking-wider flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                <span>核心學習重點與定義</span>
              </div>
              <div className="grid grid-cols-1 gap-2.5">
                {activeTopic.keyPoints.map((point, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 text-slate-200 text-sm leading-relaxed flex items-start gap-3"
                  >
                    <span className="w-5 h-5 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Deep Explanation */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-yellow-400 uppercase tracking-wider flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-yellow-400" />
                <span>詳細科學概念解析</span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 text-slate-300 text-sm leading-relaxed space-y-3">
                <p>{activeTopic.explanation}</p>
              </div>
            </div>

            {/* Interactive Model Practice Prompt */}
            {activeTopic.interactiveTip && (
              <div className="p-4 rounded-2xl bg-gradient-to-r from-yellow-500/15 via-yellow-500/5 to-transparent border border-yellow-500/30 flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs">
                  <div className="font-bold text-yellow-300">3D 模型互動驗證指引</div>
                  <div className="text-slate-300 leading-relaxed">{activeTopic.interactiveTip}</div>
                </div>
              </div>
            )}
          </div>

          {/* Interactive Comparison Component for Topic 4: First Quarter vs Third Quarter */}
          {activeTopic.id === 'quarter_comparison' && (
            <div className="bg-slate-900/60 backdrop-blur-md border border-slate-700 rounded-3xl p-6 shadow-xl space-y-4">
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <Compass className="w-5 h-5 text-yellow-400" />
                <span>上弦月 vs 下弦月 超級對照表 (考試必背)</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* First Quarter Card */}
                <div className="p-5 rounded-2xl bg-slate-950 border-2 border-yellow-400/50 shadow-[0_0_15px_rgba(250,204,21,0.15)] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-black text-yellow-300">上弦月</span>
                    <span className="text-xs px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-400 border border-yellow-500/40 font-bold">
                      農曆初七至初八
                    </span>
                  </div>
                  <div className="text-4xl text-center py-2 font-mono font-black text-yellow-400">
                    🌓 亮右邊 (像大寫 D)
                  </div>
                  <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
                    <li>亮面朝向：<strong>右邊（西方）發亮</strong></li>
                    <li>升落時間：<strong>中午升起，午夜12時落下</strong></li>
                    <li>觀測時間：<strong>黃昏至前半夜在西方天空</strong></li>
                    <li>口訣：<strong>「上西天、像個D、前半夜」</strong></li>
                  </ul>
                </div>

                {/* Third Quarter Card */}
                <div className="p-5 rounded-2xl bg-slate-950 border-2 border-blue-400/50 shadow-[0_0_15px_rgba(59,130,246,0.15)] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-black text-blue-300">下弦月</span>
                    <span className="text-xs px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 font-bold">
                      農曆廿二至廿三
                    </span>
                  </div>
                  <div className="text-4xl text-center py-2 font-mono font-black text-blue-400">
                    🌗 亮左邊 (像字母 C)
                  </div>
                  <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
                    <li>亮面朝向：<strong>左邊（東方）發亮</strong></li>
                    <li>升落時間：<strong>午夜12時升起，翌日中午落下</strong></li>
                    <li>觀測時間：<strong>後半夜至清晨黎明在東南方</strong></li>
                    <li>口訣：<strong>「下東天、像個C、後半夜」</strong></li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* 8 Phase Visual Sequence Grid */}
          <div className="bg-slate-900/60 backdrop-blur-md border border-slate-700 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <Calendar className="w-5 h-5 text-yellow-400" />
                <span>八大月相完整週期速覽卡 (點擊可在 3D 模型跳轉)</span>
              </h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {MOON_PHASES.map((phase) => (
                <div
                  key={phase.id}
                  onClick={() => onSelectPhaseForModel && onSelectPhaseForModel(phase)}
                  className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-yellow-400/60 transition-all cursor-pointer group flex flex-col items-center text-center gap-2"
                >
                  <span className="w-6 h-6 rounded-full bg-yellow-500/20 text-yellow-300 text-xs font-bold flex items-center justify-center">
                    {phase.id}
                  </span>
                  <div className="font-bold text-slate-100 text-sm group-hover:text-yellow-300 transition">
                    {phase.name}
                  </div>
                  <div className="text-xs text-yellow-400/90 font-medium">{phase.lunarDayText}</div>
                  <div className="text-[11px] text-slate-400 line-clamp-2">{phase.illuminatedSide}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
