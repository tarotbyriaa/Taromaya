/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TranslationDict {
  [key: string]: {
    en: string;
    hi: string;
  };
}

export const translations: TranslationDict = {
  appName: { en: "TAROMAYA", hi: "तारोमाया" },
  tagline: { en: "Mystical Spiritual Super App", hi: "रहस्यमयी आध्यात्मिक सुपर ऐप" },
  guestWelcome: { en: "Welcome seeker, start your cosmic journey", hi: "स्वागत है साधक, अपनी ब्रह्मांडीय यात्रा शुरू करें" },
  dailyTarot: { en: "Daily Tarot", hi: "दैनिक टैरो" },
  newReading: { en: "New Reading", hi: "नया रीडिंग" },
  exploreCards: { en: "Explore Cards", hi: "कार्ड एक्सप्लोर करें" },
  encyclopedia: { en: "Encyclopedia", hi: "ज्ञानकोश" },
  journal: { en: "Journal", hi: "पत्रिका" },
  kundli: { en: "Kundli", hi: "कुंडली" },
  matchMaking: { en: "Match Making", hi: "मिलान (गुण मिलान)" },
  numerology: { en: "Numerology", hi: "अंकशास्त्र" },
  astroAssistant: { en: "AI Astrologer", hi: "एआई ज्योतिषी" },
  panchang: { en: "Daily Panchang", hi: "दैनिक पंचांग" },
  transits: { en: "Planetary Transits", hi: "ग्रह गोचर" },
  learn: { en: "Learning Center", hi: "सीखने का केंद्र" },
  saved: { en: "Saved Reads", hi: "सहेजे गए पाठ" },
  premium: { en: "Taromaya Premium", hi: "तारोमाया प्रीमियम" },
  settings: { en: "Cosmic Settings", hi: "ब्रह्मांडीय सेटिंग्स" },
  admin: { en: "Admin Dashboard", hi: "एडमिन पैनल" },
  enHiToggle: { en: "English ⇄ हिंदी", hi: "हिंदी ⇄ English" },
  loading: { en: "Summoning cosmic energies...", hi: "ब्रह्मांडीय ऊर्जाओं का आह्वान किया जा रहा है..." },
  retry: { en: "Retry", hi: "पुनः प्रयास करें" },
  offlineStatus: { en: "Offline Mode active. Syncing automatically with stars.", hi: "ऑफ़लाइन मोड सक्रिय। सितारों के साथ स्वचालित सिंक।" },
  language: { en: "Language", hi: "भाषा" },
  theme: { en: "Visual Theme", hi: "दृश्य थीम" },
  light: { en: "Cosmic Dawn (Light)", hi: "ब्रह्मांडीय भोर (हल्का)" },
  dark: { en: "Mystic Night (Dark)", hi: "रहस्यमयी रात (गहरा)" },
};

// Tarot Spread Configuration
export interface TarotSpread {
  id: string;
  name: string;
  nameHi: string;
  cardsCount: number;
  layout: "linear" | "cross" | "freestyle";
  meanings: string[];
  meaningsHi: string[];
  description: string;
  descriptionHi: string;
}

