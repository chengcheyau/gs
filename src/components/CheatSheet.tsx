import React, { useState } from 'react';
import { MOON_PHASES } from '../data/moonPhases';
import { MoonPhase } from '../types';
import {
  BookMarked,
  Printer,
  Sparkles,
  CheckCircle,
  HelpCircle,
  FileText,
  Calendar,
  Compass,
  Download
} from 'lucide-react';

interface CheatSheetProps {
  onSelectPhase?: (phase: MoonPhase) => void;
}

export const CheatSheet: React.FC<CheatSheetProps> = ({ onSelectPhase }) => {
  const [logDate, setLogDate] = useState<string>('2026-08-30');
  const [lunarDateInput, setLunarDateInput] = useState<string>('農曆八月十五');
  const [observerLocation, setObserverLocation] = useState<string>('香港 (九龍/港島/新界)');
  const [weatherCondition, setWeatherCondition] = useState<string>('晴朗無雲');
  const [notes, setNotes] = useState<string>('今晚月相圓滿，呈現滿月（望），在東南方天空高掛，表面月海陰影清晰可見。');

  const handlePrint = () => {
    window.print();
  };

  return (
    <div id="cheat-sheet-view" className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-[#0a0f1e] to-[#1e1b4b] border border-slate-700 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-wrap items-center justify-between gap-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/20 border border-yellow-500/40 text-yellow-400 text-xs font-bold uppercase tracking-wider">
            <BookMarked className="w-3.5 h-3.5" />
            <span>小學五年級科學科・溫習總結與觀察表</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            月相變化期考精華總結卡 & 觀測日誌
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm max-w-2xl">
            集結全套考試記憶口訣、月相時間對照表與實地月相觀察記錄表，支援一鍵列印！
          </p>
        </div>
        <button
          onClick={handlePrint}
          className="relative z-10 px-5 py-3 rounded-2xl bg-yellow-400 text-slate-950 font-black text-xs sm:text-sm hover:bg-yellow-300 transition flex items-center gap-2 shadow-lg shadow-yellow-500/20"
        >
          <Printer className="w-4 h-4" />
          <span>列印本頁溫習筆記</span>
        </button>
      </div>

      {/* Grid: Mnemonic Songs + Full Master Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Mnemonic Songs Card */}
        <div className="lg:col-span-1 bg-slate-900/60 backdrop-blur-md border border-slate-700 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <Sparkles className="w-5 h-5 text-yellow-400" />
            <h3 className="font-extrabold text-white text-base">月相口訣速記歌</h3>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-yellow-500/40 space-y-3 text-xs leading-relaxed shadow-sm">
            <div className="font-bold text-yellow-300 text-sm">《月相週期歌》</div>
            <p className="text-slate-200">
              初一新月不可見，<br />
              初三初四一條線，<br />
              初七初八上半弦（亮右側像個D），<br />
              十五十六月兒圓（滿月望），<br />
              廿二廿三下半弦（亮左側像個C），<br />
              廿七廿八殘月彎。
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-blue-500/40 space-y-2 text-xs leading-relaxed shadow-sm">
            <div className="font-bold text-blue-300 text-sm">《上弦下弦辨析秘訣》</div>
            <p className="text-slate-300">
              <strong>上弦月：</strong>「上西天」— 亮面在西（右邊），前半夜在西方天空可見。<br /><br />
              <strong>下弦月：</strong>「下東天」— 亮面在東（左邊），後半夜在東南方天空可見。
            </p>
          </div>
        </div>

        {/* Full Master Table */}
        <div className="lg:col-span-2 bg-slate-900/60 backdrop-blur-md border border-slate-700 rounded-3xl p-6 shadow-xl space-y-4 overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-yellow-400" />
              <h3 className="font-extrabold text-white text-base">八大月相完整速查表</h3>
            </div>
            <span className="text-xs text-yellow-400 font-bold">香港科學課程必備</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="py-2.5 px-3">月相名稱</th>
                  <th className="py-2.5 px-3">農曆日期</th>
                  <th className="py-2.5 px-3">受光面方位</th>
                  <th className="py-2.5 px-3">升落時間</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {MOON_PHASES.map((p) => (
                  <tr
                    key={p.id}
                    onClick={() => onSelectPhase && onSelectPhase(p)}
                    className="hover:bg-slate-800/60 cursor-pointer transition"
                  >
                    <td className="py-2.5 px-3 font-bold text-yellow-300 flex items-center gap-1.5">
                      <span>{p.name}</span>
                    </td>
                    <td className="py-2.5 px-3 text-slate-200">{p.lunarDayText}</td>
                    <td className="py-2.5 px-3 text-yellow-100/90">{p.illuminatedSide}</td>
                    <td className="py-2.5 px-3 text-slate-400">{p.risingAndSetting}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Practical Observation Log Sheet (小學生實地月相觀察記錄卡) */}
      <div className="bg-slate-900/60 backdrop-blur-md border border-slate-700 rounded-3xl p-6 sm:p-8 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-yellow-400" />
            <h3 className="font-extrabold text-white text-base">小學生實地月相觀察記錄表 (功課 / 科學探究報告)</h3>
          </div>
          <span className="text-xs text-blue-400 font-bold">可直接填寫並列印</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
          <div className="space-y-1.5">
            <label className="text-slate-300 font-medium">觀測公曆日期：</label>
            <input
              type="date"
              value={logDate}
              onChange={(e) => setLogDate(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-yellow-400"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-slate-300 font-medium">當日農曆日期：</label>
            <input
              type="text"
              value={lunarDateInput}
              onChange={(e) => setLunarDateInput(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-yellow-400"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-slate-300 font-medium">觀測地點：</label>
            <input
              type="text"
              value={observerLocation}
              onChange={(e) => setObserverLocation(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-yellow-400"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-slate-300 font-medium">天氣狀況：</label>
            <input
              type="text"
              value={weatherCondition}
              onChange={(e) => setWeatherCondition(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-yellow-400"
            />
          </div>
        </div>

        <div className="space-y-1.5 text-xs">
          <label className="text-slate-300 font-medium">月相外觀描繪與觀察心得：</label>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-100 focus:outline-none focus:border-yellow-400 leading-relaxed"
          />
        </div>
      </div>
    </div>
  );
};
