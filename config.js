// ДЕМО-ДАННЫЕ: замените значения ниже на данные своей компании.
// Файл index.html менять не нужно. После сохранения обновите страницу.

window.SITE_CONFIG = {
  // Название компании и город работы.
  companyName: "МосСпецАренда",
  city: "Москва и Московская область",

  // Ссылка на логотип. Если картинки нет, оставьте logoUrl пустым и впишите текст в logoText.
  logoUrl: "",
  logoText: "МСА",

  // Телефон и username владельца в Telegram без символа @.
  phone: "+7 (999) 123-45-67",
  telegram: "mosspecarenda_demo",

  // На сколько процентов верхняя граница предварительной цены больше базового расчёта.
  rangeExtraPercent: 15,

  // Фиксированные зоны доставки: название и стоимость в рублях.
  zones: [
    { id: "mkad", name: "В пределах МКАД", price: 7000 },
    { id: "mkad-15", name: "До 15 км от МКАД", price: 10000 },
    { id: "mkad-40", name: "До 40 км от МКАД", price: 15000 }
  ],

  // Техника: название, понятное назначение, фото, ставка и минимальная смена.
  // status: только "свободна" или "занята".
  // nextFreeDate: для занятой машины укажите дату в формате ГГГГ-ММ-ДД; для свободной оставьте "".
  machines: [
    {
      id: "excavator",
      name: "Гусеничный экскаватор",
      purpose: "Выкопать котлован, траншею или септик",
      photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Orange_excavator_(Unsplash).jpg?width=1600",
      rate: 2200,
      minHours: 4,
      status: "свободна",
      nextFreeDate: ""
    },
    {
      id: "backhoe-loader",
      name: "Экскаватор-погрузчик",
      purpose: "Копать, грузить грунт и расчищать участок",
      photo: "https://commons.wikimedia.org/wiki/Special:FilePath/JCB_3CX_ECO_backhoe_loader_at_VDNKh,_Moscow.jpg?width=1400",
      rate: 2000,
      minHours: 4,
      status: "занята",
      nextFreeDate: "2026-12-04"
    },
    {
      id: "dump-truck",
      name: "Самосвал",
      purpose: "Вывезти грунт или привезти щебень и песок",
      photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Kamaz_dump_truck_in_Moscow.jpg?width=1400",
      rate: 1700,
      minHours: 4,
      status: "свободна",
      nextFreeDate: ""
    },
    {
      id: "crane",
      name: "Автокран",
      purpose: "Поднять и перенести стройматериалы или конструкции",
      photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Liebherr_mobile_crane_in_Munich.jpg?width=1400",
      rate: 2200,
      minHours: 8,
      status: "свободна",
      nextFreeDate: ""
    }
  ]
};
