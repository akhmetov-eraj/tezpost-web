export type Language = "ru" | "en" | "tj";

export type TrackingStatusKey =
  | "accepted"
  | "warehouse"
  | "in_transit"
  | "arrived"
  | "door_delivery";

type Dictionary = {
  common: {
    language: string;
    theme: string;
    signIn: string;
    profile: string;
    copy: string;
    openOnMap: string;
    share: string;
    help: string;
    notFound: string;
    loading: string;
    retry: string;
    toastCopied: string;
    toastLinkCopied: string;
    toastAddressCopied: string;
    logout: string;
    results: string;
    search: string;
    filters: string;
    sorting: string;
    noOrders: string;
    unauthorized: string;
    errorLoading: string;
  };
  nav: {
    tracking: string;
    warehouses: string;
    delivery: string;
    deliveryTimes: string;
    pricing: string;
    about: string;
    contacts: string;
    faq: string;
    operators: string;
    orders: string;
  };
  tracking: {
    title: string;
    subtitle: string;
    trackCodeLabel: string;
    placeholder: string;
    actionTrack: string;
    currentStatus: string;
    history: string;
    notFoundTitle: string;
    notFoundHint: string;
    enterNewCode: string;
  };
  client: {
    orders: string;
    trackCode: string;
    date: string;
    from: string;
    dimensions: string;
    weight: string;
    deliveryType: string;
    actions: string;
    track: string;
    clientPanel: string;
    settings: string;
    exit: string;
  };
  statuses: Record<TrackingStatusKey, string>;
};