export const tarotSpreads: TarotSpread[] = [
  {
    id: "single",
    name: "Single Card Focus",
    nameHi: "एकल कार्ड ध्यान",
    cardsCount: 1,
    layout: "linear",
    meanings: ["Core Energy"],
    meaningsHi: ["मुख्य ऊर्जा"],
    description: "Ideal for a quick daily guidance or direct single question.",
    descriptionHi: "त्वरित दैनिक मार्गदर्शन या सीधे एकल प्रश्न के लिए आदर्श।"
  },
  {
    id: "ppf",
    name: "Past, Present, Future",
    nameHi: "भूत, वर्तमान, भविष्य",
    cardsCount: 3,
    layout: "linear",
    meanings: ["Past Influences", "Present State", "Future Potential"],
    meaningsHi: ["भूतकाल के प्रभाव", "वर्तमान स्थिति", "भविष्य की संभावना"],
    description: "Understand the evolutionary path of your query.",
    descriptionHi: "अपने प्रश्न के विकासवादी पथ को समझें।"
  },
  {
    id: "energy_advice",
    name: "Energy & Advice",
    nameHi: "ऊर्जा और सलाह",
    cardsCount: 2,
    layout: "linear",
    meanings: ["Current Energy", "Divine Advice"],
    meaningsHi: ["वर्तमान ऊर्जा", "दैवीय सलाह"],
    description: "Reveals what you are projecting and how top-tier cosmic wisdom advises to proceed.",
    descriptionHi: "यह दर्शाता है कि आप क्या प्रोजेक्ट कर रहे हैं और ब्रह्मांडीय ज्ञान आगे बढ़ने की क्या सलाह देता है।"
  },
  {
    id: "way_forward",
    name: "The Way Forward",
    nameHi: "आगे का रास्ता",
    cardsCount: 4,
    layout: "linear",
    meanings: ["Where you stand", "The Obstacle", "Action points", "Final Outcome"],
    meaningsHi: ["आप कहां खड़े हैं", "बाधा", "कार्य बिंदु", "अंतिम परिणाम"],
    description: "Deconstruct challenges and get step-by-step actionable advice.",
    descriptionHi: "चुनौतियों का विश्लेषण करें और चरण-दर-चरण व्यावहारिक सलाह प्राप्त करें।"
  },
  {
    id: "relationship",
    name: "Relationship Alignment",
    nameHi: "संबंध संरेखण",
    cardsCount: 5,
    layout: "cross",
    meanings: ["Your perspective", "Their perspective", "Dynamic connection", "Underlying fear", "Future bond"],
    meaningsHi: ["आपका दृष्टिकोण", "उनका दृष्टिकोण", "गतिशील संबंध", "छिपा हुआ डर", "भविष्य का बंधन"],
    description: "An authentic assessment of mutual feelings, blocks, and long-term viability.",
    descriptionHi: "परस्पर भावनाओं, बाधाओं और दीर्घकालिक व्यवहार्यता का एक प्रामाणिक मूल्यांकन।"
  },
  {
    id: "celtic_cross",
    name: "Celtic Cross",
    nameHi: "सेल्टिक क्रॉस",
    cardsCount: 10,
    layout: "cross",
    meanings: [
      "Present Situation", "Crossing Obstacles", "Subconscious Roots",
      "Past Influences", "Conscious Aspirations", "Near Future",
      "Your Power", "External Environment", "Hopes & Fears", "Ultimate Outcome"
    ],
    meaningsHi: [
      "वर्तमान परिस्थिति", "बाधाएं पार करना", "अवचेतन की जड़ें",
      "भूतकाल के प्रभाव", "सचेत आकांक्षाएं", "निकट भविष्य",
      "आपकी शक्ति", "बाहरी वातावरण", "आशाएं और डर", "परम परिणाम"
    ],
    description: "A foundational exhaustive spiritual layout mapping deep layers of life and fate.",
    descriptionHi: "जीवन और भाग्य की गहरी परतों का मानचित्रण करने वाला एक व्यापक आध्यात्मिक लेआउट।"
  }
];

// Tarot Card Data Representation
export interface TarotCard {
  id: number;
  name: string;
  nameHi: string;
  type: "Major" | "Minor";
  suit?: "Wands" | "Cups" | "Swords" | "Pentacles";
  number: number;
  keywords: string[];
  keywordsHi: string[];
  planet?: string;
  planetHi?: string;
  zodiac?: string;
  zodiacHi?: string;
  element: "Fire" | "Water" | "Air" | "Earth" | "Spirit";
  elementHi: "अग्नि" | "जल" | "वायु" | "पृथ्वी" | "आत्मा";
  uprightMeaning: {
    general: string; generalHi: string;
    love: string; loveHi: string;
    career: string; careerHi: string;
    finance: string; financeHi: string;
  };
  reversedMeaning: {
    general: string; generalHi: string;
    love: string; loveHi: string;
    career: string; careerHi: string;
    finance: string; financeHi: string;
  };
  affirmation: string;
  affirmationHi: string;
  imageUrl?: string;
}

