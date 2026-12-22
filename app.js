const actions = ["Сесть", "Слушать", "Повторить"],
  gesture = ["Кулачок на ладонь", "Ладонь к уху", "Ответь как эхо"];
function puzzle() {
  let tones = n === 3,
    home = route === "game",
    seq = tones
      ? ["ma4", "ma1", "ma3", "ma2"]
      : home
        ? ["read", "sit", "listen"]
        : ["listen", "read", "sit", "read"],
    k = seq[round];
  if (!k)
    return (
      "<h3>Теперь поменяемся ролями</h3>" +
      (home
        ? "Выбери фразу и прочитай её своей игрушке. Покажи, что она сделает." +
          words(commands) +
          details(
            "Вечерняя встреча",
            "Поздоровайся с пандой вечером. Попроси её повторить число два." +
              words(["evening", "read", "two"]),
          )
        : tones
          ? "Проведи рукой по дорожке, а учитель угадает тон." +
            words(["hello"]) +
            "Последнее «ma» произнеси легко, как маленький мыльный пузырь."
          : "Теперь ты учитель! Попроси Игоря сесть или повторить слово. Если он запутается, помоги ему.") +
      row(b("Сыграть снова", "round=0;updateGame()"))
    );
  return (
    "<p>" +
    (tones
      ? "Покажи рукой путь голоса. Какая дорожка подходит?"
      : home
        ? "Панда учит игрушки. Послушай и выбери, что им сделать."
        : "Покажи жестом, о чём просит учительница. Затем выбери действие.") +
    "</p>" +
    row(
      b("▷  Слушать", `say('${k}'); unlock()`, "primary") +
        b("Помедленнее", `say('${k}',.77);unlock()`),
    ) +
    '<div class="row" id="choices">' +
    (tones
      ? ["M6 12H94", "M6 42Q36 53 94 6", "M6 20Q48 81 94 8", "M6 6L94 52"]
          .map((path, i) =>
            b(
              `<svg viewBox="0 0 100 60"><path d="${path}"/></svg>${i + 1} тон`,
              `check('${k}','ma${i + 1}')`,
              "tone",
              "disabled",
            ),
          )
          .join("")
      : actions
          .map((a, i) => b(a, `check('${k}','${commands[i]}')`, "", "disabled"))
          .join("")) +
    '</div><div id="feedback" aria-live="polite"></div>'
  );
}
function unlock() {
  document
    .querySelectorAll("#choices button")
    .forEach((el) => (el.disabled = false));
}
function updateGame() {
  $("#game").innerHTML = puzzle();
  miss = 0;
}
function check(k, a) {
  let ok = k === a,
    tip = commands.includes(k)
      ? gesture[commands.indexOf(k)]
      : ["Ровная дорога", "В гору", "С горки в ложбинку и вверх", "Резко вниз"][
          +k[2] - 1
        ];
  if (ok)
    document
      .querySelectorAll("#choices button")
      .forEach((el) => (el.disabled = true));
  $("#feedback").innerHTML = ok
    ? "Точно! " +
      tip +
      ". " +
      word(k, true) +
      row(b("Дальше", "round++;updateGame()", "primary"))
    : "Спасибо за попытку! " +
      (++miss > 1 ? tip + word(k, true) : "Послушай ещё раз, можно медленнее.");
}
function results(report = false) {
  let label = (i) =>
    marks[s[i] || 0] +
    (s["help" + i] === 3
      ? " (открыта опора)"
      : s["help" + i] === 2
        ? " (повтор)"
        : "");
  let summary =
    "<table><tr><th>Навык</th><th>Сначала</th><th>В конце</th><th>У вулкана</th></tr>" +
    [
      ["ear", "Просьбы учителя"],
      ["talk", "Ответ"],
    ]
      .map(
        ([id, t]) =>
          "<tr><th>" +
          t +
          "</th>" +
          [1, 7, 8].map((i) => "<td>" + label(id + i) + "</td>").join("") +
          "</tr>",
      )
      .join("") +
    "</table><p>Тоны — " +
    label("tones") +
    ". Письмо — " +
    label("ink") +
    ".</p>";
  if (s.artStart || s.artEnd)
    summary +=
      "<p>Произношение s и sh. Сначала — " +
      label("artStart") +
      ". После игры — " +
      label("artEnd") +
      ".</p>";
  let fields = [
    ["note1", "Первая попытка"],
    ...(s.artNote ? [["artNote", "Наблюдения за звуками"]] : []),
    ["note7", "Что получилось в классе"],
    ["note8", "Как получилось на природе"],
    ["win", "Сильные стороны и фразы, которые Даня использовал"],
    ["next", "Что потренировать на следующем уроке"],
  ];
  if (report)
    return (
      "<section><h2>Гора в альбоме</h2><h3>Даня. Китайский язык, урок 1</h3><p>Цель — понять просьбы учительницы, показать действия и ответить за панду.</p>" +
      summary +
      fields
        .map(
          ([id, t]) =>
            "<p><b>" +
            t +
            "</b> — " +
            (esc(s[id]) || "Пока нет записи") +
            "</p>",
        )
        .join("") +
      "<h3>Примеры из урока</h3>" +
      ["hi", ...commands, "mountain", "fire"]
        .map((k) => data[k].replaceAll("|", " — "))
        .join("<br>") +
      "<p>На следующей встрече произнесите знакомые фразы в новом порядке. Сначала дайте время на ответ без жестов.</p>" +
      row(
        b("Печать или PDF", "window.print()", "primary") +
          link(9, "К записям", "btn noprint"),
      ) +
      "</section>"
    );
  return (
    '<section><div class="finish">' +
    img(4) +
    "<div><h2>Посмотри, чему ты сегодня научился!</h2><p>Панда закончила рисунок. А какой момент ты хочешь показать дома?</p></div></div>" +
    summary +
    row(
      link("game", "Игра дома", "btn primary") +
        link("report", "Отчёт семье", "btn"),
    ) +
    details(
      "Записи учителя • только на этом устройстве",
      fields.map((a) => note(...a)).join(""),
    ) +
    "</section>"
  );
}
function page() {
  if (n === 10) return soundGame();
  if (route === "cafe") return cafeView();
  if (route === "words")
    return (
      "<section><h2>Мой словарь</h2><p>Нажми на слово, чтобы услышать его.</p>" +
      link(10, "Лаборатория звуков", "btn") +
      words(keys.slice(0, 13), true) +
      details("Тренировка четырёх тонов", words(keys.slice(13), true)) +
      "</section>"
    );
  if (route === "game")
    return panel(
      3,
      '<h2>Школа игрушек</h2><small>Домашняя игра на 5–7 минут</small><div id="game">' +
        puzzle() +
        "</div>",
    );
  if (route === "report") return results(true);
  if (n === 0)
    return (
      hero(false) +
      details(
        "Разминка • до звонка",
        "Покажи любимое число на пальцах. Поздоровайся с пандой так, будто сейчас вечер." +
          details("Проверить после ответа", words(["one", "two", "evening"])),
      )
    );
  if ([1, 4, 7, 8].includes(n)) return cinema();
  if (n === 2)
    return panel(
      1,
      "<h2>Три сигнала</h2>" +
        commands
          .map(
            (k, i) =>
              '<div class="row">' + word(k, true) + gesture[i] + "</div>",
          )
          .join("") +
        b(
          "Спрятать слова и играть",
          `this.parentElement.innerHTML='<div id=game></div>';updateGame()`,
          "primary",
        ),
    );
  if (n === 3)
    return (
      "<section><h2>Тоновые дорожки</h2>" +
      details(
        "Разминка с голосом и рукой",
        "Прочитай слоги, затем проверь себя на слух. На третьем тоне велосипед спускается в ложбинку и поднимается." +
          words(["ma1", "ma2", "ma3", "ma4"], true),
      ) +
      '<div id="game">' +
      puzzle() +
      "</div>" +
      details(
        "Вместе с учителем",
        "Дайте два новых слога вразброс без жестов. Оцените эту отдельную пробу." +
          grade("tones", "Слышу и повторяю тоны"),
      ) +
      "</section>"
    );
  if (n === 5)
    return (
      ink() +
      details(
        "Вместе с учителем",
        "Скройте образец. Попросите написать знак по памяти на бумаге. Если нужна схема, отметьте опору." +
          grade("ink", "Порядок черт"),
      )
    );
  if (n === 6)
    return panel(
      2,
      "<h2>Твоя школьная страница</h2><p>Найди знакомый знак в тетради. Какую строчку попробуем прочитать вместе?</p>" +
        details(
          "Если тетради нет",
          "Выбери число. Попроси панду повторить его. Поменяйтесь ролями." +
            words(["read", "one", "two", "three"]),
        ) +
        details(
          "Секрет рисунка",
          "Что получится, если соединить огонь и гору?" +
            words(["fire", "mountain"]) +
            details("Проверить догадку", zh("火山") + " huǒshān — вулкан"),
        ),
    );
  return results();
}
function render() {
  stopFilm();
  dialog.close();
  round = miss = 0;
  route = location.hash.slice(1) || "home";
  const board = deskRoutes.includes(route);
  document.body.classList.toggle("board", board);
  if (board) {
    n = -1;
    main.innerHTML = deskView();
    window.scrollTo(0, 0);
    return;
  }
  n =
    route === "10" || route === "sounds"
      ? 10
      : /^[0-9]$/.test(route)
        ? +route
        : -1;
  const pos = order.indexOf(n);
  if (n >= 0) {
    s.page = n;
    save();
  } else if (!["home", "words", "game", "report", "cafe"].includes(route)) {
    location.replace("#home");
    return;
  }
  $("nav").innerHTML =
    n >= 0
      ? "<small>" +
        (pos + 1) +
        " из 11</small>" +
        b("Главы", "menu()") +
        link("words", "Словарь")
      : link(0, "Урок 1") +
        link("words", "Словарь") +
        link("game", "Игра дома");
  main.innerHTML =
    (n >= 0
      ? '<div class="rail">' +
        order
          .map(
            (i) =>
              `<a href="#${i}" title="${titles[i]}" aria-label="${titles[i]}" class="${i === n ? "at" : ""}"></a>`,
          )
          .join("") +
        "</div>"
      : "") + page();
  if (route === "cafe") bindCafe();
  if (n === 5) bindInk();
  if (s["seen" + n] && $("#after")) afterFilm();
  $("footer").innerHTML =
    n >= 0
      ? link(n ? order[pos - 1] : "home", n ? "Назад" : "В кабинет") +
        (n > 0 && n !== 9
          ? link(
              order[pos + 1],
              n === 8
                ? "Мой результат"
                : n === 10
                  ? "К игре «Три сигнала»"
                  : "Дальше",
              "btn primary",
            )
          : n === 9
            ? link("home", "В кабинет")
            : "")
      : route === "home"
        ? ""
        : link("home", "В кабинет") +
          (route === "cafe"
            ? link("library", "Слова из школы", "btn")
            : link(s.page || 0, "К уроку", "btn"));
  window.scrollTo(0, 0);
}
$("#full").onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    alert("Используй полноэкранный режим браузера.");
  }
};
dialog.onclick = (e) => {
  if (e.target.closest("a")) dialog.close();
};
window.onhashchange = render;
render();
async function loadFiles() {
  let st = $("#status");
  if (window.pack) {
    st.textContent = "Автономная версия";
    return;
  }
  let files = [
    "1.mp4",
    "2.mp4",
    "3.mp4",
    "music.mp3",
    ...Array.from("1234", (i) => i + ".webp"),
    ...keys
      .concat([
        "phi",
        "pmountain",
        "pone",
        "ptwo",
        "pthree",
        "pmorning",
        "pfire",
      ])
      .map((k) => "a/" + k + ".mp3"),
  ];
  let done = 0;
  try {
    if (!navigator.serviceWorker) throw Error();
    let reg = await navigator.serviceWorker.register("./sw.js");
    await navigator.serviceWorker.ready;
    let worker = reg.active;
    let channel = new MessageChannel();
    channel.port1.onmessage = ({ data }) => {
      st.textContent =
        data === "ready"
          ? "Материалы готовы офлайн"
          : data === "error"
            ? "Загрузка прервалась. Обновите страницу для повтора."
            : "Загружаем материалы " + data + " из " + files.length;
    };
    st.textContent = "Загружаем материалы…";
    worker.postMessage(files, [channel.port2]);
  } catch {
    st.textContent = "Для работы без сети открой автономный файл.";
  }
}
loadFiles();
