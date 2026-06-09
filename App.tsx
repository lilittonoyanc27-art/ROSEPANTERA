/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Trophy, 
  Sparkles, 
  Volume2, 
  VolumeX,
  Music,
  RotateCcw, 
  Heart, 
  HelpCircle,
  Award,
  BookOpen,
  Gift,
  Play,
  Check,
  X,
  ArrowRight,
  Home,
  Users,
  Brain,
  Scissors,
  Layers,
  Crown,
  CheckCircle,
  Smile
} from "lucide-react";
import { 
  WordPair,
  DragMatchQuestion,
  WordScrambleQuestion,
  BalloonPopQuestion,
  TrueFalseQuestion,
  EmojiGuessQuestion,
  MemoryCard,
  FillBlankQuestion,
  AudioGuessQuestion,
  SentenceBuilderQuestion,
  FinaleQuestion,
  GameLevelDef,
  UserStats
} from "./types";

// ==========================================
// 1. GAME DATA STATE DEFINITIONS
// ==========================================

export const GAME_LEVELS: GameLevelDef[] = [
  {
    id: 1,
    title: "1. Розовый Словарь",
    shortDesc: "Соедини пары слов",
    description: "Разминка для новичков! Соедини первые английские приветствия и цвета линиями или карточками.",
    icon: "Heart",
    badge: "A0 Начало",
  },
  {
    id: 2,
    title: "2. Секреты Семьи",
    shortDesc: "Собери слово по буквам",
    description: "Буквы разбежались! Помоги Розовой Пантере собрать самые важные слова о семье и друзьях.",
    icon: "Users",
    badge: "A0 Семья",
  },
  {
    id: 3,
    title: "3. Воздушные Шарики",
    shortDesc: "Лопай правильный перевод",
    description: "Yummy! Цветные шарики летят наверх. Лопни шарик с верным переводом вкусных фруктов и еды.",
    icon: "Sparkles",
    badge: "A0 Еда",
  },
  {
    id: 4,
    title: "4. Правда или Ложь?",
    shortDesc: "Быстрый вежливый тест",
    description: "Правда ли, что 'Thank you' — это 'Пожалуйста'? Беги по вопросам и ставь оценки верности!",
    icon: "CheckCircle",
    badge: "A1 Общение",
  },
  {
    id: 5,
    title: "5. Зоопарк Пантеры",
    shortDesc: "Угадай животное по эмодзи",
    description: "В зоопарке весело! Посмотри на яркое животное и выбери правильный английский перевод.",
    icon: "Smile",
    badge: "A0 Питомец",
  },
  {
    id: 6,
    title: "6. Карточки Памяти",
    shortDesc: "Найди пары чисел",
    description: "Потренируй ум и счет! Переворачивай розовые карты и находи пары: английское число и русское.",
    icon: "Brain",
    badge: "A1 Числа",
  },
  {
    id: 7,
    title: "7. Утерянные Буквы",
    shortDesc: "Заполни пропуск",
    description: "Пантера пролила вишневый сок и стерла одну букву! Вставь правильную гласную.",
    icon: "Scissors",
    badge: "A1 Погода",
  },
  {
    id: 8,
    title: "8. Голос Пантеры",
    shortDesc: "Послушай английский и угадай",
    description: "Включи звук! Послушай красивую речь Розовой Пантеры и угадай, какое русское слово прозвучало.",
    icon: "Volume2",
    badge: "A1 На слух",
  },
  {
    id: 9,
    title: "9. Строитель Фраз",
    shortDesc: "Составь простые предложения",
    description: "Конструируем фразы! Расставь слова по порядку, чтобы получились настоящие мысли.",
    icon: "Layers",
    badge: "A1 Фразы",
  },
  {
    id: 10,
    title: "10. Супер Финал!",
    shortDesc: "Главный Экзамен Пантеры",
    description: "Ты на финише! Сдай итоговый королевский экзамен от Розовой Пантеры на отличную оценку (A+ / 5+).",
    icon: "Crown",
    badge: "A1 Корона",
  },
];

// LEVEL 1: Dictionary / Word Pair Matching Game
export const LEVEL1_DATA: DragMatchQuestion = {
  pairs: [
    { russian: "Привет", english: "Hello", emoji: "👋" },
    { russian: "Розовый", english: "Pink", emoji: "🌸" },
    { russian: "Кот", english: "Cat", emoji: "🐱" },
    { russian: "Красный", english: "Red", emoji: "❤️" },
    { russian: "Спасибо", english: "Thank you", emoji: "🙏" },
    { russian: "Пока", english: "Goodbye", emoji: "👋" },
  ],
};

// LEVEL 2: Word Scramble Question Set
export const LEVEL2_DATA: WordScrambleQuestion[] = [
  {
    russian: "Семья",
    russianDesc: "Самые близкие люди на земле",
    correctWord: "FAMILY",
    scrambledLetters: ["I", "M", "F", "Y", "A", "L"],
  },
  {
    russian: "Мама",
    russianDesc: "Самая любимая и заботливая",
    correctWord: "MOTHER",
    scrambledLetters: ["R", "O", "T", "M", "H", "E"],
  },
  {
    russian: "Друг",
    russianDesc: "С кем весело играть в игры!",
    correctWord: "FRIEND",
    scrambledLetters: ["R", "N", "I", "F", "E", "D"],
  },
  {
    russian: "Дом",
    russianDesc: "Место, где тепло и уютно",
    correctWord: "HOME",
    scrambledLetters: ["M", "E", "O", "H"],
  },
];

// LEVEL 3: Balloon Pop Question Set
export const LEVEL3_DATA: BalloonPopQuestion[] = [
  {
    russian: "Яблоко",
    options: [
      { text: "Apple", isCorrect: true },
      { text: "Banana", isCorrect: false },
      { text: "Orange", isCorrect: false },
      { text: "Watermelon", isCorrect: false },
    ],
  },
  {
    russian: "Банан",
    options: [
      { text: "Pear", isCorrect: false },
      { text: "Banana", isCorrect: true },
      { text: "Lemon", isCorrect: false },
      { text: "Grapes", isCorrect: false },
    ],
  },
  {
    russian: "Вода",
    options: [
      { text: "Milk", isCorrect: false },
      { text: "Juice", isCorrect: false },
      { text: "Water", isCorrect: true },
      { text: "Tea", isCorrect: false },
    ],
  },
  {
    russian: "Клубника",
    options: [
      { text: "Strawberry", isCorrect: true },
      { text: "Cherry", isCorrect: false },
      { text: "Peach", isCorrect: false },
      { text: "Plum", isCorrect: false },
    ],
  },
];

// LEVEL 4: True or False Question Set
export const LEVEL4_DATA: TrueFalseQuestion[] = [
  {
    englishPhrase: "Please",
    russianTranslation: "Пожалуйста",
    isCorrect: true,
  },
  {
    englishPhrase: "Good morning",
    russianTranslation: "Добрый вечер",
    isCorrect: false,
  },
  {
    englishPhrase: "How are you?",
    russianTranslation: "Как твои дела?",
    isCorrect: true,
  },
  {
    englishPhrase: "You are welcome",
    russianTranslation: "Пожалуйста (Не за что)",
    isCorrect: true,
  },
  {
    englishPhrase: "Excuse me",
    russianTranslation: "Я ухожу",
    isCorrect: false,
  },
];

// LEVEL 5: Emoji Guessing
export const LEVEL5_DATA: EmojiGuessQuestion[] = [
  {
    emoji: "🐱",
    russian: "Кошка",
    options: ["Dog", "Cat", "Rabbit", "Mouse"],
    correctAnswer: "Cat",
  },
  {
    emoji: "🐶",
    russian: "Собака",
    options: ["Bear", "Elephant", "Dog", "Fox"],
    correctAnswer: "Dog",
  },
  {
    emoji: "🦁",
    russian: "Лев",
    options: ["Lion", "Tiger", "Cheetah", "Panther"],
    correctAnswer: "Lion",
  },
  {
    emoji: "🐼",
    russian: "Панда",
    options: ["Koala", "Panda", "Sloth", "Monkey"],
    correctAnswer: "Panda",
  },
  {
    emoji: "🐔",
    russian: "Курица",
    options: ["Bird", "Duck", "Chicken", "Owl"],
    correctAnswer: "Chicken",
  },
];

// LEVEL 6: Memory card values list
export const getLevel6Cards = (): MemoryCard[] => {
  const words = [
    { text: "One", translation: "Один" },
    { text: "Two", translation: "Два" },
    { text: "Three", translation: "Три" },
    { text: "Four", translation: "Четыре" },
    { text: "Five", translation: "Пять" },
  ];

  const cards: MemoryCard[] = [];

  words.forEach((w) => {
    // English card
    cards.push({
      id: `en-${w.text}`,
      word: w.text,
      matchValue: w.translation,
      language: "en",
      isFlipped: false,
      isMatched: false,
    });
    // Russian card
    cards.push({
      id: `ru-${w.translation}`,
      word: w.translation,
      matchValue: w.text,
      language: "ru",
      isFlipped: false,
      isMatched: false,
    });
  });

  return cards.sort(() => Math.random() - 0.5);
};

// LEVEL 7: Fill in the blank
export const LEVEL7_DATA: FillBlankQuestion[] = [
  {
    sentence: "S_n",
    russian: "Солнце",
    missingChar: "u",
    options: ["a", "o", "u", "e"],
    fullCorrectWord: "Sun",
  },
  {
    sentence: "R_in",
    russian: "Дождь",
    missingChar: "a",
    options: ["a", "e", "u", "i"],
    fullCorrectWord: "Rain",
  },
  {
    sentence: "H_t",
    russian: "Горячий",
    missingChar: "o",
    options: ["a", "o", "i", "e"],
    fullCorrectWord: "Hot",
  },
  {
    sentence: "C_ld",
    russian: "Холодный",
    missingChar: "o",
    options: ["a", "u", "o", "i"],
    fullCorrectWord: "Cold",
  },
];

