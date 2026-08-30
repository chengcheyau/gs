import { QuizQuestion, FestivalQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: '月球本身不會發光，我們在夜晚看到明亮的月光，是因為月球表面：',
    options: [
      '吸收了地球大氣層的光',
      '反射了來自太陽的光線',
      '內部岩石含有螢光物質',
      '摩擦太空塵埃產生火光'
    ],
    correctAnswer: 1,
    explanation: '月球是一顆不發光的天然衛星，我們看見的月光是月球表面反射太陽光造成的。',
    category: 'concept',
    hint: '就像用鏡子反射手電筒的光一樣。'
  },
  {
    id: 2,
    question: '【高頻迷思題】小明說：「月亮有時變成半圓形或彎彎的，是因為地球的影子遮擋了部分月球。」小明的說法正確嗎？',
    options: [
      '完全正確，地球影子越大月亮越缺',
      '不正確，地球影子遮擋月球只在發生「月食」時，平時月相變化是由於日、地、月三者相對位置改變所致',
      '不正確，是因為月球被雲層遮住了',
      '正確，這是小學五年級科學的基本原理'
    ],
    correctAnswer: 1,
    explanation: '這是小學最常見的迷思！地球影子遮擋月球是「月食」（每年僅1-2次）；而每月的「月相變化」是月球繞地球公轉時，從地球看月球受光面的角度和面積不同造成的。',
    category: 'misconception',
    hint: '想一想「月食」和「月相」的區別。'
  },
  {
    id: 3,
    question: '農曆初七、初八晚上，我們在天空看到的月相是「上弦月」，它的特徵是：',
    options: [
      '左半邊發亮，像字母 C',
      '右半邊發亮，像字母 D',
      '整個圓形發亮',
      '完全看不見亮面'
    ],
    correctAnswer: 1,
    explanation: '上弦月（農曆初七、八）亮面在右側（西邊），呈現半圓形，形似大寫字母 D。記憶口訣：「上西天、像個D」。',
    category: 'concept',
    hint: '上半月是右邊先發亮。'
  },
  {
    id: 4,
    question: '從地球的北極上空往下看，月球圍繞地球公轉的方向是：',
    options: [
      '順時針方向（自東向西）',
      '逆時針方向（自西向東）',
      '時而順時針，時而逆時針',
      '直線往復運動'
    ],
    correctAnswer: 1,
    explanation: '月球圍繞地球公轉的方向是自西向東，從北極俯瞰即為「逆時針方向」。',
    category: 'diagram',
    hint: '地球自轉和月球公轉方向都是逆時針（自西向東）。'
  },
  {
    id: 5,
    question: '月相變化完成一個完整的週期（從新月到下一次新月）大約需要多久？',
    options: [
      '大約 7 天（一星期）',
      '大約 15 天（半個月）',
      '大約 29.5 天（即農曆一個月 / 朔望月）',
      '大約 365 天（一年）'
    ],
    correctAnswer: 2,
    explanation: '月相變化的週期稱為「朔望月」，平均約為 29.53 天，這也是中國傳統農曆月份長度（大月30天、小月29天）的制定依據。',
    category: 'concept',
    hint: '農曆的一個月就是一個月相週期。'
  },
  {
    id: 6,
    question: '下弦月通常出現在農曆哪幾天？以及最適合在哪個時段觀測？',
    options: [
      '農曆初一，黃昏傍晚',
      '農曆初七至初八，傍晚至前半夜',
      '農曆十五至十六，整夜可見',
      '農曆廿二至廿三，後半夜至清晨黎明'
    ],
    correctAnswer: 3,
    explanation: '下弦月出現在農曆廿二至廿三，左半邊（東邊）發亮，大約在午夜12時升起，黎明清晨在東南方天空清晰可見。',
    category: 'daily_life',
    hint: '下半月的月相要到後半夜才能看見。'
  },
  {
    id: 7,
    question: '在太空視角中，無論月球公轉到軌道上的哪一個位置，被太陽直接照亮的面積始終是月球的：',
    options: [
      '四分之一（1/4）',
      '恰好一半（1/2）',
      '全部（100%）',
      '每天不斷隨機變化'
    ],
    correctAnswer: 1,
    explanation: '在太空中，太陽光永遠照亮月球朝向太陽的那「半個球體」（1/2）；我們看到的月相變化，只是因為從地球視角所能看見該亮面的比例不同！',
    category: 'concept',
    hint: '球體被遠處的光照亮時，受光面永遠是半個球。'
  },
  {
    id: 8,
    question: '下列哪一個傳統中國節日當晚，如果天氣晴朗，我們一定可以看到圓圓的「滿月（望）」？',
    options: [
      '端午節（農曆五月初五）',
      '七夕節（農曆七月初七）',
      '中秋節（農曆八月十五）',
      '除夕夜（農曆十二月三十）'
    ],
    correctAnswer: 2,
    explanation: '中秋節是農曆八月十五，農曆十五為「滿月（望）」，月球受光面整面朝向地球，呈現圓形。',
    category: 'daily_life',
    hint: '人月兩團圓的節日。'
  },
  {
    id: 9,
    question: '白天的時候，我們有可能在天空中看見月亮嗎？',
    options: [
      '絕對不可能，月亮只在晚上出現',
      '有可能，例如上弦月下午可在東南方看到，下弦月上午可在西南方看到',
      '只有發生日全食時才會出現',
      '只有在北極才能看到'
    ],
    correctAnswer: 1,
    explanation: '月球繞地公轉，升落時間每天延後約50分鐘。例如上弦月中午升起，在晴朗下午常可在天空中見到淡淡的月亮。',
    category: 'daily_life',
    hint: '放學回家時，你有沒有在天空中看過月亮？'
  },
  {
    id: 10,
    question: '當發生「新月（朔）」時，太陽、地球、月球三者的相對排列位置是：',
    options: [
      '太陽 — 地球 — 月球（地球在中間）',
      '太陽 — 月球 — 地球（月球在中間）',
      '地球 — 太陽 — 月球（太陽在中間）',
      '三者成直角 90 度排列'
    ],
    correctAnswer: 1,
    explanation: '新月（農曆初一）時，月球運行到太陽與地球之間，月球背光的一面朝向地球，因此地球上完全看不到月相。',
    category: 'diagram',
    hint: '月球在中間時，背光面朝向我們。'
  }
];