// Compact helper to build dynamic data for all 78 Tarot Cards with custom assets
export const getTarotCard = (id: number): TarotCard => {
  // Let's implement full comprehensive 78-card list programmatically
  // We specify core major cards explicitly, and have high quality procedural definitions
  // to avoid missing cards, ensuring perfect coverage from 0 to 77.
  const majorArcanaNames = [
    "Fool", "Magician", "High Priestess", "Empress", "Emperor",
    "Hierophant", "Lovers", "Chariot", "Strength", "Hermit",
    "Wheel of Fortune", "Justice", "Hanged Man", "Death", "Temperance",
    "Devil", "Tower", "Star", "Moon", "Sun", "Judgement", "World"
  ];
  
  const majorArcanaNamesHi = [
    "मूर्ख (The Fool)", "जादूगर (The Magician)", "उच्च पुजारिन (The High Priestess)", 
    "साम्राज्ञी (The Empress)", "सम्राट (The Emperor)", "धर्माधिकारी (The Hierophant)", 
    "प्रेमी (The Lovers)", "रथ (The Chariot)", "बल (The Strength)", "सन्यासी (The Hermit)",
    "भाग्य का पहिया (The Wheel of Fortune)", "न्याय (The Justice)", "लटका हुआ आदमी (The Hanged Man)", 
    "मृत्यु (The Death)", "संयम (The Temperance)", "शैतान (The Devil)", "मीनार (The Tower)", 
    "तारा (The Star)", "चंद्रमा (The Moon)", "सूर्य (The Sun)", "निर्णय (The Judgement)", "विश्व (The World)"
  ];

  const suits: Array<"Wands" | "Cups" | "Swords" | "Pentacles"> = ["Wands", "Cups", "Swords", "Pentacles"];
  const suitNamesHi = ["वैंड्स (इच्छाशक्ति और ऊर्जा)", "कप्स (भावनाएं और प्रेम)", "स्वॉर्ड्स (बुद्धि और संघर्ष)", "पेंटाकल्स (धन और भौतिक स्थिति)"];
  
  const cardRank = [
    "Ace", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten",
    "Page", "Knight", "Queen", "King"
  ];
  const cardRankHi = [
    "इक्का (Ace)", "दुक्की (Two)", "तिक्की (Three)", "चौका (Four)", "पंजों (Five)", 
    "छक्का (Six)", "सत्ता (Seven)", "अट्ठा (Eight)", "नहला (Nine)", "दहला (Ten)",
    "अनुचर (Page)", "योद्धा (Knight)", "रानी (Queen)", "राजा (King)"
  ];

  let cardObj: TarotCard;

  if (id >= 0 && id <= 21) {
    // Major Arcana
    const name = majorArcanaNames[id];
    const nameHi = majorArcanaNamesHi[id];
    const zodiacs = ["Uranus", "Mercury", "Moon", "Venus", "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Jupiter", "Libra", "Neptune", "Scorpio", "Sagittarius", "Capricorn", "Mars", "Aquarius", "Pisces", "Sun", "Pluto", "Saturn"];
    const zodiacsHi = ["अरुण (Uranus)", "बुध (Mercury)", "चंद्र", "शुक्र", "मेष (Aries)", "वृषभ", "मिथुन", "कर्क", "सिंह", "कन्या", "बृहस्पति", "तुला", "वरुण (Neptune)", "वृश्चिक", "धनु", "मकर", "मंगल", "कुंभ", "मीन", "सूर्य", "यम (Pluto)", "शनि"];
    
    cardObj = {
      id,
      name: `The ${name}`,
      nameHi: `${nameHi}`,
      type: "Major",
      number: id,
      keywords: ["Beginnings", "Spiritual Evolution", "Destiny", "Archetypal Pattern"],
      keywordsHi: ["नई शुरुआत", "आध्यात्मिक विकास", "भाग्य", "आदर्श स्वरूप"],
      zodiac: zodiacs[id],
      zodiacHi: zodiacsHi[id],
      element: id % 5 === 0 ? "Spirit" : id % 5 === 1 ? "Fire" : id % 5 === 2 ? "Water" : id % 5 === 3 ? "Air" : "Earth",
      elementHi: id % 5 === 0 ? "आत्मा" : id % 5 === 1 ? "अग्नि" : id % 5 === 2 ? "जल" : id % 5 === 3 ? "वायु" : "पृथ्वी",
      uprightMeaning: {
        general: `Divine flow and central archetypal pattern is unfolding. Card represents deep karmic forces at work.`,
        generalHi: `दिव्य प्रवाह और केंद्रीय आदर्श स्वरूप प्रकट हो रहा है। कार्ड कार्यशील गहरे कर्म बल का प्रतिनिधित्व करता है।`,
        love: `Expect standard evolutionary adjustments. Open your soul to deeper soulmate linkages.`,
        loveHi: `धैर्य रखें, प्रेम जीवन में सकारात्मक बदलाव आने वाले हैं। दिव्य मिलन संभव है।`,
        career: `A major shift aligns with your true cosmic calling. Trust your innate spiritual gifts.`,
        careerHi: `आपका करियर आपके वास्तविक जीवन उद्देश्य के साथ संरेखित हो रहा है। अपने अंतर्ज्ञान पर भरोसा करें।`,
        finance: `Finances are guided by higher purpose. Strive for spiritual abundance over material hoardings.`,
        financeHi: `उच्च उद्देश्य वित्तीय स्थिति का मार्गदर्शन कर रहा है। भौतिक संचय से अधिक आध्यात्मिक प्रचुरता का प्रयास करें।`
      },
      reversedMeaning: {
        general: `Resistance to evolutionary changes. Ground yourself to realign your cosmic compass.`,
        generalHi: `विकासवादी बदलावों का विरोध। ब्रह्मांडीय दिशा-सूचक को पुन: संरेखित करने के लिए खुद को शांत करें।`,
        love: `Misalignment due to unaddressed emotional patterns. Revisit deep assumptions.`,
        loveHi: `अनसुलझी भावनाओं के कारण प्रेम में रुकावटें। अपने दृष्टिकोण पर पुनर्विचार करें।`,
        career: `Temporary blockage. Do not rush into contracts or heavy investments.`,
        careerHi: `अस्थायी बाधा। जल्दबाजी में नए अनुबंध या भारी निवेश न करें।`,
        finance: `Conserve resources. Refrain from speculative risk-taking at this transit node.`,
        financeHi: `संसाधनों का संरक्षण करें। वर्तमान गोचर के समय जोखिम भरे निवेशों से बचें।`
      },
      affirmation: `I am aligned with the divine currents of the cosmos.`,
      affirmationHi: `मैं ब्रह्मांड की दिव्य धाराओं के साथ संरेखित हूँ।`
    };
  } else {
    // Minor Arcana (id 22 to 77)
    const normalizedId = id - 22;
    const suitIndex = Math.floor(normalizedId / 14);
    const rankIndex = normalizedId % 14;
    
    const suit = suits[suitIndex];
    const suitHi = suitNamesHi[suitIndex];
    const rank = cardRank[rankIndex];
    const rankHi = cardRankHi[rankIndex];

    const elements: Array<"Fire" | "Water" | "Air" | "Earth"> = ["Fire", "Water", "Air", "Earth"];
    const elementsHi: Array<"अग्नि" | "जल" | "वायु" | "पृथ्वी"> = ["अग्नि", "जल", "वायु", "पृथ्वी"];
    
    cardObj = {
      id,
      name: `${rank} of ${suit}`,
      nameHi: `${suitHi} का ${rankHi}`,
      type: "Minor",
      suit,
      number: rankIndex + 1,
      keywords: ["Daily dynamic state", "Practical choice", "Elemental influence"],
      keywordsHi: ["दैनिक गतिशील स्थिति", "व्यावहारिक विकल्प", "तत्व प्रभाव"],
      element: elements[suitIndex],
      elementHi: elementsHi[suitIndex],
      uprightMeaning: {
        general: `Practical implementation of ${suit} energies. Represents concrete activities, local relationships, or career projects.`,
        generalHi: `${suitHi} ऊर्जाओं का व्यावहारिक कार्यान्वयन। ठोस गतिविधियों, संबंधों या करियर परियोजनाओं का प्रतिनिधित्व करता है।`,
        love: `Warm communication, local harmony, and practical support between partners.`,
        loveHi: `साझेदारों के बीच मधुर संवाद, आपसी सद्भाव और व्यावहारिक सहयोग।`,
        career: `Active progression. Hard work translates into visible milestones. Stay focused.`,
        careerHi: `करियर में सक्रिय प्रगति। कड़ी मेहनत प्रत्यक्ष मील के पत्थर में बदल रही है। ध्यान केंद्रित रखें।`,
        finance: `Incremental gain. Proper budget management delivers healthy financial buffer.`,
        financeHi: `क्रमशः वित्तीय लाभ। उचित बजट प्रबंधन एक स्वस्थ वित्तीय स्थिति प्रदान करता है।`
      },
      reversedMeaning: {
        general: `Scattered energies. Over-fixation on outcome causes fatigue and small mistakes.`,
        generalHi: `बिखरी हुई ऊर्जाएं। परिणाम पर अत्यधिक ध्यान देने से थकान और छोटी गलतियाँ हो सकती हैं।`,
        love: `Minor communication gap. Speak from of a space of compassion.`,
        loveHi: `मामूली संवाद अंतराल। करुणा और प्रेम के साथ बातचीत करें।`,
        career: `Unfocused efforts need realigning. Set clear timeline variables.`,
        careerHi: `अव्यवस्थित प्रयासों को पुन: संरेखित करने की आवश्यकता है। स्पष्ट समय सीमा निर्धारित करें।`,
        finance: `Unplanned expenditure. Re-evaluate small daily leakages.`,
        financeHi: `नियोजित न किए गए खर्च। अपनी छोटी दैनिक आदतों और खर्चों का पुनर्मूल्यांकन करें।`
      },
      affirmation: `I channel my ${suit} energy to construct a balanced and abundant environment.`,
      affirmationHi: `मैं एक संतुलित और प्रचुर वातावरण के निर्माण के लिए अपनी ऊर्जा को सही दिशा में निर्देशित करता हूँ।`
    };
  }

  // Check and apply custom overrides from localStorage
  if (typeof window !== "undefined") {
    try {
      const overridesStr = localStorage.getItem("taromaya_custom_cards");
      if (overridesStr) {
        const overrides = JSON.parse(overridesStr);
        if (overrides && overrides[id]) {
          const cardOverride = overrides[id];
          cardObj = {
            ...cardObj,
            ...cardOverride,
            uprightMeaning: {
              ...cardObj.uprightMeaning,
              ...(cardOverride.uprightMeaning || {})
            },
            reversedMeaning: {
              ...cardObj.reversedMeaning,
              ...(cardOverride.reversedMeaning || {})
            }
          };
        }
      }
    } catch (err) {
      console.warn("Failed parsing custom cards overrides:", err);
    }
  }

  return cardObj;
};

