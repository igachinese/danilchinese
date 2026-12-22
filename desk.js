const deskRoutes = [
  "home",
  "parents",
  "lessons",
  "practice",
  "library",
  "familyplan",
];
const lineIcons = {
  home: "M3 10 12 3 21 10V21H15V14H9V21H3Z",
  book: "M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20",
  game: "M8 6H16Q20 5 21 12L22 18Q21 22 16 17H8Q3 22 2 18L3 12Q4 5 8 6M6 12H10M8 10V14M15 12H15.2M18 10H18.2",
  words: "M6 3H20V21H6Q3 21 3 18V6Q3 3 6 3ZM3 18Q3 15 6 15H20M8 8H15M8 11H12",
  people:
    "M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21V19Q3 14 10 14T18 19V21M17 5Q23 8 17 11M19 14Q23 15 22 21",
  arrow: "M5 12H19M13 6 19 12 13 18",
  play: "M7 4 20 12 7 20Z",
  sound: "M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 5Q25 12 19 19",
  phones:
    "M3 16V11A9 9 0 0 1 21 11V16M3 13H7V20H5Q3 20 3 18ZM21 13H17V20H19Q21 20 21 18Z",
  pen: "M4 16 16 4Q18 2 20 4T20 8L8 20 3 21ZM14 6 18 10M4 16 8 20",
  wave: "M3 10V14M7 6V18M12 3V21M17 7V17M21 10V14",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7V12L15 14",
  check: "M4 12 10 18 20 6",
  print: "M6 9V3H18V9M6 18H3V9H21V18H18M6 14H18V21H6Z",
  expand: "M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15",
  heart: "M12 21 3 12C-2 5 7 0 12 6C17 0 26 5 21 12Z",
};
const ico = (k) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' +
  lineIcons[k] +
  '"/></svg>';
const panda =
  '<svg class="panda" viewBox="0 0 50 50" aria-hidden="true"><circle cx="10" cy="12" r="8"/><circle cx="40" cy="12" r="8"/><path fill="white" stroke="currentColor" stroke-width="2.5" d="M4 27C4 0 46 0 46 27C46 49 4 49 4 27Z"/><ellipse cx="16" cy="24" rx="5" ry="7" transform="rotate(32 16 24)"/><ellipse cx="34" cy="24" rx="5" ry="7" transform="rotate(-32 34 24)"/><circle fill="white" cx="17" cy="22" r="1.7"/><circle fill="white" cx="33" cy="22" r="1.7"/><path d="M21 29Q25 27 29 29Q25 36 21 29"/></svg>';