export const FESTIVAL_QUESTIONS: FestivalQuestion[] = [
  {
    id: 1,
    festivalName: '中秋節',
    lunarDate: '農曆八月十五日',
    description: '一家人團圓賞月、吃月餅、玩燈籠的傳統佳節。',
    correctPhaseId: 5, // 滿月
    custom: '「月到中秋分外明」，這天必定是圓滿皎潔的滿月！'
  },
  {
    id: 2,
    festivalName: '端午節',
    lunarDate: '農曆五月初五日',
    description: '吃粽子、划龍舟、紀念愛國詩人屈原的節日。',
    correctPhaseId: 2, // 蛾眉月
    custom: '初五的夜晚，天空掛著一彎細細的蛾眉月，右邊亮一細條。'
  },
  {
    id: 3,
    festivalName: '七夕節（乞巧節）',
    lunarDate: '農曆七月初七日',
    description: '牛郎與織女在鵲橋相會的傳統節日。',
    correctPhaseId: 3, // 上弦月
    custom: '初七初八是「上弦月」，半圓形的月亮亮在西邊（右側）。'
  },
  {
    id: 4,
    festivalName: '元宵節（上元節）',
    lunarDate: '農曆正月十五日',
    description: '新年第一個月圓之夜，猜燈謎、吃湯圓、賞花燈。',
    correctPhaseId: 5, // 滿月
    custom: '正月十五是新年的第一輪滿月，象徵圓滿吉祥！'
  },
  {
    id: 5,
    festivalName: '除夕夜（大年三十）',
    lunarDate: '農曆十二月三十日',
    description: '農曆年的最後一天，全家吃年夜飯守歲辭舊迎新。',
    correctPhaseId: 1, // 新月 / 殘月微光
    custom: '農曆月末三十或初一為「新月」，夜空漆黑無月，最適合放煙花賞爆竹。'
  },
  {
    id: 6,
    festivalName: '中元節（盂蘭節）',
    lunarDate: '農曆七月十五日',
    description: '民間傳統孝親祈福、祭祀祖先的節日。',
    correctPhaseId: 5, // 滿月
    custom: '七月十五日同樣是農曆月圓之日，夜空中是一輪滿月。'
  }
];