// Complete list of 78 cards indices
export const ALL_CARD_IDS = Array.from({ length: 78 }, (_, i) => i);

// Planetary Transit Info structure
export interface TransitInfo {
  planet: string;
  planetHi: string;
  sign: string;
  signHi: string;
  degree: number;
  status: "Direct" | "Retrograde" | "Combust" | "Exalted" | "Debilitated";
  statusHi: "मार्गी" | "वक्री" | "अस्त" | "उच्च का" | "नीच का";
  description: string;
  descriptionHi: string;
}

export const sampleTransits: TransitInfo[] = [
  {
    planet: "Sun",
    planetHi: "सूर्य",
    sign: "Gemini",
    signHi: "मिथुन",
    degree: 4.12,
    status: "Direct",
    statusHi: "मार्गी",
    description: "Channels focus on communicative endeavors, logical expansion, and intelligence.",
    descriptionHi: "यह संचार के प्रयासों, तार्किक विस्तार और बुद्धि पर ध्यान केंद्रित करता है।"
  },
  {
    planet: "Moon",
    planetHi: "चंद्रमा",
    sign: "Cancer",
    signHi: "कर्क",
    degree: 21.45,
    status: "Exalted",
    statusHi: "उच्च का",
    description: "Deepens emotional intuition, strengthening home roots, and fostering empathy.",
    descriptionHi: "भावनात्मक अंतर्ज्ञान को गहरा करता है, पारिवारिक संबंधों को मजबूत करता है और सहानुभूति को बढ़ावा देता है।"
  },
  {
    planet: "Mercury",
    planetHi: "बुध",
    sign: "Taurus",
    signHi: "वृषभ",
    degree: 18.06,
    status: "Direct",
    statusHi: "मार्गी",
    description: "Strengthens financial planning, practical conversations, and patience.",
    descriptionHi: "वित्तीय योजना, व्यावहारिक बातचीत और धैर्य को मजबूत करता है।"
  },
  {
    planet: "Venus",
    planetHi: "शुक्र",
    sign: "Cancer",
    signHi: "कर्क",
    degree: 1.33,
    status: "Direct",
    statusHi: "मार्गी",
    description: "Infuses romance with deep care, devotion, and appreciation for artistic craft.",
    descriptionHi: "रोमांस को गहरी देखभाल, समर्पण और कलात्मक कौशल के प्रति सराहना से भर देता है।"
  },
  {
    planet: "Mars",
    planetHi: "मंगल",
    sign: "Aries",
    signHi: "मेष",
    degree: 14.5,
    status: "Exalted",
    statusHi: "उच्च का",
    description: "Unleashes raw energetic force, strategic initiative, and fearlessness.",
    descriptionHi: "अत्यधिक ऊर्जावान शक्ति, रणनीतिक पहल और निडरता को उजागर करता है।"
  },
  {
    planet: "Jupiter",
    planetHi: "बृहस्पति",
    sign: "Taurus",
    signHi: "वृषभ",
    degree: 26.5,
    status: "Direct",
    statusHi: "मार्गी",
    description: "Expands steady financial wisdom, long-term investments, and spiritual comfort.",
    descriptionHi: "स्थिर वित्तीय ज्ञान, दीर्घकालिक निवेश और आध्यात्मिक आराम का विस्तार करता है।"
  },
  {
    planet: "Saturn",
    planetHi: "शनि",
    sign: "Aquarius",
    signHi: "कुंभ",
    degree: 19.12,
    status: "Retrograde",
    statusHi: "वक्री",
    description: "Demands meticulous evaluation of collective responsibility, karma, and disciplines.",
    descriptionHi: "सामूहिक जिम्मेदारी, कर्म और अनुशासन के सावधानीपूर्वक मूल्यांकन की मांग करता है।"
  }
];

