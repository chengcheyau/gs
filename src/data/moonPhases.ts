import { MoonPhase } from '../types';

export const MOON_PHASES: MoonPhase[] = [
  {
    id: 1,
    name: '新月',
    alias: '朔 (New Moon)',
    englishName: 'New Moon',
    lunarDayText: '農曆初一',
    lunarDayRange: [1, 1],
    orbitalAngle: 0,
    shapeDescription: '完全看不見月球的亮面（漆黑一片）',
    illuminatedSide: '月球背光面朝向地球，受光面背對地球',
    risingAndSetting: '清晨約6時升起，黃昏約18時落下',
    observationBestTime: '白天與太陽一同升落，夜間不可見',
    mnemonic: '「初一新月不可見，日地月排一線」',
    scienceDetails: '月球運行到太陽和地球之間，月球朝向地球的一面完全沒有被太陽照亮，因此在地球上完全看不到月亮。'
  },
  {
    id: 2,
    name: '蛾眉月',
    alias: '眉月 / 漸盈蛾眉月',
    englishName: 'Waxing Crescent',
    lunarDayText: '農曆初三至初四',
    lunarDayRange: [2, 6],
    orbitalAngle: 45,
    shapeDescription: '細長彎曲的弧形，像一彎細眉或細鉤',
    illuminatedSide: '右邊（西面）亮一細條，弧背朝西',
    risingAndSetting: '上午約9時升起，晚上約21時落下',
    observationBestTime: '黃昏日落後在西方天空可見',
    mnemonic: '「初三初四一條線，黃昏西方露笑顏」',
    scienceDetails: '月球公轉離開太陽方向，地球上開始看到月球右側（西側）邊緣的一小部分亮面。'
  },
  {
    id: 3,
    name: '上弦月',
    alias: 'First Quarter',
    englishName: 'First Quarter',
    lunarDayText: '農曆初七至初八',
    lunarDayRange: [7, 9],
    orbitalAngle: 90,
    shapeDescription: '半圓形，右半邊發亮（形如大寫英文字母 D）',
    illuminatedSide: '右半邊（西邊）亮，左半邊暗，亮面朝西',
    risingAndSetting: '中午約12時升起，午夜約24時落下',
    observationBestTime: '黃昏在南方天空高掛，前半夜在西方天空可見',
    mnemonic: '「上弦月亮在西邊（右側），像大寫字母 D」',
    scienceDetails: '日、地、月三者形成 90 度直角。從地球上看，剛好能看到月球朝陽亮面的正一半（右半球）。'
  },
  {
    id: 4,
    name: '盈凸月',
    alias: '張月 / 漸盈凸月',
    englishName: 'Waxing Gibbous',
    lunarDayText: '農曆十一至十二',
    lunarDayRange: [10, 13],
    orbitalAngle: 135,
    shapeDescription: '大半個圓形發亮，只有左側一小角暗淡',
    illuminatedSide: '右邊大半邊亮，凸面向西',
    risingAndSetting: '下午約15時升起，清晨約3時落下',
    observationBestTime: '黃昏由東方升起，大半夜均可看見',
    mnemonic: '「十一十二鼓起肚，漸漸圓滿迎望日」',
    scienceDetails: '月球朝向地球的一面，超過一半被太陽照亮，且受光面積每天持續增加。'
  },
  {
    id: 5,
    name: '滿月',
    alias: '望 (Full Moon)',
    englishName: 'Full Moon',
    lunarDayText: '農曆十五至十六',
    lunarDayRange: [14, 17],
    orbitalAngle: 180,
    shapeDescription: '完美的正圓形，整個月面明亮皎潔',
    illuminatedSide: '整個月球正面完全被太陽照亮',
    risingAndSetting: '黃昏約18時升起，翌日清晨約6時落下',
    observationBestTime: '通宵整夜可見（由東方升起、南方高掛、西方落下）',
    mnemonic: '「十五十六月兒圓，通宵達旦照人間」',
    scienceDetails: '地球位於太陽和月球之間（接近一條直線但軌道稍有傾角），月球朝向地球的整面都接收到太陽直射並反射回地球。'
  },
  {
    id: 6,
    name: '虧凸月',
    alias: '漸虧凸月',
    englishName: 'Waning Gibbous',
    lunarDayText: '農曆十八至十九',
    lunarDayRange: [18, 21],
    orbitalAngle: 225,
    shapeDescription: '大半個圓形發亮，但右側（西側）開始凹陷缺角',
    illuminatedSide: '左邊大半邊亮，凸面向東',
    risingAndSetting: '晚上約21時升起，翌日上午約9時落下',
    observationBestTime: '午夜到清晨在天空高掛',
    mnemonic: '「十八十九月漸虧，西邊缺角東邊明」',
    scienceDetails: '滿月過後，受光面開始從右側（西邊）減少，亮面主要集中在左側（東邊）。'
  },
  {
    id: 7,
    name: '下弦月',
    alias: 'Third/Last Quarter',
    englishName: 'Third Quarter',
    lunarDayText: '農曆廿二至廿三',
    lunarDayRange: [22, 25],
    orbitalAngle: 270,
    shapeDescription: '半圓形，左半邊發亮（形如大寫英文字母 C 的弧度或反弓）',
    illuminatedSide: '左半邊（東邊）亮，右半邊暗，亮面朝東',
    risingAndSetting: '午夜約24時升起，翌日中午約12時落下',
    observationBestTime: '後半夜至清晨黎明在東南方天空可見',
    mnemonic: '「下弦月亮在東邊（左側），像字母 C 的亮弧」',
    scienceDetails: '日、地、月再次形成 90 度直角。此時從地球上看，只能看到月球左半邊亮面。'
  },
  {
    id: 8,
    name: '殘月',
    alias: '漸虧殘月',
    englishName: 'Waning Crescent',
    lunarDayText: '農曆廿七至廿八',
    lunarDayRange: [26, 30],
    orbitalAngle: 315,
    shapeDescription: '細窄的月牙形，左邊似一彎細鉤',
    illuminatedSide: '左邊（東面）亮一細條，弧背朝東',
    risingAndSetting: '清晨約3-4時升起，下午約15-16時落下',
    observationBestTime: '黎明前在東方天空可見',
    mnemonic: '「廿七廿八殘月掛，黎明東方會晨曦」',
    scienceDetails: '月球即將完成一輪公轉回到新月位置，只剩左邊邊緣極少部分受光面朝向地球。'
  }
];

export function getMoonPhaseByLunarDay(day: number): MoonPhase {
  const clampedDay = Math.max(1, Math.min(30, Math.round(day)));
  if (clampedDay === 1) return MOON_PHASES[0];
  if (clampedDay >= 2 && clampedDay <= 6) return MOON_PHASES[1];
  if (clampedDay >= 7 && clampedDay <= 9) return MOON_PHASES[2];
  if (clampedDay >= 10 && clampedDay <= 13) return MOON_PHASES[3];
  if (clampedDay >= 14 && clampedDay <= 17) return MOON_PHASES[4];
  if (clampedDay >= 18 && clampedDay <= 21) return MOON_PHASES[5];
  if (clampedDay >= 22 && clampedDay <= 25) return MOON_PHASES[6];
  return MOON_PHASES[7];
}