// LEVEL 8: Audio Guess questions
export const LEVEL8_DATA: AudioGuessQuestion[] = [
  {
    englishWord: "Pink",
    correctRussianAnswer: "Розовый",
    russianOptions: ["Розовый", "Зеленый", "Синий", "Желтый"],
  },
  {
    englishWord: "Panther",
    correctRussianAnswer: "Пантера",
    russianOptions: ["Тигр", "Пантера", "Лев", "Леопард"],
  },
  {
    englishWord: "Sister",
    correctRussianAnswer: "Сестра",
    russianOptions: ["Брат", "Бабушка", "Мама", "Сестра"],
  },
  {
    englishWord: "School",
    correctRussianAnswer: "Школа",
    russianOptions: ["Парк", "Школа", "Дом", "Клуб"],
  },
];

// LEVEL 9: Sentence builder questions
export const LEVEL9_DATA: SentenceBuilderQuestion[] = [
  {
    russianSentence: "Мне нравится розовый цвет",
    correctSentence: ["I", "like", "pink", "color"],
    scrambledCards: ["pink", "like", "color", "I", "blue", "bad"],
  },
  {
    russianSentence: "Это счастливая кошка",
    correctSentence: ["This", "is", "a", "happy", "cat"],
    scrambledCards: ["happy", "cat", "is", "a", "dog", "This", "sad"],
  },
  {
    russianSentence: "Мой брат — хороший друг",
    correctSentence: ["My", "brother", "is", "a", "good", "friend"],
    scrambledCards: ["good", "friend", "is", "brother", "My", "a", "sister"],
  },
];

// LEVEL 10: Finale Grand Test questions
export const LEVEL10_DATA: FinaleQuestion[] = [
  {
    prompt: "Как переводится фраза 'Hello, how are you?'",
    options: [
      "Привет, как твои дела?",
      "Пока, хорошего дня!",
      "Как тебя зовут?",
      "Доброе утро, друг!",
    ],
    correctIndex: 0,
  },
  {
    prompt: "Какое слово переводится как 'Розовый'?",
    options: ["Red", "Blue", "Green", "Pink"],
    correctIndex: 3,
  },
  {
    prompt: "Кто такая 'Mother'?",
    options: ["Сестра", "Отец", "Мама", "Бабушка"],
    correctIndex: 2,
  },
  {
    prompt: "Какое животное обозначает перевод слова 'Dog'?",
    options: ["Кот", "Собака", "Кролик", "Обезьяна"],
    correctIndex: 1,
  },
  {
    prompt: "Выбери правильный перевод фразы 'I like apples'",
    options: [
      "Я люблю бананы",
      "Мне нравятся яблоки",
      "У меня есть яблоки",
      "Мама ест яблоки",
    ],
    correctIndex: 1,
  },
];

export function getGradeAndMessage(percentage: number): {
  grade: string;
  russianGradeName: string;
  message: string;
  colorClass: string;
} {
  if (percentage >= 95) {
    return {
      grade: "A+",
      russianGradeName: "Отлично (5+)",
      message: "МЕГА МОЛОДЕЦ! Розовая Пантера жмет твою лапу! Идеально!",
      colorClass: "from-pink-500 to-rose-600 text-white",
    };
  } else if (percentage >= 85) {
    return {
      grade: "A",
      russianGradeName: "Отлично (5)",
      message: "Супер круто! Ты настоящий знаток английского!",
      colorClass: "from-pink-500 to-amber-500 text-white",
    };
  } else if (percentage >= 70) {
    return {
      grade: "B",
      russianGradeName: "Хорошо (4)",
      message: "Замечательно! Розовая Пантера гордится твоими успехами!",
      colorClass: "from-purple-500 to-pink-500 text-white",
    };
  } else if (percentage >= 50) {
    return {
      grade: "C",
      russianGradeName: "Удовлетворительно (3)",
      message: "Хорошая попытка! Попробуй еще разок, чтобы получить пятёрку!",
      colorClass: "from-blue-500 to-purple-500 text-white",
    };
  } else {
    return {
      grade: "F",
      russianGradeName: "Старайся лучше (2)",
      message: "Хм, Розовая Пантера чешет затылок... Давай повторим еще раз!",
      colorClass: "from-slate-500 to-pink-400 text-white",
    };
  }
}

// ==========================================
// 2. PLAY SOUND & TEXT SPEAKERS FUNCTIONS
// ==========================================

let audioCtx: AudioContext | null = null;

function getAudioContext() {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  return audioCtx;
}

export function playSound(type: "correct" | "incorrect" | "pop" | "success" | "click" | "flip" | "win") {
  try {
    const ctx = getAudioContext();
    if (!ctx || ctx.state === "suspended") {
      return;
    }

    const now = ctx.currentTime;

    switch (type) {
      case "click": {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(150, now + 0.08);

        gain.gain.setValueAtTime(0.1, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.08);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.08);
        break;
      }
      case "flip": {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.exponentialRampToValueAtTime(450, now + 0.1);

        gain.gain.setValueAtTime(0.15, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.1);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.1);
        break;
      }
      case "pop": {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(1200, now + 0.05);

        gain.gain.setValueAtTime(0.2, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.06);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.06);
        break;
      }
      case "correct": {
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();

        osc1.type = "sine";
        osc1.frequency.setValueAtTime(523.25, now); // C5
        osc1.frequency.setValueAtTime(659.25, now + 0.1); // E5

        osc2.type = "sine";
        osc2.frequency.setValueAtTime(783.99, now); // G5
        osc2.frequency.setValueAtTime(1046.50, now + 0.1); // C6

        gain.gain.setValueAtTime(0.12, now);
        gain.gain.linearRampToValueAtTime(0.08, now + 0.1);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.35);

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 0.35);
        osc2.stop(now + 0.35);
        break;
      }
      case "incorrect": {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(180, now);
        osc.frequency.linearRampToValueAtTime(100, now + 0.3);

        gain.gain.setValueAtTime(0.15, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.3);

        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(400, now);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 0.3);
        break;
      }
      case "success":
      case "win": {
        const notes = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5
        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, now + idx * 0.1);

          gain.gain.setValueAtTime(0.15, now + idx * 0.1);
          gain.gain.setValueAtTime(0.15, now + idx * 0.1 + 0.15);
          gain.gain.linearRampToValueAtTime(0.01, now + idx * 0.1 + 0.4);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.1);
          osc.stop(now + idx * 0.1 + 0.4);
        });
        break;
      }
    }
  } catch (error) {
    console.warn("Audio Context playback error:", error);
  }
}

export function speakWord(text: string) {
  try {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      utterance.rate = 0.85;
      utterance.pitch = 1.1;
      window.speechSynthesis.speak(utterance);
    }
  } catch (e) {
    console.warn("SpeechSynthesis error:", e);
  }
}

// ==========================================
// 3. INNER COMPONENTS DEFINITIONS
// ==========================================

interface PinkPantherHostProps {
  speech: string;
  reaction?: "neutral" | "happy" | "sad" | "thinking";
  speakText?: string;
}