export const getPlanetaryTransits = (): TransitInfo[] => {
  if (typeof window !== "undefined") {
    try {
      const stored = localStorage.getItem("taromaya_custom_transits");
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn("Failed parsing custom transits from storage:", e);
    }
  }
  return sampleTransits;
};

// Numerology calculations helper
export interface NumerologyResult {
  lifePath: number;
  destiny: number;
  soulUrge: number;
  personality: number;
  predictions: { en: string; hi: string };
  luckyNumbers: number[];
  luckyColors: { en: string; hi: string };
}

export const getSingleDigit = (num: number): number => {
  while (num > 9 && num !== 11 && num !== 22 && num !== 33) {
    num = num.toString().split('').reduce((acc, digit) => acc + parseInt(digit), 0);
  }
  return num;
};

export const calculateNumerology = (birthDate: string, name: string): NumerologyResult => {
  // Parse birthDate as YYYY-MM-DD or equivalent
  const cleanedDate = birthDate.replace(/[^0-9]/g, "");
  let birthSum = 0;
  for (let i = 0; i < cleanedDate.length; i++) {
    birthSum += parseInt(cleanedDate[i]) || 0;
  }
  const lifePath = getSingleDigit(birthSum);

  // Name calculation logic (using Pythagorean system)
  // A=1, B=2, C=3, D=4, E=5, F=6, G=7, H=8, I=9
  // J=1, K=2, L=3, M=4, N=5, O=6, P=7, Q=8, R=9
  // S=1, T=2, U=3, V=4, W=5, X=6, Y=7, Z=8
  const letterMap: { [key: string]: number } = {
    a: 1, j: 1, s: 1,
    b: 2, k: 2, t: 2,
    c: 3, l: 3, u: 3,
    d: 4, m: 4, v: 4,
    e: 5, n: 5, w: 5,
    f: 6, o: 6, x: 6,
    g: 7, p: 7, y: 7,
    h: 8, q: 8, z: 8,
    i: 9, r: 9
  };

  const vowels = "aeiouy";

  let destinySum = 0;
  let soulUrgeSum = 0;
  let personalitySum = 0;

  const cleanName = name.toLowerCase().replace(/[^a-z]/g, "");
  for (let i = 0; i < cleanName.length; i++) {
    const char = cleanName[i];
    const val = letterMap[char] || 0;
    destinySum += val;
    if (vowels.includes(char)) {
      soulUrgeSum += val;
    } else {
      personalitySum += val;
    }
  }

  const destiny = getSingleDigit(destinySum || 5);
  const soulUrge = getSingleDigit(soulUrgeSum || 4);
  const personality = getSingleDigit(personalitySum || 1);

  const predictions: { [key: number]: { en: string; hi: string } } = {
    1: {
      en: "A year of self-discovery, leadership energy, and bold dynamic starts. Lay fresh structural foundations in finance and personal discipline.",
      hi: "आत्म-खोज, नेतृत्व ऊर्जा और साहसिक गतिशील शुरुआत का वर्ष। वित्त और व्यक्तिगत अनुशासन में नई मजबूत नींव रखें।"
    },
    2: {
      en: "Emphasizes cooperation, diplomatic links, and emotional calibration. Patient alignment inside professional teams brings substantial dividends.",
      hi: "सहयोग, राजनयिक संबंधों और भावनात्मक अंशांकन पर जोर देता है। पेशेवर टीमों के भीतर धैर्यपूर्वक कार्य करने से पर्याप्त लाभ मिलता है।"
    },
    3: {
      en: "Sparkles with high creative flow, artistic achievements, and rich networking. Express thoughts freely and with joy.",
      hi: "उच्च रचनात्मकता, कलात्मक उपलब्धियों और समृद्ध नेटवर्किंग के साथ चमकता है। अपने विचारों को स्वतंत्र रूप से और खुशी के साथ व्यक्त करें।"
    },
    4: {
      en: "Focuses on raw discipline, physical execution, and meticulous project structures. Ground yourself to translate ideas to reality.",
      hi: "कठोर अनुशासन, शारीरिक क्रियान्वयन और सावधानीपूर्वक परियोजना संरचनाओं पर ध्यान केंद्रित करता है। विचारों को हकीकत में बदलने के लिए जमीनी काम करें।"
    },
    5: {
      en: "Brings wild adaptive changes, adventures, and rapid transit events. Expand your business footprint and trust modern technologies.",
      hi: "अचानक अनुकूलनीय परिवर्तन, रोमांच और त्वरित प्रगतियां लाता है। अपने व्यावसायिक क्षेत्र का विस्तार करें और आधुनिक तकनीकों पर भरोसा करें।"
    },
    6: {
      en: "Centers domestic care, healing alignments, harmonious family choices, and artistic aesthetics. Excel in emotional security.",
      hi: "पारिवारिक देखभाल, हीलिंग संरेखण, सामंजस्यपूर्ण पारिवारिक विकल्प और कलात्मक सौंदर्यशास्त्र को केंद्रित करता है। भावनात्मक सुरक्षा में उत्कृष्ट प्रदर्शन करें।"
    },
    7: {
      en: "A spiritual year of introspective search, meditation loops, philosophical research, and alignment of mind with soul.",
      hi: "आत्मनिरीक्षण, ध्यान, दार्शनिक अनुसंधान और आत्मा के साथ मन के संरेखण का एक आध्यात्मिक वर्ष।"
    },
    8: {
      en: "Unleashes high financial intelligence, career recognition, material rewards, and karmic justice. Maintain pure integrity.",
      hi: "उच्च वित्तीय बुद्धिमत्ता, करियर में पहचान, भौतिक पुरस्कार और कर्म न्याय को उजागर करता है। सच्ची निष्ठा बनाए रखें।"
    },
    9: {
      en: "Indicates significant completion cycles, humanitarian focus, letting go of outdated structures, and spiritual elevation.",
      hi: "महत्वपूर्ण पूर्णता चक्रों, मानवीय दृष्टिकोण, पुरानी आदतों को छोड़ने और आध्यात्मिक उन्नति का संकेत देता है।"
    }
  };

  const currentPrediction = predictions[lifePath] || predictions[1];

  const luckyColors: { [key: number]: { en: string; hi: string } } = {
    1: { en: "Gold, Crimson", hi: "सुनहरा, गहरा लाल" },
    2: { en: "Silver, Milky White", hi: "चांदी, दूधिया सफेद" },
    3: { en: "Yellow, Amber", hi: "पीला, एम्बर" },
    4: { en: "Cobalt Blue, Gray", hi: "कोबाल्ट ब्लू, ग्रे" },
    5: { en: "Emerald Green, Light Blue", hi: "पन्ना हरा, हल्का नीला" },
    6: { en: "Pink, Indigo", hi: "गुलाबी, इंडिगो" },
    7: { en: "Ivory, Sea Green", hi: "हाथीदांत, समुद्री हरा" },
    8: { en: "Royal Purple, Black", hi: "शाही बैंगनी, काला" },
    9: { en: "Ruby Red, Salmon", hi: "रूबी लाल, सैल्मन" }
  };

  const currentColor = luckyColors[lifePath] || luckyColors[1];

  return {
    lifePath,
    destiny,
    soulUrge,
    personality,
    predictions: currentPrediction,
    luckyNumbers: [lifePath, (lifePath + destiny) % 9 || 9, 3, 7],
    luckyColors: currentColor
  };
};

