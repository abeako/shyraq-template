/*
 * ================================================================
 *  ВЕСЬ КОНТЕНТ САЙТА — ЗДЕСЬ.
 *  Чтобы сделать демо для нового бизнеса, меняйте этот файл
 *  и картинки в src/assets/. Цвета — в src/theme.css (раздел 1).
 *
 *  Любой текст можно писать строкой "..." или с переводом:
 *    { ru: "Обучение", kz: "Оқу" }
 *  Переключатель ҚАЗ/РУС в шапке берёт kz, если он есть.
 * ================================================================
 */
import type { Text } from "./lib/i18n";

import heroPortrait from "./assets/hero/portrait.webp";
import orbitTileM from "./assets/hero/orbit-tile-m.webp";
import orbitTileN from "./assets/hero/orbit-tile-n.webp";
import orbitTileH from "./assets/hero/orbit-tile-h.webp";
import avatar1 from "./assets/hero/avatar-1.jpg";
import avatar2 from "./assets/hero/avatar-2.jpg";
import avatar3 from "./assets/hero/avatar-3.jpg";
import step1 from "./assets/process/step-1.webp";
import step2 from "./assets/process/step-2.webp";
import stepLesson from "./assets/center/lesson.webp";
import stepTest from "./assets/center/test.webp";
import classTeam from "./assets/center/laptops.webp";
import photoFacade from "./assets/center/facade.webp";
import photoEntrance from "./assets/center/entrance.webp";
import photoClass from "./assets/center/class.webp";
import photoReception from "./assets/center/reception.webp";
import photoStudents from "./assets/center/students.webp";
import teacher1 from "./assets/teachers/teacher-1.webp";
import teacher2 from "./assets/teachers/teacher-2.webp";
import teacher3 from "./assets/teachers/teacher-3.webp";
import teacher4 from "./assets/teachers/teacher-4.webp";
import finaleImage from "./assets/finale.webp";

export type SectionId =
  | "hero"
  | "about"
  | "process"
  | "directions"
  | "gallery"
  | "results"
  | "teachers"
  | "reviews"
  | "faq"
  | "contacts";

export type Result = {
  exam: string;
  name: string;
  school: string;
  year: string;
  /** балл на диагностике ("" — не показывать прирост) */
  from: string;
  score: string;
  max: string;
  unit: string;
  admitted: string;
  program?: string;
  subjects?: string;
  story: string;
  /** фото ученика (иначе — инициалы на градиенте) */
  photo?: string;
  /** видео-отзыв (mp4), откроется в окне истории */
  video?: string;
};

