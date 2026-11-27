// ┌───────────────────────────────────────────────────────────────────────────┐
// │  This is the only file you need to edit to make the game yours.           │
// │  Put your images in /public/story and point to them below.                │
// │  Sprites can also be built-in pixel art: heart, coffee, sushi, kiss,      │
// │  wine, notes, rival.                                                      │
// └───────────────────────────────────────────────────────────────────────────┘

import { defineStory } from "./core/schema";

export default defineStory({
  title: "Heartbeat Quest",
  password: "patata",
  music: "story/music.mp3",
  subtitle: { es: "Nivel 1 · La víspera del examen", en: "Level 1 · Exam eve" },

  hero: { name: "Alex", sprite: "story/hero.webp" },

  partner: {
    name: "Victoria",
    sprite: "story/partner.webp",
    tired: [0, 1, 2, 3, 4].map((n) => `story/partner-tired-${n}.webp`),
    portrait: "story/partner-portrait.webp",
    evolved: "story/partner-evolved.webp",
    evolvedName: { es: "Dra. Victoria", en: "Dr. Victoria" },
  },

  together: {
    since: "2025-08-02",
    label: { es: "Juntos desde el 2 de agosto de 2025", en: "Together since 2 August 2025" },
  },

  // Spotify track ids. One is picked per day.
  songs: [
    "1u8c2t2Cy7UBoG4ArRcF5g",
    "2PfvY24GBZZbq7hPWGeAOJ",
    "2p5oV6VInGd7t28iDA1Ov7",
    "30QvxRsCWIuH6MhAcpxDc6",
    "3HEEHmKE7p30ovzY1YCgbG",
    "4zrykkNStVGMEn0L68UuxE",
    "0isjtJAFQqeerWeecGmc1u",
    "5aJaApaCPmSOTrHupUoqnl",
    "2lwrv8g1JbRlhhqYpPVnlE",
    "2MpgKrz5R2soYBh0MzfliF",
    "5nVcYqS5FhyZlOMMPwfLNl",
    "7Dhvtb3KnYj2KaRKhdLhMS",
    "5nW4z3pfZgJAJ2QTCz9AIE",
    "0tQ9vBYpldCuikPsbgOVKA",
    "5wANPM4fQCJwkGd4rN57mH",
    "2TAMGH49O7zNWDnPyfMGWW",
    "7rdP71W8x4UbJ0KAKBACbo",
    "2tpIAmAq9orm1Owh5pja1w",
    "2Ep5yZhBqHfwg0Lj4BlNKb",
    "2tFwfmceQa1Y6nRPhYbEtC",
  ],

  intro: {
    sprite: "story/hero-talk.webp",
    lines: {
      es: [
        "Hola guapísima, ¡mañana es el gran día!",
        "Estoy segurísimo de que te va a salir súper bien, pero aun así te he hecho esta web por si podía quitarte un poquito de estrés <3",
        "Baja al menú y pincha en los iconos.",
      ],
      en: [
        "Hi gorgeous, tomorrow is the big day!",
        "I am completely sure it is going to go great, but I made you this site anyway, just in case it takes a little stress away <3",
        "Head down to the menu and tap the icons.",
      ],
    },
  },

  lines: {
    battle: {
      es: "La pobrecita de Victoria está agotadísima de tanto estudiar, vamos a subirle la energía :)",
      en: "Poor Victoria is worn out from so much studying, let's get her energy back up :)",
    },
    evolving: {
      es: "El nivel de cursi es tan alto que Victoria está evolucionando... 1... 2... 3!!!",
      en: "The cheesiness level is so high that Victoria is evolving... 1... 2... 3!!!",
    },
  },

  compliments: {
    es: [
      "Vas a ser una médica increíble.",
      "Eres mi persona favorita.",
      "Contigo todo es mejor.",
      "Has trabajado muchísimo. Confía en ti.",
      "Hoy te quiero un poquito más que ayer.",
      "Tienes la sonrisa más bonita del mundo.",
    ],
    en: [
      "You are going to be an amazing doctor.",
      "You are my favourite person.",
      "Everything is better with you.",
      "You have worked so hard. Trust yourself.",
      "I love you a little more than yesterday.",
      "You have the loveliest smile in the world.",
    ],
  },

  plan: {
    hint: {
      es: "Elige sitio, día y hora para celebrarlo. Yo me encargo de reservar.",
      en: "Pick the place, day and time to celebrate. I will book it.",
    },
    placeholder: { es: "Sushi el sábado a las 21:00...", en: "Sushi on Saturday at 9pm..." },
  },

  battle: {
    rival: { name: { es: "TEMARIO", en: "SYLLABUS" }, sprite: "rival", level: 99 },
    moves: [
      { name: { es: "REPASO EXPRÉS", en: "SPEED REVIEW" }, damage: 6 },
      { name: { es: "TEST SORPRESA", en: "POP QUIZ" }, damage: 8 },
      { name: { es: "SUBRAYADO", en: "HIGHLIGHTER" }, damage: 4 },
      { name: { es: "NOCHE EN VELA", en: "ALL-NIGHTER" }, damage: 10 },
    ],
    items: [
      { id: "coffee", name: { es: "Café", en: "Coffee" }, sprite: "coffee", energy: 15 },
      { id: "sushi", name: { es: "Sushi", en: "Sushi" }, sprite: "sushi", energy: 25 },
      { id: "kiss", name: { es: "Beso", en: "Kiss" }, sprite: "kiss", energy: 20 },
      { id: "wine", name: { es: "Vino", en: "Wine" }, sprite: "wine", energy: 10 },
      { id: "notes", name: { es: "Más apuntes", en: "More notes" }, sprite: "notes", energy: -15 },
    ],
    cheer: 8,
    rest: 12,
  },
});