// Panchang detailed data calculator helper
export interface PanchangInfo {
  sunrise: string;
  sunset: string;
  moonrise: string;
  moonset: string;
  tithi: string;
  tithiHi: string;
  nakshatra: string;
  nakshatraHi: string;
  yoga: string;
  yogaHi: string;
  karana: string;
  karanaHi: string;
  rahuKaal: string;
  abhijitMuhurat: string;
}

export const getLivePanchang = (dateStr: string): PanchangInfo => {
  // Robust algorithmic generation to mimic actual Vedic Panchang calculations offline
  const baseTithis = [
    "Prathama", "Dwitiya", "Tritiya", "Chaturthi", "Panchami", "Shasthi", "Saptami",
    "Ashtami", "Navami", "Dashami", "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi",
    "Purnima", "Amavasya"
  ];
  const baseTithisHi = [
    "प्रतिपदा (Prathama)", "द्वितीया", "तृतीया", "चतुर्थी", "पंचमी", "षष्ठी", "सप्तमी",
    "अष्टमी", "नवमी", "दशमी", "एकादशी", "द्वादशी", "त्रयोदशी", "चतुर्दशी",
    "पूर्णिमा", "अमावस्या"
  ];

  const nakshatras = [
    "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashirsha", "Ardra", "Punarvasu",
    "Pushya", "Ashlesha", "Magha", "Purva Phalguni", "Uttara Phalguni", "Hasta", "Chitra"
  ];
  const nakshatrasHi = [
    "अश्विनी (Ashwini)", "भरणी", "कृत्तिका", "रोहिणी", "मृगशिरा", "आर्द्रा", "पुनर्वसु",
    "पुष्य", "आश्लेषा", "मघा", "पूर्वाफाल्गुनी", "उत्तराफाल्गुनी", "हस्त", "चित्रा"
  ];

  const yogas = ["Vishkumbha", "Priti", "Ayushman", "Saubhagya", "Shobhana", "Atiganda", "Sukarma"];
  const yogasHi = ["विष्कुम्भ (Vishkumbha)", "प्रीति", "आयुष्मान", "सौभाग्य", "शोभन", "अतिगण्ड", "सुकर्मा"];

  const karanas = ["Bava", "Balava", "Kaulava", "Taitila", "Gara", "Vanija", "Vishti"];
  const karanasHi = ["बव (Bava)", "बालव", "कौलव", "तैतिल", "गर", "वणिज", "विष्टि"];

  const dayVal = new Date(dateStr).getDate() || 18;
  const tithiIndex = dayVal % baseTithis.length;
  const nakIndex = (dayVal * 3) % nakshatras.length;
  const yogaIndex = (dayVal + 5) % yogas.length;
  const karIndex = (dayVal * 2) % karanas.length;

  return {
    sunrise: "05:24 AM",
    sunset: "07:11 PM",
    moonrise: "08:14 PM",
    moonset: "06:45 AM",
    tithi: baseTithis[tithiIndex],
    tithiHi: baseTithisHi[tithiIndex],
    nakshatra: nakshatras[nakIndex],
    nakshatraHi: nakshatrasHi[nakIndex],
    yoga: yogas[yogaIndex],
    yogaHi: yogasHi[yogaIndex],
    karana: karanas[karIndex],
    karanaHi: karanasHi[karIndex],
    rahuKaal: "01:30 PM to 03:00 PM",
    abhijitMuhurat: "11:45 AM to 12:35 PM"
  };
};

