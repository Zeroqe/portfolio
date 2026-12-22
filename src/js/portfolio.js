export const contact = {
  name: "Tymur",
  Telegram: "@timurrddd",
  GitHub: "https://github.com/Zeroqe",
  email: "timurdrobot4@gmail.com",
};
const staticStack = [
  "HTML/CSS/JS",
  "Google Sheets",
  "GitHub",
  "Cloudflare Pages",
];
export const projects = [
  {
    preview: "/previews/unseal.webp",
    urls: { Live: "https://unseal-b38.pages.dev/", GitHub: "" },
    stack: [
      "Vite",
      "TypeScript",
      "Cloudflare Pages + Functions",
      "Google OAuth",
      "Cron Worker (unseal-cleanup)",
    ],
  },
  {
    preview: "/previews/simracing.webp",
    urls: { Live: "https://rsc-f1-en.pages.dev/", GitHub: "" },
    stack: staticStack,
  },
  {
    preview: "/previews/tierlist.webp",
    urls: { Live: "https://tierlist-platform.pages.dev/", GitHub: "" },
    stack: staticStack,
  },
];
export const languages = { en: "EN", ru: "RU" };
export const copy = {
  en: {
    title: "Web developer — Selected work",
    description:
      "I build responsive websites and web apps, from live league standings to shared rankings for games and movies.",
    email: "Email",
    brand: "Portfolio",
    nav: ["Work", "Approach", "Contact"],
    language: "Language",
    heading: ["Web", "developer"],
    actions: ["View projects", "Get in touch"],
    work: "Selected work",
    approach: "Stack & approach",
    contact: "Contact",
    soon: "Soon",
    open: "View case",
    close: "Close",
    enlarge: (title) => `Enlarge preview: ${title}`,
    fit: "Fit",
    original: "100%",
    preview: "Preview coming soon",
    fields: ["Task", "Solution", "Architecture"],
    copy: "Copy email",
    done: "Copied",
    error: "Select the address to copy manually",
    methods: [
      [
        "UI & layout",
        "I use CSS Grid and fluid type to keep tables and cards readable on small screens.",
      ],
      [
        "Build & deploy",
        "Vite builds static files. Cloudflare Pages publishes them from GitHub on the free plan.",
      ],
      [
        "Data & logic",
        "For shared rankings, I use Google Sheets so editors can update results directly. For server logic, I use Cloudflare Functions.",
      ],
    ],
    items: [
      {
        name: "Unseal",
        type: "Full-stack web app",
        summary: "Interactive digital gifts with an animated wax-sealed envelope, sound toggle and five-surprise reveal flow. No-account demo included.",
        task: "Let anyone open a digital gift and choose one of five surprises without creating an account.",
        solution: "An animated envelope, wax seal and sound toggle make the public demo interactive. Google OAuth handles account sign-in, and a separate worker cleans up data on a schedule.",
        architecture: "Vite and TypeScript power the frontend on Cloudflare Pages. Pages Functions handle authentication and server requests; a Cron Worker (unseal-cleanup) runs automatic cleanup.",
      },
      {
        name: "RCS F1 (2026 Season)",
        type: "Sim racing league platform",
        summary: "Assetto Corsa F1 league hub: VRC Formula Alpha 2026, 22 cars, 10 rounds, server status, countdowns, calendar, standings, rules, Hall of Fame and Live Map.",
        task: "Keep a 22-car, 10-round league season up to date without a paid database or code changes after every race.",
        solution: "A scrolling race ticker, practice status, countdown and upcoming-round cards surface the latest schedule. Standings, rules, Hall of Fame and Live Map bring race information together.",
        architecture: "A lightweight Google Sheets, GitHub and Cloudflare Pages pipeline feeds dynamic results and schedules. The browser renders live data without a paid database.",
      },
      {
        name: "Tier Lists",
        type: "Collaborative web app",
        summary: "Drag-and-drop rankings for games and movies: autosave, genre filters, search, M/L/XL cards, Compare, Squad merge, Rank Yourself and EN/RU.",
        task: "Make it easy for friends to build, share and compare rankings of games and movies.",
        solution: "A dark UI with lime accents supports drag-and-drop, autosave, account sign-in, adding items, genre filters, search, card sizing, Compare, Squad merge and Rank Yourself.",
        architecture: "Google Sheets, GitHub and Cloudflare Pages provide lightweight infrastructure and dynamic data loading for a bilingual web app.",
      },
    ],
  },
  ru: {
    title: "Веб-разработчик — Избранные проекты",
    description:
      "Делаю адаптивные сайты и веб-приложения — от таблиц результатов гоночной лиги до общих рейтингов игр и фильмов.",
    email: "Почта",
    brand: "Портфолио",
    nav: ["Проекты", "Подход", "Контакты"],
    language: "Язык",
    heading: ["Веб-", "разработчик"],
    actions: ["К проектам", "Связаться"],
    work: "Избранные проекты",
    approach: "Стек и подход",
    contact: "Контакты",
    soon: "Скоро",
    open: "Открыть кейс",
    close: "Закрыть",
    enlarge: (title) => `Увеличить превью: ${title}`,
    fit: "По экрану",
    original: "1:1",
    preview: "Превью скоро появится",
    fields: ["Задача", "Решение", "Архитектура"],
    copy: "Скопировать почту",
    done: "Скопировано",
    error: "Выделите адрес и скопируйте вручную",
    methods: [
      [
        "Интерфейс и вёрстка",
        "Использую CSS Grid и плавное масштабирование шрифтов, чтобы таблицы и карточки было удобно читать на телефоне.",
      ],
      [
        "Сборка и публикация",
        "Vite собирает статические файлы. Cloudflare Pages публикует их из GitHub на бесплатном тарифе.",
      ],
      [
        "Данные и логика",
        "Для общих рейтингов использую Google Sheets, чтобы редакторы сами обновляли результаты. Серверную логику выношу в Cloudflare Functions.",
      ],
    ],
    items: [
      {
        name: "Unseal",
        type: "Фуллстек-приложение",
        summary: "Интерактивные подарки: анимированный конверт с сургучной печатью, звук и выбор одного из пяти сюрпризов. Демо без регистрации.",
        task: "Позволить открыть цифровой подарок и выбрать один из пяти сюрпризов без регистрации.",
        solution: "Анимированный конверт, сургучная печать и переключатель звука работают в публичном демо. Google OAuth отвечает за вход, отдельный Worker — за автоочистку данных.",
        architecture: "Vite и TypeScript — фронтенд на Cloudflare Pages. Pages Functions обрабатывают авторизацию и серверные запросы, а Cron Worker (unseal-cleanup) выполняет очистку по расписанию.",
      },
      {
        name: "RCS F1 (сезон 2026)",
        type: "Платформа симрейсинг-лиги",
        summary: "Лига Assetto Corsa F1: VRC Formula Alpha 2026, 22 машины, 10 этапов, таймер, статус сервера, календарь, зачёт, регламент, Зал славы и Live Map.",
        task: "Обновлять сезон лиги из 22 машин и 10 этапов без платной базы и правок кода после каждой гонки.",
        solution: "Бегущая строка этапов, статус практики, таймер и карточки предстоящего раунда показывают обновления. Зачёт, регламент, Зал славы и Live Map собраны в одном интерфейсе.",
        architecture: "Лёгкий пайплайн Google Sheets, GitHub и Cloudflare Pages подгружает расписание и результаты. Браузер формирует интерфейс без платной базы данных.",
      },
      {
        name: "Tier Lists",
        type: "Коллаборативное веб-приложение",
        summary: "Тир-листы игр и фильмов: перетаскивание, автосохранение, жанры, поиск, размеры M/L/XL, Compare, Squad merge, Rank Yourself и EN/RU.",
        task: "Помочь друзьям составлять, сравнивать и делиться рейтингами игр и фильмов.",
        solution: "Тёмный интерфейс с лаймовым акцентом поддерживает авторизацию, добавление элементов, перетаскивание с автосохранением, фильтры, поиск, размеры карточек, Compare, Squad merge и Rank Yourself.",
        architecture: "Google Sheets, GitHub и Cloudflare Pages обеспечивают динамическую загрузку данных и двуязычный интерфейс без тяжёлой инфраструктуры.",
      },
    ],
  },
};
