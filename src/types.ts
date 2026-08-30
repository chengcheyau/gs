export interface MoonPhase {
  id: number;
  name: string;
  englishName: string;
  alias?: string;
  lunarDayText: string;
  lunarDayRange: [number, number]; // e.g. [1, 1], [3, 6], [7, 9], etc.
  orbitalAngle: number; // 0 to 360 degrees (0 = New Moon / between Earth & Sun)
  shapeDescription: string;
  illuminatedSide: string;
  risingAndSetting: string;
  observationBestTime: string;
  mnemonic: string;
  scienceDetails: string;
  iconSvgPath?: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: 'concept' | 'diagram' | 'misconception' | 'daily_life';
  imageType?: string;
  hint?: string;
}

export interface FestivalQuestion {
  id: number;
  festivalName: string;
  lunarDate: string;
  description: string;
  correctPhaseId: number;
  custom: string;
}

export type ViewTab = 'model3d' | 'concept' | 'games' | 'festivals' | 'cheatsheet';
export type GameMode = 'matching' | 'orbit_position' | 'festivals' | 'quiz';