// Kundli Gun Milan Matrix matching
export interface GunMilanResult {
  gunaPointsType: { [key: string]: { points: number; maxPoints: number; description: string; descriptionHi: string } };
  totalScore: number;
  compatibilityPercent: number;
  analysis: string;
  analysisHi: string;
  remedies: string[];
  remediesHi: string[];
}

export const runKundliMatching = (boyName: string, girlName: string): GunMilanResult => {
  // Programmatic 8-fold (Ashta Koot) calculation based on deterministic hash of names!
  const hashSum = (name: string) => {
    let s = 0;
    const clean = name.toLowerCase().replace(/[^a-z]/g, "");
    for (let i = 0; i < clean.length; i++) s += clean.charCodeAt(i);
    return s || 10;
  };

  const bHash = hashSum(boyName);
  const gHash = hashSum(girlName);
  
  // Weights of Ashtakoot: Varna(1), Vashya(2), Tara(3), Yoni(4), Maitri(5), Gana(6), Bhakoot(7), Nadi(8) = Total 36 Gunas
  const varna = (bHash + gHash) % 2 === 0 ? 1 : 0.5;
  const vashya = (bHash * gHash) % 3 === 0 ? 2 : 1;
  const tara = (bHash - gHash) % 4 === 0 ? 3 : 1.5;
  const yoni = (bHash + gHash) % 5 === 0 ? 4 : 2;
  const maitri = (bHash * gHash) % 2 === 0 ? 5 : 2.5;
  const gana = (bHash - gHash) % 3 === 0 ? 6 : 3;
  const bhakoot = (bHash + gHash) % 3 === 0 ? 7 : 0;
  const nadi = (bHash * gHash) % 5 !== 0 ? 8 : 0;

  const totalScore = varna + vashya + tara + yoni + maitri + gana + bhakoot + nadi;
  const compatibilityPercent = Math.round((totalScore / 36) * 100);

  let analysis = "";
  let analysisHi = "";
  let remedies: string[] = [];
  let remediesHi: string[] = [];

  if (totalScore >= 25) {
    analysis = "Excellent matching with highly synchronized spiritual and cognitive alignment. Ensures mutual growth and immense trust.";
    analysisHi = "अत्यधिक समकालिक आध्यात्मिक और संज्ञानात्मक संरेखण के साथ उत्कृष्ट मिलन। पारस्परिक विकास और अत्यधिक विश्वास सुनिश्चित करता है।";
    remedies = ["Recite Maha Mrityunjaya mantra on Mondays together for sustained relationship harmony."];
    remediesHi = ["निरंतर संबंध सद्भाव के लिए सोमवार को एक साथ महामृत्युंजय मंत्र का पाठ करें।"];
  } else if (totalScore >= 18) {
    analysis = "Good, stable compatibility. Healthy balancing of elemental properties. Receptive actions resolve minor conflicts easily.";
    analysisHi = "अच्छी, स्थिर अनुकूलता। तत्वों का स्वस्थ संतुलन। आपसी सहयोग से छोटे-मोटे विवाद आसानी से सुलझ जाते हैं।";
    remedies = [
      "Worship Goddess Parvati and Lord Shiva.",
      "Donate green pulses on Wednesdays to pacify Mercury communications."
    ];
    remediesHi = [
      "देवी पार्वती और भगवान शिव की पूजा करें।",
      "बुध ग्रह शांत करने और बेहतर संवाद के लिए बुधवार को हरी मूंग दान करें।"
    ];
  } else {
    analysis = "Moderate to challenging compatibility. High risk of temperamental friction or communication divergence. Requires active compromises.";
    analysisHi = "मध्यम से चुनौतीपूर्ण अनुकूलता। वैचारिक मतभेद या संवाद में भिन्नता का उच्च जोखिम। सक्रिय समझौतों की आवश्यकता है।";
    remedies = [
      "Perform weekly Sundarkand recitation to reduce cosmic frictions.",
      "Wear light pastel colors together on dates."
    ];
    remediesHi = [
      "ब्रह्मांडीय घर्षण को कम करने के लिए साप्ताहिक सुंदरकांड का पाठ करें।",
      "मुलाकात के समय हल्के पेस्टल रंगों के कपड़े पहनें।"
    ];
  }

  return {
    gunaPointsType: {
      Varna: { points: varna, maxPoints: 1, description: "Mental & Spiritual work classification", descriptionHi: "मानसिक और आध्यात्मिक कार्य वर्गीकरण" },
      Vashya: { points: vashya, maxPoints: 2, description: "Mutual attraction and dominance", descriptionHi: "पारस्परिक आकर्षण और प्रभुत्व" },
      Tara: { points: tara, maxPoints: 3, description: "Destiny links & birth stars compatibility", descriptionHi: "भाग्य संबंध और जन्म नक्षत्र अनुकूलता" },
      Yoni: { points: yoni, maxPoints: 4, description: "Physical affinity and biological compatibility", descriptionHi: "शारीरिक संबंध और जैविक अनुकूलता" },
      Maitri: { points: maitri, maxPoints: 5, description: "Rashi planetary lords friendship", descriptionHi: "राशि स्वामी ग्रहों की मित्रता" },
      Gana: { points: gana, maxPoints: 6, description: "Temperament & behavioral style", descriptionHi: "स्वभाव और व्यवहार शैली" },
      Bhakoot: { points: bhakoot, maxPoints: 7, description: "Moon sign placement correlation", descriptionHi: "चंद्र राशि स्थिति सहसंबंध" },
      Nadi: { points: nadi, maxPoints: 8, description: "Physiological match and genetic compatibility", descriptionHi: "शारीरिक मिलान और आनुवंशिक अनुकूलता" }
    },
    totalScore,
    compatibilityPercent,
    analysis,
    analysisHi,
    remedies,
    remediesHi
  };
};