const deskNames = {
  home: "Мой кабинет",
  lessons: "Мои уроки",
  practice: "Игры",
  library: "Мой словарь",
  parents: "Родителям",
  familyplan: "План занятий",
};
const school = [
  ["菜", "cài", "блюдо"],
  ["水", "shuǐ", "вода"],
  ["茶", "chá", "чай"],
];
function deskCard(h, icon, title, sub, cls = "") {
  return link(
    h,
    "<i>" +
      ico(icon) +
      "</i><span>" +
      title +
      "<small>" +
      sub +
      "</small></span>" +
      ico("arrow"),
    "d-item " + cls,
  );
}
function deskBanner(parent) {
  return `<div class="d-scene" style="background-image:url('${file("terrace.webp")}')"><div><h1>${parent ? "Китайский Дани" : "Привет, Даня!"}</h1><p>${parent ? "Как прошло занятие и что будем пробовать дальше." : "Панда открыла школьное кафе. Поможешь ей собрать заказ?"}</p>${parent ? link("familyplan", "План занятий" + ico("arrow"), "d-button") : link("cafe", ico("play") + "Играть в кафе", "d-button")}</div></div>`;
}
function deskSay(el, i) {
  document
    .querySelectorAll(".playing")
    .forEach((x) => x.classList.remove("playing"));
  if (i < 3) cafeSay(i);
  else say(keys[i - 3]);
  el.classList.add("playing");
  if (voice)
    voice.addEventListener("ended", () => el.classList.remove("playing"), {
      once: true,
    });
}
function vocabulary(indices) {
  return (
    '<div class="d-words">' +
    indices
      .map((i) => {
        let [h, p, t] = i < 3 ? school[i] : data[keys[i - 3]].split("|");
        return b(
          zh(h) +
            "<strong>" +
            p +
            "</strong><small>" +
            t +
            "</small>" +
            ico("sound"),
          "deskSay(this," + i + ")",
          "d-say",
          'aria-label="Послушать ' + p + " — " + t + '"',
        );
      })
      .join("") +
    "</div>"
  );
}
function lessonItem() {
  return link(
    s.page || 0,
    `<img src="${file("1.webp")}" alt=""><span><small>Урок 1</small>Гора в альбоме<small>${s.page ? "Продолжить с главы «" + titles[s.page] + "»" : "Открыть ещё раз"}</small></span>${ico("play")}`,
    "d-lesson",
  );
}
function student() {
  return (
    deskBanner(false) +
    `<div class="d-columns"><div><div class="d-line"><h2>Мои уроки</h2>${link("lessons", "Все уроки")}</div>${lessonItem()}<h2>Потренируемся?</h2><div class="d-grid">${deskCard(10, "wave", "Звуки", "Кисти и гора")}${deskCard(5, "pen", "Прописи", "Гора и три", "apricot")}${deskCard(3, "phones", "Тоны", "Путь голоса", "blue")}${deskCard("game", "game", "Игра дома", "Школа игрушек", "lemon")}</div></div>
<div><div class="d-line"><h2>Слова из школы</h2>${link("library", "В словарь")}</div><div class="d-paper"><p>Нажми и повтори за диктором.</p>${vocabulary([0, 1, 2])}</div>${link("parents", ico("people") + "Родителям" + ico("arrow"), "d-family")}</div></div>`
  );
}
function family() {
  return (
    deskBanner(true) +
    `<div class="d-columns"><div><h2>Как прошёл первый урок</h2><div class="d-paper"><small>22 декабря 2026 года</small><h3>Гора в альбоме</h3><p>Даня слушал учительницу в мультфильме, показывал тоны рукой и рисовал гору. Потом мы заглянули в школьную тетрадь и прочитали слова о еде и напитках.</p><p>Для игры со звуками Даня сам выбрал приседания. В следующий раз снова дадим ему выбрать движение для подсказки.</p><h3>На следующей встрече</h3><p>Поиграем в кафе. Сначала Даня услышит заказ, потом попробует сам попросить напиток. Затем изменим заказ. Проверим, какие слова Даня узнаёт на слух, какие читает без пиньиня и какие сам использует в разговоре.</p><p>Игорь, преподаватель китайского</p><div class="d-tools">${link(0, ico("book") + "Материалы урока")}${b(ico("print") + "Печать", "window.print()")}</div></div></div><div><h2>Дома вместе</h2><div class="d-paper"><p>Назовите напиток по-китайски вслух или включите запись. Пусть Даня покажет, что подать. Потом поменяйтесь ролями.</p>${vocabulary([1, 2])}${link("cafe", "Школьное кафе" + ico("arrow"), "d-button")}</div><p>Достаточно 5–7 минут. Если сегодня много школьных заданий, игру можно пропустить.</p></div></div>`
  );
}
function familyPlan() {
  return (
    '<div class="d-intro"><h1>Первые три месяца</h1><p>План на 24 индивидуальные встречи с Игорем по 45–50 минут, дважды в неделю. Уже знакомые темы из YCT 1 проверяем в разговоре, чтении и на слух. Порядок меняем по школьной тетради.</p></div><div class="d-road">' +
    [
      [
        "1–4",
        "Знакомые слова в новых ситуациях",
        "Рисование, кафе, семья и портфель. Проверяем, что Даня узнаёт на слух, что читает и о чём говорит сам.",
      ],
      [
        "5–8",
        "Повторение по результатам игр",
        "Вернёмся к словам, которые было трудно вспомнить. Поменяем картинки, голос и порядок вопросов.",
      ],
      [
        "9–16",
        "Короткие диалоги",
        "Научимся уточнять, выбирать и задавать встречный вопрос. Для чтения возьмём знакомые слова в новых сочетаниях.",
      ],
      [
        "17–24",
        "Разговор о себе",
        "Соберём небольшой рассказ по рисунку и попробуем ответить на дополнительный вопрос без готового текста.",
      ],
    ]
      .map(
        ([num, t, p]) =>
          '<div class="d-paper"><small>Встречи ' +
          num +
          "</small><h3>" +
          t +
          "</h3><p>" +
          p +
          "</p></div>",
      )
      .join("") +
    "</div><p>В конце каждого блока из восьми встреч сравним конкретные ответы. Отдельно отметим, где понадобился повтор или подсказка.</p>" +
    link("parents", "К заметке преподавателя", "d-button")
  );
}
function deskBody() {
  switch (route) {
    case "parents":
      return family();
    case "familyplan":
      return familyPlan();
    case "home":
      return student();
    case "lessons":
      return (
        '<div class="d-intro"><h1>Альбом уроков</h1><p>Вернись в класс к панде или выбери отдельную сцену.</p></div>' +
        lessonItem() +
        (s.page ? link(0, "Смотреть с начала", "d-replay") : "") +
        '<h2>Сцены урока</h2><div class="d-road">' +
        [1, 4, 8]
          .map((x, i) => link(x, img(i + 1) + titles[x], "d-paper d-shot"))
          .join("") +
        "</div>"
      );
    case "practice":
      return (
        '<div class="d-intro"><h1>Во что сыграем?</h1><p>Выбери одно задание на сегодня.</p></div><div class="d-grid">' +
        deskCard("cafe", "game", "Школьное кафе", "Собери заказ", "apricot") +
        deskCard(10, "wave", "Кисти и гора", "Сравни два звука") +
        deskCard(3, "phones", "Тоновые дорожки", "Покажи тон рукой", "blue") +
        deskCard(5, "pen", "Прописи", "Напиши знак", "lemon") +
        deskCard("game", "book", "Школа игрушек", "Побудь учителем") +
        deskCard(4, "sound", "Студия озвучки", "Стань голосом панды", "blue") +
        "</div>"
      );
    case "library":
      return (
        '<div class="d-intro"><h1>Слушай и повторяй</h1><p>Сначала скажи слово сам, потом нажми на него.</p></div><h2>Школьное кафе</h2>' +
        vocabulary([0, 1, 2]) +
        "<h2>В классе</h2>" +
        vocabulary([3, 4, 5, 6, 11, 12, 13, 15]) +
        "<h2>Рисуем и считаем</h2>" +
        vocabulary([7, 8, 9, 10, 14]) +
        row(b("Карта звуков", "atlas()") + link("words", "Слоги и тоны", "btn"))
      );
  }
}
function deskView() {
  let adult = ["parents", "familyplan"].includes(route);
  let items = adult
    ? [
        ["parents", "people"],
        ["familyplan", "book"],
        ["home", "home"],
      ]
    : [
        ["home", "home"],
        ["lessons", "book"],
        ["practice", "game"],
        ["library", "words"],
        ["parents", "people"],
      ];
  return (
    '<div class="d-shell"><aside class="d-side">' +
    link("home", panda + "<span>Альбом Дани</span>", "d-logo") +
    '<div class="d-menu">' +
    items
      .map(([id, ic]) =>
        link(
          id,
          ico(ic) + (adult && id === "home" ? "Кабинет Дани" : deskNames[id]),
          id === route ? "current" : "",
        ),
      )
      .join("") +
    '</div><div class="d-profile"><b>И</b><div>Игорь<small>Преподаватель</small></div></div></aside><div class="d-board"><div class="d-top"><strong>' +
    deskNames[route] +
    "</strong><div>" +
    link(
      adult ? "home" : "parents",
      ico(adult ? "home" : "people") + (adult ? "К Дане" : "Родителям"),
    ) +
    b(
      ico("expand"),
      "document.getElementById('full').click()",
      "",
      'aria-label="На весь экран"',
    ) +
    "</div></div>" +
    deskBody() +
    "</div></div>"
  );
}