export const PinkPantherHost: React.FC<PinkPantherHostProps> = ({
  speech,
  reaction = "neutral",
  speakText,
}) => {
  let emotionBg = "border-pink-300 bg-pink-50";
  let emotionBadge = "🌸 Розовая Пантера";

  if (reaction === "happy") {
    emotionBg = "border-amber-300 bg-amber-50";
    emotionBadge = "✨ Пантера Счастлива! ✨";
  } else if (reaction === "sad") {
    emotionBg = "border-slate-300 bg-slate-50";
    emotionBadge = "🐾 Пантера Грустит...";
  } else if (reaction === "thinking") {
    emotionBg = "border-purple-300 bg-purple-50";
    emotionBadge = "🧩 Пантера Думает...";
  }

  const handleSpeak = () => {
    if (speakText) {
      speakWord(speakText);
    }
  };

  return (
    <div className="flex items-center gap-3 p-3 bg-white border-2 border-pink-200 rounded-2xl shadow-[4px_4px_0px_0px_rgba(244,63,94,0.15)] relative" id="pink-panther-host">
      <div className="relative shrink-0 select-none">
        <div className="w-16 h-16 rounded-2xl border-2 border-pink-400 overflow-hidden bg-rose-100 shadow-[2px_2px_0px_0px_rgba(244,63,94,0.3)]">
          <img
            id="pink-panther-mascot-img"
            src="https://vctrdweyephfutfsrqpe.supabase.co/storage/v1/object/public/img/77d59908a5584896823bd2c070e1fa9a600x842.jpg"
            alt="3D Pink Panther"
            className="w-full h-full object-cover object-top scale-110"
            referrerPolicy="no-referrer"
          />
        </div>
        <span className="absolute -bottom-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-pink-500"></span>
        </span>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-0.5">
          <span className="text-[10px] font-extrabold text-pink-600 uppercase tracking-widest flex items-center gap-1">
            {emotionBadge}
          </span>
          {speakText && (
            <button
              onClick={handleSpeak}
              className="p-1 rounded-lg bg-pink-100 text-pink-600 hover:bg-pink-200 hover:scale-105 active:scale-95 transition-all cursor-pointer"
              title="Послушать озвучку"
              id="speech-speak-btn"
            >
              <Volume2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
        
        <div className={`relative p-2.5 rounded-xl border-2 text-xs font-semibold text-gray-700 leading-normal ${emotionBg}`}>
          {speech}
          {speakText && (
            <div className="mt-0.5 flex items-center gap-1 text-[9px] text-pink-500 font-mono italic">
              <Sparkles className="w-2.5 h-2.5" /> Нажми рупор вверху, чтобы послушать!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const AboutPinkGame: React.FC = () => {
  const testSpeak = () => {
    speakWord("English is fun! Welcome!");
  };

  return (
    <div className="bg-white rounded-3xl p-4 border-2 border-pink-200 flex flex-col gap-3 text-left shadow-[4px_4px_0px_0px_rgba(244,63,94,0.1)]" id="about-section-container">
      <div className="flex items-center gap-2">
        <HelpCircle className="w-5 h-5 text-pink-500 shrink-0" />
        <h3 className="text-xs font-black text-pink-700 uppercase tracking-widest">Как устроен этот курс?</h3>
      </div>

      <p className="text-[11px] sm:text-xs text-gray-500 leading-normal font-semibold">
        Это обучающие детективные тренировки для тех, кто делает первые шаги в английском (уровень <b>A0-A1</b>). 10 мини-игр помогут легко запомнить базовые слова и грамматику!
      </p>

      <div className="grid grid-cols-2 gap-2" id="feature-grid">
        <div className="bg-pink-50 border border-pink-100 p-2 rounded-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1 mb-0.5">
              <Volume2 className="w-3.5 h-3.5 text-pink-500 shrink-0" />
              <span className="text-[9px] font-black uppercase tracking-wider text-pink-800">Озвучка</span>
            </div>
            <p className="text-[9px] text-gray-500 font-semibold leading-normal">
              Нажимай на рупор! Синтезатор озвучит правильное английское произношение.
            </p>
          </div>
          <button
            onClick={testSpeak}
            className="mt-2 py-1 px-2 text-[9px] font-extrabold bg-pink-500 hover:bg-pink-600 text-white rounded-lg transition-all border-b-2 border-pink-700 active:border-b-0 active:translate-y-[2px] cursor-pointer"
            id="test-tts-btn"
          >
            🔊 Речевой тест
          </button>
        </div>

        <div className="bg-pink-50 border border-pink-100 p-2 rounded-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1 mb-0.5">
              <Award className="w-3.5 h-3.5 text-pink-500" />
              <span className="text-[9px] font-black uppercase tracking-wider text-pink-800">Оценки</span>
            </div>
            <p className="text-[9px] text-gray-500 font-semibold leading-normal">
              Показывается полноценная школьная оценка от <b>A+ (5+)</b> до <b>F (2)</b> за каждый табель в конце игры!
            </p>
          </div>
          <div className="text-[9px] bg-pink-100 text-pink-800 rounded-lg p-1 text-center font-black uppercase mt-2">
            ⭐ 10 СЕКРЕТНЫХ ИГР
          </div>
        </div>
      </div>

      <div className="flex items-start gap-2 bg-pink-50 p-2.5 rounded-xl border border-pink-100">
        <Heart className="w-3.5 h-3.5 text-pink-500 shrink-0 mt-0.5 animate-pulse" />
        <p className="text-[9px] sm:text-[10px] text-pink-700 leading-normal font-bold">
          Все данные сохраняются на вашем устройстве, а озвучка генерируется в реальном времени. Учись с удовольствием!
        </p>
      </div>
    </div>
  );
};

const selectIcon = (name: string) => {
  switch (name) {
    case "Heart": return <Heart className="w-5 h-5 text-pink-600 shrink-0" />;
    case "Users": return <Users className="w-5 h-5 text-pink-600 shrink-0" />;
    case "Sparkles": return <Sparkles className="w-5 h-5 text-pink-600 shrink-0" />;
    case "CheckCircle": return <CheckCircle className="w-5 h-5 text-pink-600 shrink-0" />;
    case "Smile": return <Smile className="w-5 h-5 text-pink-600 shrink-0" />;
    case "Brain": return <Brain className="w-5 h-5 text-pink-600 shrink-0" />;
    case "Scissors": return <Scissors className="w-5 h-5 text-pink-600 shrink-0" />;
    case "Volume2": return <Volume2 className="w-5 h-5 text-pink-600 shrink-0" />;
    case "Layers": return <Layers className="w-5 h-5 text-pink-600 shrink-0" />;
    case "Crown": return <Crown className="w-5 h-5 text-amber-500 shrink-0 animate-bounce" />;
    default: return <Heart className="w-5 h-5 text-pink-600 shrink-0" />;
  }
};

interface GameLevelMapProps {
  stats: UserStats;
  onSelectLevel: (levelId: number) => void;
  onResetProgress: () => void;
}

export const GameLevelMap: React.FC<GameLevelMapProps> = ({
  stats,
  onSelectLevel,
  onResetProgress,
}) => {
  return (
    <div className="flex flex-col gap-3" id="game-level-map-container">
      <div className="grid grid-cols-2 gap-2 bg-pink-500 border-2 border-pink-600 text-white p-2.5 rounded-2xl shadow-[4px_4px_0px_0px_rgba(244,63,94,0.15)]" id="stats-banner-mini">
        <div className="flex items-center gap-2 select-none">
          <div className="w-8 h-8 rounded-xl bg-pink-600 border border-pink-400/50 flex items-center justify-center text-lg shadow-inner">
            💎
          </div>
          <div className="leading-none">
            <div className="text-[9px] uppercase font-bold tracking-wider opacity-90">Алмазы</div>
            <div className="text-xs font-black">{stats.gems} шт</div>
          </div>
        </div>
        <div className="flex items-center gap-2 border-l border-white/20 pl-3 select-none">
          <div className="w-8 h-8 rounded-xl bg-pink-600 border border-pink-400/50 flex items-center justify-center text-lg shadow-inner">
            🏆
          </div>
          <div className="leading-none">
            <div className="text-[9px] uppercase font-bold tracking-wider opacity-90">Раскрыто дел</div>
            <div className="text-xs font-black">{stats.completedLevels.length} из 10</div>
          </div>
        </div>
      </div>

      <div className="text-center my-0.5 select-none">
        <h2 className="text-[10px] font-black text-pink-600 bg-pink-50 border border-pink-100 rounded-full px-3 py-1 w-fit mx-auto uppercase tracking-widest">
          🔍 Сыскные Миссии Английского
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[385px] sm:max-h-none overflow-y-auto sm:overflow-visible pr-1" id="levels-list-scrollable">
        {GAME_LEVELS.map((level) => {
          const isCompleted = stats.completedLevels.includes(level.id);
          const score = stats.levelScores[level.id];
          const gradeInfo = score !== undefined ? getGradeAndMessage(score) : null;
          
          return (
            <div
              key={level.id}
              onClick={() => onSelectLevel(level.id)}
              className={`p-2.5 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between gap-2.5 group relative ${
                isCompleted
                  ? "bg-pink-50/60 border-pink-200 hover:bg-pink-50 shadow-[2px_2px_0px_0px_rgba(244,63,94,0.05)]"
                  : "bg-white border-pink-100 hover:border-pink-300 hover:scale-[1.01] shadow-[3px_3px_0px_0px_rgba(244,63,94,0.08)] hover:shadow-[4px_4px_0px_0px_rgba(244,63,94,0.15)]"
              }`}
              id={`level-card-${level.id}`}
            >
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center relative shadow-sm shrink-0 ${
                isCompleted ? "bg-pink-500 text-white border border-pink-600" : "bg-pink-100 text-pink-600 border border-pink-200"
              }`}>
                {selectIcon(level.icon)}
                <span className="absolute -top-1.5 -left-1.5 text-[9px] bg-pink-700 text-white font-black px-1 rounded-md border border-pink-500 leading-none py-0.5 select-none shadow">
                  {level.id}
                </span>
              </div>

              <div className="flex-1 min-w-0 pr-1">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <h3 className="font-extrabold text-xs sm:text-xs text-gray-800 truncate leading-tight">
                    {level.title}
                  </h3>
                  <span className="text-[8px] font-extrabold bg-pink-100 text-pink-700 py-0.5 px-1.5 rounded-md uppercase shrink-0">
                    {level.badge}
                  </span>
                </div>
                <p className="text-[10px] text-gray-400 truncate leading-none font-semibold">
                  {level.shortDesc}
                </p>
                {isCompleted && gradeInfo && (
                  <div className="mt-1 flex items-center gap-1 select-none">
                    <span className="text-[9px] font-black uppercase text-pink-600 bg-pink-100 border border-pink-200/50 px-1.5 py-0.5 rounded leading-none">
                      Оценка: {gradeInfo.grade} ({gradeInfo.russianGradeName})
                    </span>
                  </div>
                )}
              </div>

              <div className="shrink-0 select-none">
                {isCompleted ? (
                  <div className="w-7 h-7 rounded-lg bg-pink-100 text-pink-600 flex items-center justify-center font-bold text-xs border border-pink-200" title="Пройдено!">
                    ⭐
                  </div>
                ) : (
                  <button className="w-7 h-7 rounded-lg bg-pink-500 text-white flex items-center justify-center font-bold text-xs hover:bg-pink-600 transition-colors border-b-2 border-pink-700 active:border-b-0 active:translate-y-[2px] group-hover:scale-105 shadow cursor-pointer" id={`start-btn-${level.id}`}>
                    <Play className="w-3 h-3 fill-current ml-0.5 text-white" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-center mt-2">
        <button
          onClick={() => {
            if (window.confirm("Вы точно хотите сбросить свои оценки и алмазы?")) {
              onResetProgress();
            }
          }}
          className="text-[10px] font-mono text-gray-400 hover:text-rose-500 hover:underline cursor-pointer"
          id="reset-progress-action-btn"
        >
          🐾 Сбросить прогресс обучения
        </button>
      </div>
    </div>
  );
};

interface ScoreReportCardProps {
  scorePercentage: number;
  gemsEarned: number;
  levelId: number;
  onNextLevel: () => void;
  onClose: () => void;
}

export const ScoreReportCard: React.FC<ScoreReportCardProps> = ({
  scorePercentage,
  gemsEarned,
  levelId,
  onNextLevel,
  onClose,
}) => {
  const gradeDetails = getGradeAndMessage(scorePercentage);

  return (
    <div className="text-center flex flex-col items-center justify-center py-4 px-2 select-none" id="score-report-overlay">
      <motion.div
        initial={{ scale: 0.5, rotate: -15 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", damping: 10 }}
        className="w-20 h-20 rounded-2xl bg-pink-500 border-2 border-pink-600 flex items-center justify-center text-white shadow-[4px_4px_0px_0px_rgba(244,63,94,0.15)] relative mb-4"
      >
        <Award className="w-10 h-10 text-white" />
        <span className="absolute -top-2 -right-2 bg-yellow-400 text-yellow-950 font-black text-xs px-2 py-0.5 rounded-lg border border-white animate-pulse">
          +{gemsEarned}💎
        </span>
      </motion.div>

      <span className="text-[9px] font-black tracking-widest text-[#db2777] bg-pink-100 border border-pink-200/50 px-3 py-1 rounded-full mb-3 uppercase">
        РАССЛЕДОВАНИЕ {levelId} ЗАВЕРШЕНО!
      </span>

      {/* Персонаж с полученной оценкой */}
      <motion.div 
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
        className="relative mb-5 flex flex-col items-center" 
        id="completed-character-badge"
      >
        <div className="w-28 h-28 rounded-2xl border-4 border-pink-400 overflow-hidden bg-white shadow-[4px_4px_0px_0px_rgba(244,63,94,0.15)] relative">
          <img
            src="https://vctrdweyephfutfsrqpe.supabase.co/storage/v1/object/public/img/i.jpg"
            alt="Поздравляющий персонаж"
            className="w-full h-full object-cover object-top"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute -bottom-2.5 bg-gradient-to-r from-pink-500 to-rose-600 text-white font-extrabold text-[10px] px-3 py-1 rounded-full border-2 border-white shadow-md uppercase tracking-wider flex items-center gap-1">
          <span>Оценка: {gradeDetails.grade}</span>
          <span className="opacity-80">({gradeDetails.russianGradeName})</span>
        </div>
      </motion.div>

      <div className="w-full max-w-xs rounded-3xl border-4 border-pink-500 bg-white p-5 shadow-[6px_6px_0px_0px_rgba(244,63,94,0.15)] mb-4 flex flex-col items-center">
        <div className="text-6xl font-black tracking-tighter text-pink-600 mb-1 font-sans">
          {gradeDetails.grade}
        </div>
        <div className="text-[10px] font-black text-pink-700 bg-pink-100 border border-pink-200 px-3 py-0.5 rounded-md uppercase tracking-wider mb-2.5">
          {gradeDetails.russianGradeName}
        </div>
        <p className="text-xs font-bold text-gray-700 leading-normal max-w-[200px]">
          {gradeDetails.message}
        </p>
      </div>

      <p className="text-[11px] text-gray-500 font-semibold max-w-xs mb-5 px-4 leading-normal">
        Твоя точность раскрытия тайн составила <span className="font-black text-pink-600">{Math.round(scorePercentage)}%</span>. Все заработанные алмазы добавлены в личную копилку!
      </p>

      <div className="flex flex-col gap-2 w-full max-w-xs">
        {levelId < 10 ? (
          <button
            onClick={onNextLevel}
            className="w-full py-2.5 px-6 rounded-2xl bg-pink-500 hover:bg-pink-600 text-white font-black text-xs sm:text-sm border-b-4 border-pink-700 active:border-b-0 active:translate-y-[4px] shadow transition-all flex items-center justify-center gap-2 cursor-pointer"
            id="proceed-next-level-btn"
          >
            Следующая загадка <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <div className="bg-amber-100 text-amber-800 border border-amber-200 text-xs font-extrabold p-2 rounded-2xl mb-1 flex items-center justify-center gap-1.5 animate-bounce">
            👑 Ты раскрыл все 10 великих тайн! Браво!
          </div>
        )}
        
        <button
          onClick={onClose}
          className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs border-b-2 border-slate-300 active:border-b-0 active:translate-y-[2px] transition-all flex items-center justify-center gap-1 cursor-pointer"
          id="close-back-to-map-btn"
        >
          <Home className="w-3.5 h-3.5 text-slate-500" /> На карту миссий
        </button>
      </div>
    </div>
  );
};

interface ActiveGamePlayProps {
  levelId: number;
  onComplete: (scorePercentage: number, gemsEarned: number) => void;
  onExit: () => void;
  setSpeech: (text: string, reaction: "neutral" | "happy" | "sad" | "thinking", speakText?: string) => void;
}

export const ActiveGamePlay: React.FC<ActiveGamePlayProps> = ({
  levelId,
  onComplete,
  onExit,
  setSpeech,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answersCorrect, setAnswersCorrect] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(1);
  const [showAnswerFeedback, setShowAnswerFeedback] = useState<"correct" | "incorrect" | null>(null);
  
  // Game 1 specific state
  const [g1SelectedRu, setG1SelectedRu] = useState<string | null>(null);
  const [g1SelectedEn, setG1SelectedEn] = useState<string | null>(null);
  const [g1MatchedRu, setG1MatchedRu] = useState<string[]>([]);
  const [g1LeftWords, setG1LeftWords] = useState<string[]>([]);
  const [g1RightWords, setG1RightWords] = useState<string[]>([]);

  // Game 2 specific state
  const [g2BuiltWord, setG2BuiltWord] = useState<string[]>([]);
  const [g2Scrambled, setG2Scrambled] = useState<string[]>([]);

  // Game 6 Memory state
  const [g6Cards, setG6Cards] = useState<MemoryCard[]>([]);
  const [g6FirstSelected, setG6FirstSelected] = useState<number | null>(null);
  const [g6SecondSelected, setG6SecondSelected] = useState<number | null>(null);
  const [g6MatchCount, setG6MatchCount] = useState(0);
  const [g6FlipsCount, setG6FlipsCount] = useState(0);

  // Game 9 Sentence state
  const [g9PlacedWords, setG9PlacedWords] = useState<string[]>([]);
  const [g9Scrambled, setG9Scrambled] = useState<string[]>([]);

  useEffect(() => {
    initLevel();
  }, [levelId]);

  const initLevel = () => {
    setCurrentIdx(0);
    setAnswersCorrect(0);
    setShowAnswerFeedback(null);

    if (levelId === 1) {
      setTotalQuestions(1);
      const ruWords = LEVEL1_DATA.pairs.map((p) => p.russian).sort(() => Math.random() - 0.5);
      const enWords = LEVEL1_DATA.pairs.map((p) => p.english).sort(() => Math.random() - 0.5);
      setG1LeftWords(ruWords);
      setG1RightWords(enWords);
      setG1MatchedRu([]);
      setG1SelectedRu(null);
      setG1SelectedEn(null);
      setSpeech(
        "Розовый словарь! Нажми на русское слово, а затем на его английский перевод! Давай объединим их!",
        "thinking"
      );
    } else if (levelId === 2) {
      setTotalQuestions(LEVEL2_DATA.length);
      const currentQ = LEVEL2_DATA[0];
      setG2BuiltWord([]);
      setG2Scrambled([...currentQ.scrambledLetters]);
      setSpeech(
        `Собери слово по буквам: '${currentQ.russian}' (${currentQ.russianDesc}). Нажимай на розовые буковки!`,
        "thinking"
      );
    } else if (levelId === 3) {
      setTotalQuestions(LEVEL3_DATA.length);
      const firstQ = LEVEL3_DATA[0];
      setSpeech(
        `Лови вкуснятину! Найди перевод для слова '${firstQ.russian}' и нажми на правильный шарик!`,
        "thinking"
      );
    } else if (levelId === 4) {
      setTotalQuestions(LEVEL4_DATA.length);
      const firstQ = LEVEL4_DATA[0];
      setSpeech(
        `Правда ли, что английское слово '${firstQ.englishPhrase}' переводится как '${firstQ.russianTranslation}'? Нажимай Да или Нет!`,
        "thinking",
        firstQ.englishPhrase
      );
    } else if (levelId === 5) {
      setTotalQuestions(LEVEL5_DATA.length);
      const firstQ = LEVEL5_DATA[0];
      setSpeech(
        `Ого, кто это? Посмотри на веселый смайлик и выбери правильный перевод слова '${firstQ.russian}'!`,
        "thinking"
      );
    } else if (levelId === 6) {
      setTotalQuestions(1);
      const initialCards = getLevel6Cards();
      setG6Cards(initialCards);
      setG6FirstSelected(null);
      setG6SecondSelected(null);
      setG6MatchCount(0);
      setG6FlipsCount(0);
      setSpeech(
        "Карточки Памяти! Ищи пары чисел, например 'One' и 'Один'. Переворачивай розовые карты!",
        "thinking"
      );
    } else if (levelId === 7) {
      setTotalQuestions(LEVEL7_DATA.length);
      const firstQ = LEVEL7_DATA[0];
      setSpeech(
        `Слово '${firstQ.sentence}' переводится как '${firstQ.russian}'. Какая гласная буква пропущена?`,
        "thinking"
      );
    } else if (levelId === 8) {
      setTotalQuestions(LEVEL8_DATA.length);
      const firstQ = LEVEL8_DATA[0];
      setSpeech(
        `Послушай меня внимательно! Нажми кнопку проигрывания и выбери правильный русский перевод слова.`,
        "thinking",
        firstQ.englishWord
      );
    } else if (levelId === 9) {
      setTotalQuestions(LEVEL9_DATA.length);
      const firstQ = LEVEL9_DATA[0];
      setG9PlacedWords([]);
      setG9Scrambled([...firstQ.scrambledCards]);
      setSpeech(
        `Переведи фразу: '${firstQ.russianSentence}'. Нажимай на карточки со словами по порядку!`,
        "thinking"
      );
    } else if (levelId === 10) {
      setTotalQuestions(LEVEL10_DATA.length);
      const firstQ = LEVEL10_DATA[0];
      setSpeech(
        `Добро пожаловать на Большой Финал! Докажи, что ты лучший ученик! Тест: ${firstQ.prompt}`,
        "thinking"
      );
    }
  };

  const handleSuccessFeedback = (customSpeech: string, speakVal?: string) => {
    playSound("correct");
    setShowAnswerFeedback("correct");
    setAnswersCorrect((prev) => prev + 1);
    setSpeech(customSpeech, "happy", speakVal);
  };

  const handleFailFeedback = (customSpeech: string) => {
    playSound("incorrect");
    setShowAnswerFeedback("incorrect");
    setSpeech(customSpeech, "sad");
  };

  const proceedNext = () => {
    setShowAnswerFeedback(null);
    const nextIdx = currentIdx + 1;

    if (nextIdx >= totalQuestions) {
      finishGame();
      return;
    }

    setCurrentIdx(nextIdx);

    if (levelId === 2) {
      const q = LEVEL2_DATA[nextIdx];
      setG2BuiltWord([]);
      setG2Scrambled([...q.scrambledLetters]);
      setSpeech(`Супер! Следующее слово: '${q.russian}' (${q.russianDesc}). Собери его!`, "thinking");
    } else if (levelId === 3) {
      const q = LEVEL3_DATA[nextIdx];
      setSpeech(`Так держать! Как мы переведем '${q.russian}'? Выбирай шарик!`, "thinking");
    } else if (levelId === 4) {
      const q = LEVEL4_DATA[nextIdx];
      setSpeech(
        `Продолжаем! Переводится ли '${q.englishPhrase}' как '${q.russianTranslation}'?`,
        "neutral",
        q.englishPhrase
      );
    } else if (levelId === 5) {
      const q = LEVEL5_DATA[nextIdx];
      setSpeech(`Класс! Какой перевод правильный для картинки '${q.emoji} ${q.russian}'?`, "thinking");
    } else if (levelId === 7) {
      const q = LEVEL7_DATA[nextIdx];
      setSpeech(
        `Заполни пропуск: '${q.sentence}' означает '${q.russian}'. Какая буква потерялась?`,
        "thinking"
      );
    } else if (levelId === 8) {
      const q = LEVEL8_DATA[nextIdx];
      setSpeech(`Слушай новый звук! Нажми на рупор и угадай русский перевод.`, "thinking", q.englishWord);
    } else if (levelId === 9) {
      const q = LEVEL9_DATA[nextIdx];
      setG9PlacedWords([]);
      setG9Scrambled([...q.scrambledCards]);
      setSpeech(`Отличный ход! Теперь переведи фразу: '${q.russianSentence}'`, "thinking");
    } else if (levelId === 10) {
      const q = LEVEL10_DATA[nextIdx];
      setSpeech(`Идем без ошибок! Твой вопрос: ${q.prompt}`, "neutral");
    }
  };

  const finishGame = () => {
    const finalScore = (answersCorrect / totalQuestions) * 100;
    const gems = Math.round((answersCorrect / totalQuestions) * 15) + 5;
    playSound("success");
    onComplete(finalScore, gems);
  };

  const handleG1SelectRu = (word: string) => {
    playSound("click");
    if (g1MatchedRu.includes(word)) return;
    setG1SelectedRu(word);

    if (g1SelectedEn) {
      checkG1Match(word, g1SelectedEn);
    }
  };

  const handleG1SelectEn = (word: string) => {
    playSound("click");
    speakWord(word);
    setG1SelectedEn(word);

    if (g1SelectedRu) {
      checkG1Match(g1SelectedRu, word);
    }
  };

  const checkG1Match = (ru: string, en: string) => {
    const pair = LEVEL1_DATA.pairs.find((p) => p.russian === ru && p.english === en);
    if (pair) {
      const nextMatched = [...g1MatchedRu, ru];
      setG1MatchedRu(nextMatched);
      setG1SelectedRu(null);
      setG1SelectedEn(null);
      playSound("pop");
      setSpeech(`Ура! Верная пара: '${ru}' = '${en}'! Идеально!`, "happy", en);

      if (nextMatched.length === LEVEL1_DATA.pairs.length) {
        setAnswersCorrect(1);
        handleSuccessFeedback("Удивительно! Ты соединил абсолютно все слова правильно!", "Pink");
      }
    } else {
      playSound("incorrect");
      setG1SelectedRu(null);
      setG1SelectedEn(null);
      setSpeech(`Ой! '${ru}' и '${en}' не пара у нас. Попробуй сопоставить заново!`, "sad");
    }
  };

  const handleG2LetterClick = (letter: string, index: number) => {
    playSound("click");
    const nextBuilt = [...g2BuiltWord, letter];
    setG2BuiltWord(nextBuilt);

    const nextScrambled = [...g2Scrambled];
    nextScrambled.splice(index, 1);
    setG2Scrambled(nextScrambled);

    const q = LEVEL2_DATA[currentIdx];
    if (nextBuilt.join("") === q.correctWord) {
      handleSuccessFeedback(
        `Отлично собрано! '${q.correctWord}' переводится как '${q.russian}'! Садись, пять!`,
        q.correctWord
      );
    } else if (nextBuilt.length === q.correctWord.length) {
      handleFailFeedback(
        `Ой-ой! Получилось '${nextBuilt.join("")}', но Розовая Пантера загадала '${q.correctWord}'! Пойдем дальше.`
      );
    }
  };

  const handleG2Reset = () => {
    playSound("click");
    const q = LEVEL2_DATA[currentIdx];
    setG2BuiltWord([]);
    setG2Scrambled([...q.scrambledLetters]);
    setSpeech(`Сброшено! Давай попробуем собрать заново слово '${q.russian}'!`, "thinking");
  };

  const handleG3Choice = (option: { text: string; isCorrect: boolean }) => {
    playSound("pop");
    const q = LEVEL3_DATA[currentIdx];
    if (option.isCorrect) {
      handleSuccessFeedback(
        `Ловко! Верно: '${q.russian}' на английском будет '${option.text}'! Лови звездочку! ⭐`,
        option.text
      );
    } else {
      const correctOption = q.options.find((o) => o.isCorrect)?.text;
      handleFailFeedback(
        `Бабах... Этот шарик лопнул на удачу! Правильный перевод: '${correctOption}'.`
      );
    }
  };

  const handleG4Choice = (answer: boolean) => {
    playSound("click");
    const q = LEVEL4_DATA[currentIdx];
    if (q.isCorrect === answer) {
      handleSuccessFeedback(
        `Да! Ты абсолютно прав! '${q.englishPhrase}' действительно переводится как '${q.russianTranslation}'.`,
        q.englishPhrase
      );
    } else {
      handleFailFeedback(
        `Ошибка! На самом деле это было ${
          q.isCorrect ? "правдой" : "ложью"
        }! Будь внимательнее, ученик.`
      );
    }
  };

  const handleG5Choice = (option: string) => {
    playSound("click");
    const q = LEVEL5_DATA[currentIdx];
    if (option === q.correctAnswer) {
      handleSuccessFeedback(
        `Конечно! Пантера рада! Эмодзи '${q.emoji}' — это '${q.correctAnswer}'!`,
        q.correctAnswer
      );
    } else {
      handleFailFeedback(
        `Ой! '${q.russian}' — это '${q.correctAnswer}', а не '${option}'! Запомни это слово.`
      );
    }
  };

  const handleG6CardFlip = (index: number) => {
    if (
      g6Cards[index].isFlipped ||
      g6Cards[index].isMatched ||
      g6FirstSelected === index ||
      g6SecondSelected === index
    ) {
      return;
    }

    playSound("flip");
    setG6FlipsCount((prev) => prev + 1);

    if (g6Cards[index].language === "en") {
      speakWord(g6Cards[index].word);
    }

    const updated = [...g6Cards];
    updated[index].isFlipped = true;
    setG6Cards(updated);

    if (g6FirstSelected === null) {
      setG6FirstSelected(index);
    } else {
      setG6SecondSelected(index);
      setTimeout(() => {
        checkG6Match(g6FirstSelected, index);
      }, 950);
    }
  };

  const checkG6Match = (firstIdx: number, secondIdx: number) => {
    const card1 = g6Cards[firstIdx];
    const card2 = g6Cards[secondIdx];
    const updatedCards = [...g6Cards];

    const isMatch = card1.matchValue === card2.word && card1.language !== card2.language;

    if (isMatch) {
      playSound("correct");
      updatedCards[firstIdx].isMatched = true;
      updatedCards[secondIdx].isMatched = true;
      setG6Cards(updatedCards);
      
      const newMatchCount = g6MatchCount + 1;
      setG6MatchCount(newMatchCount);
      setSpeech(`Прекрасная пара найдена! '${card1.word}' и '${card2.word}' совпали!`, "happy");

      if (newMatchCount >= 5) {
        setAnswersCorrect(1);
        handleSuccessFeedback("Фантастика! Ты открыл все карточки памяти! Твоя оценка: Отлично!", "Five");
      }
    } else {
      playSound("incorrect");
      updatedCards[firstIdx].isFlipped = false;
      updatedCards[secondIdx].isFlipped = false;
      setG6Cards(updatedCards);
      setSpeech("Упс! Карты закрылись, попробуй вспомнить, где они лежали!", "sad");
    }

    setG6FirstSelected(null);
    setG6SecondSelected(null);
  };

  const handleG7Choice = (letter: string) => {
    playSound("click");
    const q = LEVEL7_DATA[currentIdx];
    if (letter === q.missingChar) {
      handleSuccessFeedback(
        `Верно! Получилось слово '${q.fullCorrectWord}' (${q.russian})!`,
        q.fullCorrectWord
      );
    } else {
      handleFailFeedback(
        `Увы! Правильная буква была '${q.missingChar}', получилось бы слово '${q.fullCorrectWord}'.`
      );
    }
  };

  const handleG8Speak = () => {
    const q = LEVEL8_DATA[currentIdx];
    speakWord(q.englishWord);
    setSpeech("Слушаем внимательно... Какое слово я произнесла?", "thinking", q.englishWord);
  };

  const handleG8Choice = (russianChoice: string) => {
    playSound("click");
    const q = LEVEL8_DATA[currentIdx];
    if (russianChoice === q.correctRussianAnswer) {
      handleSuccessFeedback(
        `Прекрасно! Ты услышал верно! '${q.englishWord}' — это действительно '${q.correctRussianAnswer}'!`,
        q.englishWord
      );
    } else {
      handleFailFeedback(
        `Эх! Слышалось слово '${q.englishWord}', перевод которого '${q.correctRussianAnswer}'!`
      );
    }
  };

  const handleG9AddCard = (word: string, index: number) => {
    playSound("click");
    setG9PlacedWords([...g9PlacedWords, word]);
    
    const nextScrambled = [...g9Scrambled];
    nextScrambled.splice(index, 1);
    setG9Scrambled(nextScrambled);
  };

  const handleG9RemovePlaced = (word: string, index: number) => {
    playSound("click");
    const nextPlaced = [...g9PlacedWords];
    nextPlaced.splice(index, 1);
    setG9PlacedWords(nextPlaced);

    setG9Scrambled([...g9Scrambled, word]);
  };

  const handleG9Check = () => {
    const q = LEVEL9_DATA[currentIdx];
    const userSentenceStr = g9PlacedWords.join(" ").toLowerCase();
    const correctStr = q.correctSentence.join(" ").toLowerCase();

    if (userSentenceStr === correctStr) {
      handleSuccessFeedback(
        `Какая красивая фраза! Ты настоящий полиглот: '${q.correctSentence.join(" ")}'`,
        q.correctSentence.join(" ")
      );
    } else {
      handleFailFeedback(
        `Почти! Правильный порядок: '${q.correctSentence.join(" ")}'. Давай запомним это.`
      );
    }
  };

  const handleG10Choice = (choiceIndex: number) => {
    playSound("click");
    const q = LEVEL10_DATA[currentIdx];
    if (choiceIndex === q.correctIndex) {
      handleSuccessFeedback(`Браво! Это абсолютно правильный ответ на сложный вопрос!`, q.options[choiceIndex]);
    } else {
      handleFailFeedback(
        `Ох! Правильный ответ был: '${q.options[q.correctIndex]}'. Но ты все равно молодец!`
      );
    }
  };

  return (
    <div className="flex flex-col flex-1" id="active-game-wrapper">
      <div className="flex items-center justify-between px-3 py-2 bg-pink-50 rounded-2xl mb-3 border-2 border-pink-200 shadow-[2px_2px_0px_0px_rgba(244,63,94,0.08)]" id="game-controls-header">
        <button
          onClick={onExit}
          className="flex items-center gap-1 text-[11px] font-black uppercase text-pink-700 hover:text-pink-900 bg-pink-100 hover:bg-pink-200 py-1 px-2.5 rounded-xl border-b-2 border-pink-300 active:border-b-0 active:translate-y-[2px] transition-all cursor-pointer"
          id="exit-to-map-btn"
        >
          <Home className="w-3 h-3 text-pink-600" /> На карту
        </button>
        <span className="text-[10px] bg-pink-600 text-white font-extrabold px-2.5 py-0.5 rounded-lg border border-pink-700 uppercase tracking-wider select-none" id="progress-indicator">
          Миссия {levelId} / Шаг {currentIdx + 1} из {totalQuestions}
        </span>
      </div>

      <div className="flex-1 flex flex-col justify-center min-h-[250px] relative mt-1 bg-white p-4 rounded-3xl border-2 border-pink-200 shadow-[4px_4px_0px_0px_rgba(244,63,94,0.1)]" id="game-playground-area">
        <AnimatePresence mode="wait">
          {showAnswerFeedback ? (
            <motion.div
              key="feedback"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center justify-center text-center p-6 min-h-[250px]"
              id="feedback-popup-overlay"
            >
              {showAnswerFeedback === "correct" ? (
                <>
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-600 mb-4 animate-bounce">
                    <Check className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-black text-green-700 mb-2">ВЕРНО!</h3>
                  <p className="text-xs sm:text-sm text-gray-500 max-w-xs mb-6">
                    Розовая Пантера счастлива и дарит тебе пять звезд! Пошли дальше!
                  </p>
                </>
              ) : (
                <>
                  <div className="w-16 h-16 rounded-full bg-rose-100 flex items-center justify-center text-rose-500 mb-4 animate-pulse">
                    <X className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-black text-rose-600 mb-2">ОЙ! ПОПРОБУЙ ЕЩЕ!</h3>
                  <p className="text-xs sm:text-sm text-gray-500 max-w-xs mb-6">
                    Даже лучшие сыщики делают ошибки! Запомни правильный вариант!
                  </p>
                </>
              )}

              <button
                onClick={proceedNext}
                className="w-full max-w-xs py-2.5 px-6 rounded-2xl font-black text-xs sm:text-sm text-white shadow bg-pink-500 hover:bg-pink-600 border-b-4 border-pink-700 active:border-b-0 active:translate-y-[4px] transition-all flex items-center justify-center gap-2 cursor-pointer"
                id="next-step-btn"
              >
                Продолжить <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="gameplay"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="w-full flex flex-col justify-center gap-4"
              id="active-question-card"
            >
              {/* LEVEL 1: DRAG & MATCH DICTIONARY */}
              {levelId === 1 && (
                <div className="flex flex-col gap-3" id="level1-playground">
                  <p className="text-[11px] text-gray-400 font-bold text-center uppercase tracking-wider mb-2">
                    Сопоставь левое русское слово со словом справа:
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <h4 className="text-xs font-bold text-gray-400 text-center uppercase">РУССКИЙ</h4>
                      {g1LeftWords.map((word) => {
                        const isMatched = g1MatchedRu.includes(word);
                        const isSelected = g1SelectedRu === word;
                        return (
                          <button
                            key={word}
                            onClick={() => handleG1SelectRu(word)}
                            disabled={isMatched}
                            className={`w-full py-2 px-2.5 rounded-xl border-2 text-xs sm:text-[13px] font-black transition-all text-left flex items-center justify-between select-none ${
                              isMatched
                                ? "bg-pink-50 border-pink-100 text-pink-300 line-through cursor-not-allowed opacity-50 shadow-inner"
                                : isSelected
                                ? "bg-pink-500 text-white border-pink-700 scale-[1.02] shadow"
                                : "bg-white text-gray-700 border-pink-100 hover:bg-pink-50 hover:border-pink-300 shadow-sm cursor-pointer"
                            }`}
                            id={`l1-ru-${word}`}
                          >
                            <span>{word}</span>
                            {isMatched && <Check className="w-4 h-4 text-pink-500 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex flex-col gap-2">
                      <h4 className="text-xs font-bold text-gray-400 text-center uppercase">ENGLISH</h4>
                      {g1RightWords.map((word) => {
                        const pairedRu = LEVEL1_DATA.pairs.find((p) => p.english === word)?.russian || "";
                        const isMatched = g1MatchedRu.includes(pairedRu);
                        const isSelected = g1SelectedEn === word;
                        return (
                          <button
                            key={word}
                            onClick={() => handleG1SelectEn(word)}
                            disabled={isMatched}
                            className={`w-full py-2 px-2.5 rounded-xl border-2 text-xs sm:text-[13px] font-black transition-all text-left flex items-center justify-between select-none ${
                              isMatched
                                ? "bg-pink-50 border-pink-100 text-pink-300 opacity-50 cursor-not-allowed shadow-inner"
                                : isSelected
                                ? "bg-pink-500 text-white border-pink-700 scale-[1.02] shadow"
                                : "bg-white text-gray-700 border-pink-100 hover:bg-pink-50 hover:border-pink-300 shadow-sm cursor-pointer"
                            }`}
                            id={`l1-en-${word}`}
                          >
                            <span>{word}</span>
                            {isMatched && <Check className="w-4 h-4 text-pink-500 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* LEVEL 2: WORD SCRAMBLE */}
              {levelId === 2 && (
                <div className="flex flex-col items-center gap-4 text-center" id="level2-playground">
                  <div className="mb-2">
                    <span className="text-xs font-bold text-pink-500 tracking-wider uppercase">Переведи слово</span>
                    <h2 className="text-2xl font-black text-pink-800">{LEVEL2_DATA[currentIdx].russian}</h2>
                    <p className="text-xs text-gray-400 font-medium italic">Подсказка: {LEVEL2_DATA[currentIdx].russianDesc}</p>
                  </div>

                  <div className="flex gap-2 min-h-[48px] py-1.5 px-4 bg-pink-50 rounded-2xl items-center border-2 border-pink-200/60 w-full justify-center flex-wrap select-none shadow-inner">
                    {LEVEL2_DATA[currentIdx].correctWord.split("").map((_, i) => (
                      <span
                        key={i}
                        className="w-8 h-8 flex items-center justify-center bg-white border-2 border-pink-300 rounded-xl text-pink-600 font-black uppercase select-none shadow-sm text-sm"
                      >
                        {g2BuiltWord[i] || ""}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 justify-center mt-1.5 max-w-sm select-none">
                    {g2Scrambled.map((letter, i) => (
                      <button
                        key={`${letter}-${i}`}
                        onClick={() => handleG2LetterClick(letter, i)}
                        className="w-10 h-10 rounded-xl bg-white text-pink-600 font-black text-sm shadow border-2 border-pink-200 border-b-4 active:border-b-2 active:translate-y-[2px] transition-all cursor-pointer"
                        id={`l2-letter-${letter}-${i}`}
                      >
                        {letter}
                      </button>
                    ))}
                  </div>

                  <div className="mt-2 w-full flex justify-end">
                    <button
                      onClick={handleG2Reset}
                      className="text-xs text-pink-600 hover:text-pink-800 flex items-center gap-1 font-bold underline decoration-dotted cursor-pointer"
                      id="reset-word-scramble"
                    >
                      <RotateCcw className="w-3 h-3" /> Сбросить буквы
                    </button>
                  </div>
                </div>
              )}

              {/* LEVEL 3: BALLOON POP */}
              {levelId === 3 && (
                <div className="flex flex-col items-center gap-4 text-center" id="level3-playground">
                  <div className="mb-1">
                    <span className="text-xs font-bold text-pink-500 tracking-wider">ЛОПНИ ШАРИК</span>
                    <h2 className="text-2xl font-black text-rose-700">{LEVEL3_DATA[currentIdx].russian}</h2>
                  </div>

                  <div className="grid grid-cols-2 gap-3 w-full max-w-sm mt-2 select-none">
                    {LEVEL3_DATA[currentIdx].options.map((option, idx) => {
                      const colors = [
                        "from-pink-400 to-pink-500 border-pink-600",
                        "from-rose-400 to-rose-500 border-rose-600",
                        "from-pink-300 to-rose-400 border-rose-500",
                        "from-fuchsia-400 to-pink-500 border-pink-600",
                      ];
                      return (
                        <div key={idx} className="relative group">
                          <button
                            onClick={() => handleG3Choice(option)}
                            className={`w-full min-h-[52px] rounded-2xl bg-gradient-to-br ${colors[idx % colors.length]} font-black text-xs sm:text-sm tracking-wide text-white border-2 border-b-4 hover:brightness-105 active:border-b-2 active:translate-y-[2px] transition-all text-center flex flex-col items-center justify-center relative p-2 cursor-pointer shadow-md`}
                            id={`l3-balloon-${idx}`}
                          >
                            <span className="relative z-10">{option.text}</span>
                            <div className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-inherit rotate-45 rounded"></div>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* LEVEL 4: TRUE / FALSE */}
              {levelId === 4 && (
                <div className="flex flex-col items-center gap-3 text-center" id="level4-playground">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block">Верно ли утверждение?</span>
                  
                  <div className="w-full bg-pink-50/50 p-6 rounded-2xl border border-pink-100 my-2">
                    <h2 className="text-2xl font-black text-pink-700">{LEVEL4_DATA[currentIdx].englishPhrase}</h2>
                    <div className="text-xs text-gray-400 font-bold my-1">значит ли</div>
                    <div className="text-lg font-black text-gray-700">"{LEVEL4_DATA[currentIdx].russianTranslation}"</div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 w-full max-w-xs mt-2 select-none">
                    <button
                      onClick={() => handleG4Choice(true)}
                      className="py-3 px-3 rounded-2xl bg-green-500 hover:bg-green-600 text-white font-extrabold text-xs tracking-wider border-b-4 border-green-700 active:border-b-2 active:translate-y-[2px] transition-all cursor-pointer shadow-md"
                      id="l4-btn-true"
                    >
                      ПРАВДА 👍
                    </button>
                    <button
                      onClick={() => handleG4Choice(false)}
                      className="py-3 px-3 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white font-extrabold text-xs tracking-wider border-b-4 border-rose-700 active:border-b-2 active:translate-y-[2px] transition-all cursor-pointer shadow-md"
                      id="l4-btn-false"
                    >
                      ЛОЖЬ 👎
                    </button>
                  </div>
                </div>
              )}

              {/* LEVEL 5: EMOJI GUESS */}
              {levelId === 5 && (
                <div className="flex flex-col items-center gap-3 text-center" id="level5-playground">
                  <div className="relative">
                    <span className="text-xs font-bold text-pink-500 tracking-wider uppercase block">Кто это?</span>
                    <div className="text-6xl my-2 p-3 bg-pink-50 rounded-full w-24 h-24 flex items-center justify-center mx-auto border-2 border-dotted border-pink-300">
                      {LEVEL5_DATA[currentIdx].emoji}
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-gray-700">Угадай перевод слова <span className="text-pink-600 font-black font-sans">"{LEVEL5_DATA[currentIdx].russian}"</span>:</h3>

                  <div className="grid grid-cols-2 gap-2.5 w-full max-w-sm mt-1 select-none">
                    {LEVEL5_DATA[currentIdx].options.map((option, idx) => (
                      <button
                        key={option}
                        onClick={() => handleG5Choice(option)}
                        className="py-2.5 px-2 rounded-xl bg-white border-2 border-pink-100 text-gray-700 font-black hover:border-pink-300 border-b-4 active:border-b-2 active:translate-y-[2px] transition-all text-xs cursor-pointer shadow-sm"
                        id={`l5-opt-${idx}`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* LEVEL 6: MEMORY MATCH */}
              {levelId === 6 && (
                <div className="flex flex-col items-center gap-3" id="level6-playground">
                  <p className="text-[11px] text-gray-400 font-bold text-center uppercase tracking-wider mb-1">
                    Найди пары числительных (Кликов: {g6FlipsCount}):
                  </p>
                  
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5 md:gap-3 w-full max-w-sm sm:max-w-2xl">
                    {g6Cards.map((card, idx) => {
                      const isOpen = card.isFlipped || card.isMatched;
                      return (
                        <button
                          key={card.id}
                          onClick={() => handleG6CardFlip(idx)}
                          className={`aspect-[4/3] rounded-2xl border-2 flex items-center justify-center text-center font-extrabold text-xs p-1 transition-all duration-300 relative select-none cursor-pointer ${
                            isOpen
                              ? card.isMatched
                                ? "bg-rose-50 border-pink-100 text-pink-300 cursor-default opacity-40 line-through shadow-inner"
                                : "bg-pink-500 text-white border-pink-700 border-b-4"
                              : "bg-white text-pink-500 border-pink-200 border-b-4 hover:border-pink-300 shadow-sm"
                          }`}
                          id={`l6-card-${idx}`}
                        >
                          {isOpen ? (
                            <span className="tracking-wide select-none">
                              {card.word}
                              <div className="text-[9px] uppercase font-bold text-pink-200">
                                {card.language}
                              </div>
                            </span>
                          ) : (
                            <span className="text-xl">🐾</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* LEVEL 7: FILL IN THE BLANK */}
              {levelId === 7 && (
                <div className="flex flex-col items-center gap-4 text-center" id="level7-playground">
                  <div>
                    <span className="text-xs font-bold text-pink-500 tracking-wider uppercase">Какая буква потеряна?</span>
                    <p className="text-xs text-gray-400 font-semibold mb-2">Перевод: "{LEVEL7_DATA[currentIdx].russian}"</p>
                  </div>

                  <div className="text-3xl font-black tracking-widest text-[#d946ef] bg-pink-50 py-3 px-8 rounded-2xl border border-pink-200 uppercase">
                    {LEVEL7_DATA[currentIdx].sentence}
                  </div>

                  <div className="grid grid-cols-4 gap-2 w-full max-w-xs mt-2 select-none">
                    {LEVEL7_DATA[currentIdx].options.map((letter) => (
                      <button
                        key={letter}
                        onClick={() => handleG7Choice(letter)}
                        className="py-2.5 px-3 rounded-xl bg-white text-pink-700 font-black text-base shadow border-2 border-pink-200 border-b-4 active:border-b-2 active:translate-y-[2px] transition-all cursor-pointer"
                        id={`l7-letter-${letter}`}
                      >
                        {letter}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* LEVEL 8: SPEAK SPEAK AUDIO */}
              {levelId === 8 && (
                <div className="flex flex-col items-center gap-3 text-center" id="level8-playground">
                  <span className="text-xs font-bold text-pink-500 uppercase tracking-widest">Голос Розовой Пантеры</span>
                  
                  <button
                    onClick={handleG8Speak}
                    className="w-16 h-16 rounded-2xl bg-pink-500 hover:bg-pink-600 border-2 border-pink-600 text-white my-2 flex items-center justify-center cursor-pointer shadow-[3px_3px_0px_0px_rgba(244,63,94,0.15)] border-b-4 active:border-b-2 active:translate-y-[2px] transition-all"
                    id="listen-audio-word-btn"
                  >
                    <Volume2 className="w-8 h-8" />
                  </button>
                  
                  <p className="text-[10px] font-bold text-gray-400">Нажми, чтобы Розовая Пантера произнесла слово!</p>

                  <h3 className="text-xs font-black text-gray-650 mt-1">Как переводится это слово?</h3>

                  <div className="grid grid-cols-2 gap-2.5 w-full max-w-sm select-none">
                    {LEVEL8_DATA[currentIdx].russianOptions.map((choice) => (
                      <button
                        key={choice}
                        onClick={() => handleG8Choice(choice)}
                        className="py-2.5 px-2 rounded-xl bg-white border-2 border-pink-100 hover:border-pink-300 text-gray-700 font-black text-xs border-b-4 active:border-b-2 active:translate-y-[2px] transition-all cursor-pointer shadow-sm"
                        id={`l8-choice-${choice}`}
                      >
                        {choice}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* LEVEL 9: SENTENCE BUILDER */}
              {levelId === 9 && (
                <div className="flex flex-col items-center gap-3" id="level9-playground">
                  <div className="text-center mb-1">
                    <span className="text-xs font-bold text-pink-500 tracking-wider uppercase">Конструктор предложений</span>
                    <h3 className="text-base sm:text-lg font-black text-gray-800">"{LEVEL9_DATA[currentIdx].russianSentence}"</h3>
                  </div>

                  <div className="w-full min-h-[54px] p-2.5 p-3 border-2 border-dashed border-pink-300 rounded-2xl flex flex-wrap gap-1.5 items-center justify-center bg-pink-50 select-none shadow-inner">
                    {g9PlacedWords.length === 0 ? (
                      <span className="text-[10px] text-gray-400 font-bold italic">Нажимай на слова внизу, чтобы построить красивую фразу!</span>
                    ) : (
                      g9PlacedWords.map((word, index) => (
                        <button
                          key={`${word}-${index}`}
                          onClick={() => handleG9RemovePlaced(word, index)}
                          className="py-1 px-2.5 bg-pink-500 text-white rounded-xl text-[11px] font-extrabold flex items-center gap-1 border-b-2 border-pink-700 active:border-b-0 active:translate-y-[2px] cursor-pointer shadow-sm"
                          id={`l9-placed-${index}`}
                        >
                          {word} <X className="w-2.5 h-2.5 text-pink-200 shrink-0" />
                        </button>
                      ))
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 justify-center mt-1 select-none">
                    {g9Scrambled.map((word, index) => (
                      <button
                        key={`${word}-${index}`}
                        onClick={() => handleG9AddCard(word, index)}
                        className="py-1.5 px-2.5 bg-white border-2 border-pink-200 rounded-xl text-[11px] font-black text-[#7c2d12] border-b-4 active:border-b-2 active:translate-y-[2px] cursor-pointer shadow-sm"
                        id={`l9-scrambled-${index}`}
                      >
                        {word}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={handleG9Check}
                    disabled={g9PlacedWords.length === 0}
                    className="mt-3 w-full max-w-xs py-2 px-6 rounded-2xl text-xs sm:text-sm font-black text-white shadow-md transition-all cursor-pointer bg-pink-500 border-b-4 border-pink-700 active:border-b-0 active:translate-y-[4px]"
                    id="check-sentence-btn"
                  >
                    Проверить ответ 👍
                  </button>
                </div>
              )}

              {/* LEVEL 10: FINALE RECAP QUIZ */}
              {levelId === 10 && (
                <div className="flex flex-col items-center gap-3 text-center" id="level10-playground">
                  <div className="p-3 mb-1 bg-pink-50 border-2 border-pink-200 rounded-2xl w-full select-none">
                    <span className="text-[10px] font-black text-[#be185d] uppercase tracking-widest block">Итоговый Королевский Вопрос</span>
                    <h2 className="text-sm font-black text-gray-800 leading-normal">{LEVEL10_DATA[currentIdx].prompt}</h2>
                  </div>

                  <div className="flex flex-col gap-2 w-full max-w-md select-none">
                    {LEVEL10_DATA[currentIdx].options.map((option, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleG10Choice(idx)}
                        className="w-full text-left py-2.5 px-4 md:py-4 md:px-5 rounded-xl border-2 border-pink-100 bg-white text-gray-700 font-extrabold text-xs md:text-sm border-b-4 active:border-b-2 active:translate-y-[2px] cursor-pointer transition-all flex items-center justify-between shadow-sm hover:border-pink-300"
                        id={`l10-choice-${idx}`}
                      >
                        <span>{idx + 1}. {option}</span>
                        <div className="w-3.5 h-3.5 rounded-full border border-pink-300 bg-pink-50 shrink-0"></div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

// ==========================================
// 4. MAIN APPLICATION COMPONENT
// ==========================================

const LOCAL_STORAGE_KEY = "pink_panther_english_stats";

const DEFAULT_STATS: UserStats = {
  score: 0,
  completedLevels: [],
  levelScores: {},
  totalCorrect: 0,
  totalAnswered: 0,
  gems: 10,
};

export default function App() {
  const [stats, setStats] = useState<UserStats>(DEFAULT_STATS);
  const [activeLevel, setActiveLevel] = useState<number | null>(null);
  const [showReport, setShowReport] = useState(false);
  const [lastGameScore, setLastGameScore] = useState(0);
  const [lastGemsEarned, setLastGemsEarned] = useState(0);

  // Background music audio control
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [bgAudio] = useState(() => {
    const aud = new Audio("https://vctrdweyephfutfsrqpe.supabase.co/storage/v1/object/public/img/muzyka-iz-rozovoj-pantery.mp3");
    aud.loop = true;
    aud.volume = 0.20; // Soft volume
    return aud;
  });

  // Mascot Guidance speech bubble state
  const [pantherSpeech, setPantherSpeech] = useState<string>(
    "Привет, мой друг! 👋 Я приготовила 10 секретных миссий в сыскной школе английского! Давай начнем наше расследование!"
  );
  const [pantherEmotion, setPantherEmotion] = useState<"neutral" | "happy" | "sad" | "thinking">("neutral");
  const [speakTextVal, setSpeakTextVal] = useState<string | undefined>("Welcome to English with Pink Panther!");

  // Persistent stats loader
  useEffect(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        setStats(JSON.parse(stored));
      }
    } catch (e) {
      console.warn("Could not load local storage data:", e);
    }
  }, []);

  // Music controller effect on unmount
  useEffect(() => {
    return () => {
      bgAudio.pause();
    };
  }, [bgAudio]);

  const saveStats = (newStats: UserStats) => {
    setStats(newStats);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newStats));
    } catch (e) {
      console.warn("Could not write local storage data:", e);
    }
  };

  const handleSelectLevel = (levelId: number) => {
    playSound("click");
    setActiveLevel(levelId);
    setShowReport(false);
    
    // Attempt custom play of panther theme loop on interaction
    if (!isPlayingMusic) {
      bgAudio.play()
        .then(() => setIsPlayingMusic(true))
        .catch(() => {
          // auto-play blocked, which is standard browser behavior
        });
    }
  };

  const handleLevelCompleted = (scorePercentage: number, gemsEarned: number) => {
    if (activeLevel === null) return;

    const nextCompleted = [...stats.completedLevels];
    if (!nextCompleted.includes(activeLevel)) {
      nextCompleted.push(activeLevel);
    }

    const nextScores = { ...stats.levelScores, [activeLevel]: scorePercentage };
    const nextStats: UserStats = {
      ...stats,
      completedLevels: nextCompleted,
      levelScores: nextScores,
      gems: stats.gems + gemsEarned,
      totalCorrect: stats.totalCorrect + 1,
    };

    saveStats(nextStats);
    setLastGameScore(scorePercentage);
    setLastGemsEarned(gemsEarned);
    setShowReport(true);

    const isPerfect = scorePercentage >= 95;
    updateMascot(
      isPerfect 
        ? "ШЕДЕВР! Великий сыщик Пантера похлопывает тебя по плечу! Твоя оценка: СУПЕР ОТЛИЧНО (5+)!"
        : "Поздравляю! Миссия выполнена на славу! Посмотри свой табель успеваемости!",
      isPerfect ? "happy" : "neutral"
    );
  };

  const handleNextLevel = () => {
    if (activeLevel !== null && activeLevel < 10) {
      const nextId = activeLevel + 1;
      setActiveLevel(nextId);
      setShowReport(false);
    } else {
      setActiveLevel(null);
      setShowReport(false);
    }
  };

  const handleResetProgress = () => {
    saveStats(DEFAULT_STATS);
    setActiveLevel(null);
    setShowReport(false);
    updateMascot(
      "Новый лист расследования! Прежние оценки стерты ластиком. Готов начать заново с чистого листа?",
      "neutral"
    );
  };

  const updateMascot = (text: string, emotion: "neutral" | "happy" | "sad" | "thinking", speakWordStr?: string) => {
    setPantherSpeech(text);
    setPantherEmotion(emotion);
    setSpeakTextVal(speakWordStr);
  };

  const handleToggleMusic = () => {
    playSound("click");
    if (isPlayingMusic) {
      bgAudio.pause();
      setIsPlayingMusic(false);
    } else {
      bgAudio.play()
        .then(() => setIsPlayingMusic(true))
        .catch(e => {
          console.warn("Audio Context playback start failed:", e);
        });
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF1F2] py-4 px-2 sm:px-4 flex items-center justify-center font-sans relative overflow-hidden selection:bg-pink-300 selection:text-pink-900" id="main-app-container">
      <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-pink-300/10 blur-3xl rounded-full pointer-events-none"></div>

      <div className="w-full max-w-sm md:max-w-4xl lg:max-w-5xl xl:max-w-6xl bg-white rounded-[2.5rem] shadow-[8px_8px_0px_0px_rgba(244,63,94,0.15)] border-4 border-pink-200 flex flex-col overflow-hidden min-h-[85vh] md:min-h-[88vh] md:my-4 justify-between transition-all duration-300" id="simulated-mobile-frame">
        <header className="p-3 bg-white border-b-2 border-pink-200/85 flex items-center justify-between sticky top-0 z-20 select-none" id="app-header">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-pink-500 border border-pink-600 flex items-center justify-center text-white font-black text-xs shadow-sm hover:scale-105 transition-transform cursor-pointer" onClick={() => updateMascot("🐾 Нажимай на уровни, чтобы собирать сокровища и получать отметки!", "happy")}>
              🐾
            </div>
            <div>
              <div className="text-[9px] uppercase font-black tracking-widest text-pink-600 font-mono leading-none">A0-A1 ENGLISH</div>
              <h1 className="text-xs sm:text-sm font-black text-gray-800 leading-tight">
                Розовая Пантера
              </h1>
            </div>
          </div>

          {/* Music Play/Pause control & Gems badge stack */}
          <div className="flex items-center gap-2" id="header-interactive-controls">
            {/* Music circular status switch */}
            <button
              onClick={handleToggleMusic}
              className={`p-1.5 rounded-lg border-2 transition-all cursor-pointer flex items-center justify-center shadow-sm ${
                isPlayingMusic 
                  ? "bg-pink-100 text-pink-600 border-pink-300 animate-pulse" 
                   : "bg-slate-50 text-slate-400 border-slate-200 hover:text-slate-600"
              }`}
              title={isPlayingMusic ? "Выключить фоновую музыку" : "Включить фоновую музыку"}
              id="bg-music-toggle-btn"
            >
              {isPlayingMusic ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>

            <div className="flex items-center gap-1 bg-pink-50 border-2 border-pink-200 px-2.5 py-0.5 rounded-lg text-[11px] font-black text-pink-600 shadow-sm transition-all" id="gems-status-badge">
              <span className="animate-bounce">💎</span>
              <span>{stats.gems}</span>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-3 bg-[#FFFBFB] flex flex-col" id="main-content-scroll">
          {activeLevel !== null ? (
            /* ACTIVE GAMEPLAY SCREEN (PC + MOBILE ADAPTIVE WRAPPER) */
            <div className="flex flex-col gap-4 max-w-4xl mx-auto w-full h-full justify-between flex-1">
              <PinkPantherHost
                speech={pantherSpeech}
                reaction={pantherEmotion}
                speakText={speakTextVal}
              />
              <div className="flex-1 flex flex-col justify-between" id="active-screen-selector">
                <AnimatePresence mode="wait">
                  <motion.div
                    key="active-gameplay"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex-1 flex flex-col"
                  >
                    {showReport ? (
                      <ScoreReportCard
                        levelId={activeLevel}
                        scorePercentage={lastGameScore}
                        gemsEarned={lastGemsEarned}
                        onNextLevel={handleNextLevel}
                        onClose={() => {
                          setActiveLevel(null);
                          setShowReport(false);
                          updateMascot("Великолепно! Твои оценки зафиксированы в отчете! Выбирай следующую игру!", "happy");
                        }}
                      />
                    ) : (
                      <ActiveGamePlay
                        levelId={activeLevel}
                        onComplete={handleLevelCompleted}
                        onExit={() => {
                          setActiveLevel(null);
                          updateMascot("Мы успешно вышли из расследования на карту! Можешь продолжить в любое время!", "neutral");
                        }}
                        setSpeech={updateMascot}
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          ) : (
            /* MAP / HOME SCREEN IN BENTO LAYOUT (STRETCHES BEAUTIFULLY ON DEKTOP & TABLETS) */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start w-full" id="map-bento-layout">
              {/* Left Console: Mascot & Guides (sticks on top on large displays) */}
              <div className="lg:col-span-5 flex flex-col gap-4 lg:sticky lg:top-2 w-full">
                <PinkPantherHost
                  speech={pantherSpeech}
                  reaction={pantherEmotion}
                  speakText={speakTextVal}
                />
                
                {/* Embedded only for Desktop/Tablet displays so that main map levels are instantly accessible on phones above fold */}
                <div className="hidden lg:block">
                  <AboutPinkGame />
                </div>
              </div>

              {/* Right Console: Map Level Grid Selector */}
              <div className="lg:col-span-7 flex flex-col gap-4 w-full">
                <GameLevelMap
                  stats={stats}
                  onSelectLevel={handleSelectLevel}
                  onResetProgress={handleResetProgress}
                />
                
                {/* Displayed below the list on mobiles to satisfy page weight above fold */}
                <div className="block lg:hidden mt-2">
                  <AboutPinkGame />
                </div>
              </div>
            </div>
          )}
        </main>

        <footer className="py-2.5 px-3 bg-white border-t-2 border-pink-200 text-center text-[9px] font-mono text-pink-500 font-extrabold select-none uppercase tracking-wider" id="app-footer">
          Английский с Розовой Пантерой v1.50 🐾 2026
        </footer>
      </div>
    </div>
  );
}