export const site = {
  debug: {
    /** служебные плашки над секциями («01 · Первый экран · 21st: Orbit Hero») */
    sectionLabels: false,
  },

  /** порядок секций; уберите id, чтобы скрыть секцию */
  sections: [
    "hero",
    "about",
    "process",
    "directions",
    "gallery",
    "results",
    "teachers",
    "reviews",
    "faq",
    "contacts",
  ] as SectionId[],

  center: {
    name: "Qadam",
    fullName: "Учебный центр Qadam",
    city: "Павлодар",
    district: "Центр",
    address: "ул. Сатпаева, 45",
    hours: "Пн–Сб, 9:00–20:00",
    /** номер WhatsApp только цифрами, без + */
    whatsapp: "77000000000",
    phoneDisplay: "+7 700 000 00 00",
    instagramUrl: "https://instagram.com/",
    instagramHandle: "@qadam.pavlodar",
    twoGisUrl: "https://2gis.kz/pavlodar",
    rating: "4,9",
    reviewsCount: "126",
    since: "2016",
  },

  nav: [
    { label: "Обучение", href: "#process" },
    { label: "Направления", href: "#directions" },
    { label: "Отзывы", href: "#reviews" },
    { label: "Адрес", href: "#contacts" },
  ] as { label: Text; href: string }[],

  whatsappDefaultMessage: "Здравствуйте! Хочу записаться на пробный урок.",

  hero: {
    titleLine1: "Ясная голова —" as Text,
    titleLine2: "уверенный балл." as Text,
    subtitle: `Готовим к ҰБТ, IELTS и НИШ в Павлодаре.
Диагностика, группы до 8 человек и пробные тесты каждый месяц.` as Text,
    cta: "Записаться на пробный урок" as Text,
    secondaryCta: "Как мы учим" as Text,
    secondaryHref: "#process",
    portrait: heroPortrait,
    /** текст по кругу на вращающемся бейдже */
    badgeText: "Пробный урок • Записаться • ",
    cardLeft: { title: "Понимаем,\nа не зубрим.", text: "Разбираем каждую\nошибку." },
    cardRight: { title: "Группы\nдо 8 учеников.", text: "Внимание каждому\nученику." },
    /** три маленьких аватара на правой карточке */
    avatars: [avatar1, avatar2, avatar3],
    trust: "Рейтинг 4,9 в 2ГИС —\n126 отзывов родителей.",
    corner: "Меньше стресса.\nБольше баллов.",
    /** карточки на вращающемся кольце вокруг портрета: [заголовок, подпись] */
    ring: [
      ["ҰБТ", "Тесты каждый месяц"],
      ["IELTS", "Speaking и Writing"],
      ["НИШ", "Подготовка к конкурсу"],
      ["Математика", "Логика и задачи"],
      ["Казахский", "Грамматика и речь"],
      ["Отчёт", "Родителям раз в неделю"],
    ] as [string, string][],
    /** фото-плитки на кольце */
    ringTiles: { m: orbitTileM, n: orbitTileN, h: orbitTileH },
    /** секунд на полный оборот кольца */
    ringSeconds: 46,
  },

  about: {
    title: "Кто мы" as Text,
    text: "Qadam — учебный центр в Павлодаре. С 2016 года готовим школьников к ҰБТ, IELTS и поступлению в НИШ: в маленьких группах, с понятным планом и честной обратной связью родителям." as Text,
    link: "Почему родители выбирают нас" as Text,
    linkHref: "#reviews",
    /** 6 фото вокруг текста: строка — заглушка с подписью, или импорт картинки */
    photos: [photoFacade, photoClass, classTeam, photoReception, photoStudents, photoEntrance] as string[],
  },

  process: {
    title: "Как проходит обучение" as Text,
    subtitle: "Четыре шага от пробного урока до экзамена." as Text,
    stepLabel: "Шаг" as Text,
    steps: [
      {
        title: "Диагностика",
        text: "На бесплатном пробном уроке определяем уровень и цель: какой балл нужен и к какому сроку.",
        fact: "40 минут",
        photo: "Пробный урок",
        image: step1,
      },
      {
        title: "Группа и план",
        text: "Подбираем группу по уровню и составляем план до экзамена — по неделям, с понятными целями.",
        fact: "до 8 учеников",
        photo: "Группа в классе",
        image: step2,
      },
      {
        title: "Занятия и домашка",
        text: "Три занятия в неделю. Домашние задания проверяем вручную и разбираем ошибки на следующем уроке.",
        fact: "3 раза в неделю",
        photo: "Занятие",
        image: stepLesson,
      },
      {
        title: "Пробные тесты",
        text: "Раз в месяц — пробный ҰБТ или IELTS в формате экзамена. Результат и рекомендации получают родители.",
        fact: "каждый месяц",
        photo: "Пробный тест",
        image: stepTest,
      },
    ] as { title: Text; text: Text; fact: Text; photo: string; image?: string }[],
  },

  directions: {
    title: "Направления подготовки" as Text,
    subtitle: "Нажмите на направление — откроется WhatsApp с готовым сообщением администратору." as Text,
    /** tone: a — индиго, b — лавандовый, c — белый, d — лавандовый насыщенный */
    items: [
      {
        id: "ubt",
        /** короткие факты-плашки на карточке */
        tags: ["9–11 классы", "Пробный ҰБТ раз в месяц"],
        title: "Подготовка к ҰБТ",
        description: "Математика, история Казахстана, профильные предметы. 9–11 классы.",
        message: "Здравствуйте! Хочу узнать про подготовку к ҰБТ.",
        linkLabel: "Спросить про группу ҰБТ",
        tone: "a",
      },
      {
        id: "ielts",
        /** короткие факты-плашки на карточке */
        tags: ["Elementary → 7.0+", "Speaking-клуб"],
        title: "IELTS и английский",
        description: "От Elementary до 7.0+. Все четыре части экзамена.",
        message: "Здравствуйте! Хочу узнать про группы IELTS.",
        linkLabel: "Спросить про группу IELTS",
        tone: "b",
      },
      {
        id: "nis",
        /** короткие факты-плашки на карточке */
        tags: ["5–7 классы", "Тесты в формате НИШ"],
        title: "Поступление в НИШ и БИЛ",
        description: "Математика, логика и языки. 5–7 классы.",
        message: "Здравствуйте! Хочу узнать про подготовку к поступлению в НИШ и БИЛ.",
        linkLabel: "Спросить про группу НИШ",
        tone: "c",
      },
      {
        id: "trial",
        /** короткие факты-плашки на карточке */
        tags: ["Бесплатно", "40 минут"],
        title: "Пробный урок",
        description: "Определим уровень и подберём группу по любому направлению.",
        message: "Здравствуйте! Хочу записаться на пробный урок.",
        linkLabel: "Записаться на пробный урок",
        tone: "d",
      },
    ] as {
      id: string;
      title: Text;
      description?: Text;
      message: string;
      linkLabel: Text;
      tone: "a" | "b" | "c" | "d";
      tags?: Text[];
      /** иконка: ubt, ielts, nis, trial (по умолчанию берётся по id) */
      icon?: string;
      image?: string;
    }[],
  },

  gallery: {
    title: "Как выглядит центр" as Text,
    subtitle: "Фото из 2ГИС и Instagram центра." as Text,
    /** строка — заглушка с подписью, или импорт картинки */
    photos: [photoFacade, photoEntrance, photoClass, stepLesson, photoReception, stepTest, photoStudents] as string[],
  },

  results: {
    title: "Результаты учеников" as Text,
    subtitle: "Нажмите на карточку — ученик расскажет, как готовился. С разрешения учеников и родителей." as Text,
    items: [
      {
        exam: "ҰБТ",
        name: "Алия Куанышева",
        school: "Школа-лицей № 8",
        year: "2026",
        from: "84",
        score: "128",
        max: "140",
        unit: "баллов",
        admitted: "КазНУ им. аль-Фараби",
        program: "Журналистика, грант",
        subjects: "Русский язык и литература",
        story:
          "Выбрала на ҰБТ русский язык и литературу. На пробном у меня было 84 балла, и я честно не верила в грант. Здесь разобрали каждую мою ошибку и научили писать эссе по плану — на экзамене я впервые не волновалась. Центр дал мне качественную подготовку и уверенность.",
      },
      {
        exam: "IELTS",
        name: "Данияр Мусин",
        school: "Гимназия № 9",
        year: "2026",
        from: "5.5",
        score: "7.5",
        max: "9",
        unit: "",
        admitted: "Nazarbayev University",
        program: "Computer Science",
        subjects: "Academic IELTS",
        story:
          "Speaking был моим слабым местом. Каждую субботу — разговорный клуб, каждую неделю — два эссе с разбором. За пять месяцев поднялся с 5.5 до 7.5 и прошёл в NU.",
      },
      {
        exam: "НИШ",
        name: "Амина Сейткали",
        school: "Школа № 24, 6 класс",
        year: "2026",
        from: "870",
        score: "1240",
        max: "1400",
        unit: "баллов",
        admitted: "НИШ ФМН Павлодар",
        program: "7 класс",
        subjects: "Математика, количественные характеристики, языки",
        story:
          "Готовились к конкурсу целый год: логика, математика и тесты в формате НИШ каждый месяц. Самое полезное — разбор пробных тестов, после него понятно, что повторять.",
      },
      {
        exam: "ҰБТ",
        name: "Ерасыл Тулегенов",
        school: "Гимназия № 9",
        year: "2025",
        from: "76",
        score: "121",
        max: "140",
        unit: "баллов",
        admitted: "ЕНУ им. Гумилёва",
        program: "Информационные системы, грант",
        subjects: "Математика и информатика",
        story:
          "Пришёл с 76 баллами и пробелами по математике ещё с 8 класса. Начали с основ, потом перешли на задачи ҰБТ. Пробные тесты каждый месяц показывали рост — это мотивировало не бросать.",
      },
      {
        exam: "IELTS",
        name: "Камила Бекова",
        school: "НИШ ХБН Павлодар",
        year: "2025",
        from: "6.0",
        score: "7.0",
        max: "9",
        unit: "",
        admitted: "KIMEP University",
        program: "Финансы",
        subjects: "Academic IELTS",
        story:
          "Нужен был ровно 7.0 для стипендии. Преподаватель составил план на три месяца под мои слабые части — Reading и Writing Task 2. Получила 7.0 с первой попытки.",
      },
      {
        exam: "БИЛ",
        name: "Тимур Ахметов",
        school: "Гимназия № 3, 6 класс",
        year: "2025",
        from: "72",
        score: "118",
        max: "140",
        unit: "баллов",
        admitted: "Білім-инновация лицей",
        program: "7 класс",
        subjects: "Математика, логика, казахский язык",
        story:
          "Сыну было сложно с логическими задачами. После полугода занятий он решал их быстрее всех в группе и поступил в БИЛ.",
      },
    ] as Result[],
  },

  teachers: {
    title: "Преподаватели" as Text,
    subtitle: "Ведут группы и сами проверяют домашние задания." as Text,
    items: [
      { name: "Айгерим Сапарова", role: "Математика", detail: "Опыт 9 лет", photo: teacher1 },
      { name: "Дмитрий Ким", role: "Английский / IELTS", detail: "IELTS 8.0", photo: teacher2 },
      { name: "Гульнара Ахметова", role: "Казахский язык", detail: "Опыт 12 лет", photo: teacher3 },
      { name: "Нурлан Бекенов", role: "История Казахстана", detail: "Опыт 7 лет", photo: teacher4 },
    ] as { name: string; role: Text; detail?: Text; instagram?: string; photo?: string }[],
  },

  reviews: {
    title: "Отзывы" as Text,
    subtitle: "Отзывы родителей и учеников из 2ГИС." as Text,
    allReviewsLabel: "Читать все отзывы в 2ГИС" as Text,
    /** откуда отзывы — подпись под именем */
    source: "2ГИС",
    items: [
      { author: "Сауле", text: "Сын пришёл с 70 баллами на пробном, на ҰБТ получил 118. Очень довольны.", rating: 5, date: "июнь 2026" },
      { author: "Марат", text: "Удобно, что каждую неделю присылают отчёт.", rating: 5, date: "май 2026" },
      {
        author: "Айжан",
        text: "Готовилась к IELTS полгода. Преподаватель разбирал каждое эссе, на экзамене получила 7.0. Отдельное спасибо за speaking-клуб по субботам.",
        rating: 5,
        date: "апрель 2026",
      },
      { author: "Ольга", text: "Маленькие группы, ребёнку не страшно задавать вопросы.", rating: 5, date: "март 2026" },
      { author: "Ерлан", text: "Готовили дочь к НИШ. Поступила с первого раза.", rating: 5, date: "март 2026" },
      { author: "Динара", text: "Администратор всегда на связи в WhatsApp, расписание удобное.", rating: 4, date: "февраль 2026" },
      { author: "Асель", text: "Пробные тесты раз в месяц очень помогли — к экзамену уже не было страха.", rating: 5, date: "январь 2026" },
      { author: "Тимур", text: "Нормальный центр, всё по делу.", rating: 5, date: "декабрь 2025" },
      {
        author: "Жанна",
        text: "Ходим второй год. Видно, что преподаватели любят свою работу и знают, как подготовить к экзамену.",
        rating: 5,
        date: "ноябрь 2025",
      },
    ],
  },

  faq: {
    title: "Частые вопросы" as Text,
    askLabel: "Не нашли ответ? Спросите в WhatsApp" as Text,
    askMessage: "Здравствуйте! У меня вопрос.",
    items: [
      { q: "Сколько стоит обучение?", a: "От 35 000 ₸ в месяц: 12 занятий, проверка домашних заданий и ежемесячный пробный тест." },
      { q: "На каком языке проходят занятия?", a: "Группы на казахском и на русском языке." },
      { q: "Как записаться на пробный урок?", a: "Напишите в WhatsApp — администратор подберёт удобное время. Пробный урок бесплатный." },
      { q: "Какое расписание у групп?", a: "Три раза в неделю, утренние и вечерние группы. Точное время зависит от направления." },
      { q: "С какого класса можно начать?", a: "НИШ и БИЛ — с 5 класса, ҰБТ — с 9 класса, IELTS — с уровня Elementary." },
      { q: "Сколько учеников в группе?", a: "До 8 человек, чтобы преподаватель успевал работать с каждым." },
    ] as { q: Text; a: Text }[],
  },

  contacts: {
    title: "Как нас найти" as Text,
    routeLabel: "Построить маршрут в 2ГИС" as Text,
    writeLabel: "Написать в WhatsApp" as Text,
    /** подпись заглушки карты; можно заменить на картинку карты (импорт) */
    mapLabel: "Карта 2ГИС",
    mapImage: undefined as string | undefined,
  },

  finale: {
    kicker: "Первый шаг к высокому баллу —" as Text,
    bigWord: "пробный урок" as Text,
    text: "Определим уровень, подберём группу и покажем план до экзамена. Отвечаем в WhatsApp в течение часа." as Text,
    cta: "Записаться" as Text,
    image: finaleImage as string | undefined,
  },

  mobileBar: { label: "Написать в WhatsApp" as Text },

  /** мелкие подписи интерфейса */
  ui: {
    trustRating: "в 2ГИС",
    trustReviews: "отзывов",
    trustSince: "С {year} года",
    scoreOf: "из",
    graduate: "выпуск",
    graduateCap: "Выпуск",
    story: "История →",
    storyDiagnostics: "Диагностика",
    storyExam: "Экзамен",
    storyGrowth: "Прирост",
    storySubjects: "Предметы:",
    storyCta: "Записаться на пробный урок",
    contactAddress: "Адрес",
    contactHours: "Часы работы",
    contactPhone: "Телефон",
    footerSections: "Разделы",
    footerSocial: "Мы в сети",
    footerContacts: "Контакты",
    twoGis: "2ГИС",
  },
};

export type Site = typeof site;