export const dictionaries: Record<Language, Dictionary> = {
  ru: {
    common: {
      language: "Язык",
      theme: "Тема",
      signIn: "Войти",
      profile: "Профиль",
      copy: "Скопировать",
      openOnMap: "Открыть на карте",
      share: "Поделиться",
      help: "Нужна помощь?",
      notFound: "Не найдено",
      loading: "Загрузка…",
      retry: "Повторить",
      toastCopied: "Скопировано",
      toastLinkCopied: "Ссылка скопирована",
      toastAddressCopied: "Адрес скопирован",
      logout: "Выйти",
      results: "Результатов",
      search: "Поиск",
      filters: "Фильтры",
      sorting: "Сортировка",
      noOrders: "Нет заказов",
      unauthorized: "Вы не авторизованы",
      errorLoading: "Не удалось загрузить заказы",
    },
    nav: {
      tracking: "Отслеживание",
      warehouses: "Склады",
      delivery: "Доставка",
      deliveryTimes: "Сроки",
      pricing: "Цены",
      about: "О нас",
      contacts: "Контакты",
      faq: "FAQ",
      operators: "Операторы",
      orders: "Заказы",
    },
    tracking: {
      title: "Отслеживание",
      subtitle: "Введите трек-код, чтобы увидеть статус доставки и историю перемещений.",
      trackCodeLabel: "Трек-код",
      placeholder: "Например: TZP-123456",
      actionTrack: "Отследить",
      currentStatus: "Текущий статус",
      history: "История перемещений",
      notFoundTitle: "Трек-код не найден",
      notFoundHint: "Проверьте формат кода или свяжитесь с оператором.",
      enterNewCode: "Ввести новый код",
    },
    client: {
      orders: "Заказы",
      trackCode: "Трек-код",
      date: "Дата",
      from: "Откуда",
      dimensions: "Размеры",
      weight: "Вес",
      deliveryType: "Тип доставки",
      actions: "Действия",
      track: "Отследить",
      clientPanel: "Client Panel",
      settings: "Настройки",
      exit: "Выйти",
    },
    statuses: {
      accepted: "Принят",
      warehouse: "На складе",
      in_transit: "В пути",
      arrived: "Прибыл",
      door_delivery: "Доставка до двери",
    },
  },
  en: {
    common: {
      language: "Language",
      theme: "Theme",
      signIn: "Sign in",
      profile: "Profile",
      copy: "Copy",
      openOnMap: "Open on map",
      share: "Share",
      help: "Need help?",
      notFound: "Not found",
      loading: "Loading…",
      retry: "Retry",
      toastCopied: "Copied",
      toastLinkCopied: "Link copied",
      toastAddressCopied: "Address copied",
      logout: "Logout",
      results: "Results",
      search: "Search",
      filters: "Filters",
      sorting: "Sorting",
      noOrders: "No orders",
      unauthorized: "You are not authorized",
      errorLoading: "Failed to load orders",
    },
    nav: {
      tracking: "Tracking",
      warehouses: "Warehouses",
      delivery: "Delivery",
      deliveryTimes: "Delivery times",
      pricing: "Pricing",
      about: "About us",
      contacts: "Contacts",
      faq: "FAQ",
      operators: "Operators",
      orders: "Orders",
    },
    tracking: {
      title: "Tracking",
      subtitle: "Enter the tracking code to see delivery status and movement history.",
      trackCodeLabel: "Tracking code",
      placeholder: "e.g. TZP-123456",
      actionTrack: "Track",
      currentStatus: "Current status",
      history: "Movement history",
      notFoundTitle: "Tracking code not found",
      notFoundHint: "Check the code format or contact an operator.",
      enterNewCode: "Enter new code",
    },
    client: {
      orders: "Orders",
      trackCode: "Track code",
      date: "Date",
      from: "From",
      dimensions: "Dimensions",
      weight: "Weight",
      deliveryType: "Delivery type",
      actions: "Actions",
      track: "Track",
      clientPanel: "Client Panel",
      settings: "Settings",
      exit: "Exit",
    },
    statuses: {
      accepted: "Accepted",
      warehouse: "At warehouse",
      in_transit: "In transit",
      arrived: "Arrived",
      door_delivery: "Door delivery",
    },
  },
  tj: {
    common: {
      language: "Забон",
      theme: "Мавзӯъ",
      signIn: "Ворид шудан",
      profile: "Профил",
      copy: "Нусха",
      openOnMap: "Дар харита",
      share: "Мубодила",
      help: "Кумак лозим?",
      notFound: "Ёфт нашуд",
      loading: "Дар ҳоли боркунӣ…",
      retry: "Аз нав",
      toastCopied: "Нусхабардорӣ шуд",
      toastLinkCopied: "Пайванд нусха шуд",
      toastAddressCopied: "Суроға нусха шуд",
      logout: "Хорич шудан",
      results: "Натиҷаҳо",
      search: "Ҷустуҷӯ",
      filters: "Филтрҳо",
      sorting: "Мураттабсозӣ",
      noOrders: "Бе фармоишҳо",
      unauthorized: "Шумо санақт нашудаед",
      errorLoading: "Фармоишҳо бор карда нашуданд",
    },
    nav: {
      tracking: "Пайгирӣ",
      warehouses: "Анборҳо",
      delivery: "Расонидан",
      deliveryTimes: "Муҳлатҳо",
      pricing: "Нархҳо",
      about: "Дар бораи мо",
      contacts: "Тамос",
      faq: "FAQ",
      operators: "Операторҳо",
      orders: "Фармоишҳо",
    },
    tracking: {
      title: "Пайгирӣ",
      subtitle: "Барои дидани ҳолат ва таърихи ҳаракат трек-кодро ворид кунед.",
      trackCodeLabel: "Трек-код",
      placeholder: "Масалан: TZP-123456",
      actionTrack: "Пайгирӣ",
      currentStatus: "Ҳолати ҷорӣ",
      history: "Таърихи ҳаракат",
      notFoundTitle: "Трек-код ёфт нашуд",
      notFoundHint: "Формати кодро санҷед ё ба оператор муроҷиат кунед.",
      enterNewCode: "Коди нав ворид кунед",
    },
    client: {
      orders: "Фармоишҳо",
      trackCode: "Трек-код",
      date: "Сана",
      from: "Аз куҷо",
      dimensions: "Андозаҳо",
      weight: "Вазн",
      deliveryType: "Намуди расонидан",
      actions: "Амалҳо",
      track: "Пайгирӣ кардан",
      clientPanel: "Client Panel",
      settings: "Танзимот",
      exit: "Хорич шудан",
    },
    statuses: {
      accepted: "Қабул шуд",
      warehouse: "Дар анбор",
      in_transit: "Дар роҳ",
      arrived: "Расид",
      door_delivery: "То дар",
    },
  },
};

export function createT(language: Language) {
  const d = dictionaries[language];
  return d;
}
