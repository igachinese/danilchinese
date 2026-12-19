const $ = (q) => document.querySelector(q),
  main = $("main"),
  dialog = $("dialog"),
  key = "danil.lesson1.v1";
const data = {
  hi: "你好|nǐ hǎo|привет",
  sit: "请坐|qǐng zuò|садись, пожалуйста",
  listen: "请听|qǐng tīng|послушай, пожалуйста",
  read: "跟我读|gēn wǒ dú|повторяй за мной",
  mountain: "山|shān|гора",
  one: "一|yī|один",
  two: "二|èr|два",
  three: "三|sān|три",
  morning: "早上好|zǎoshang hǎo|доброе утро",
  evening: "晚上好|wǎnshang hǎo|добрый вечер",
  hello: "你好吗？|nǐ hǎo ma|как дела?",
  fire: "火|huǒ|огонь",
  good: "很好|hěn hǎo|очень хорошо",
  ma1: "妈|mā|мама",
  ma2: "麻|má|конопля",
  ma3: "马|mǎ|лошадь",
  ma4: "骂|mà|ругать",
};
const keys = Object.keys(data),
  commands = keys.slice(1, 4),
  titles = [
    "Гора в альбоме",
    "Первый звонок",
    "Три сигнала",
    "Тоновые дорожки",
    "Три вершины",
    "Мастерская",
    "Школьная тетрадь",
    "Снова в классе",
    "У вулкана",
    "Мой результат",
  ];
const marks = [
  "Без оценки",
  "Самостоятельно",
  "После повтора",
  "С опорой",
  "Нужно повторить",
];
const notes = [
  "0–3 мин. Попросите назвать три знакомых числа, поздоровайтесь по времени суток. Панда хочет нарисовать гору, но не знает правил в классе.",
  "3–7 мин. Включите звук компьютера в Zoom. Дайте паузу после приветствия. Жест показывает понимание. Для полного голосового ответа нужны приветствие и эхо. Тихий ответ принимаем. Если прозвучала только часть, запишите её ниже. Сначала отметьте первую попытку. Если всё легко, предложите поменяться ролями.",
  "13–17 мин. Подберите жест к каждой просьбе. Кулак на ладонь, ладонь к уху, эхо голосом. Затем уберите свой жест. Поменяйтесь ролями.",
  "17–21 мин. Сначала ровный и падающий, затем восходящий и низкий. Велосипед спускается в ложбинку. В середине фразы третий часто остаётся внизу. В приветствии перед другим третьим первый звучит как второй. Последний слог вопроса лёгкий. Значения тренировочных слогов учить не нужно.",
  "21–25 мин. Сначала слушаем без текста. Обсудите, чьи голоса слышны. Дублируйте одну роль. Бонус — произнесите вперемешку «три» и «гора», Даня показывает пальцы или крышу ладонями.",
  "25–28 мин. Сравните три вершины и три горизонтали. Сначала в воздухе, затем на бумаге. При нехватке времени только гора. Оцените письмо сами.",
  "28–38 мин. Первые пять минут — одна строка из школы. Спросите, что уже понятно. Следующие пять — сыграйте в учителя по этой строке. Без тетради используйте числа.",
  "38–43 мин. Повторите исходную сцену без текста. Засчитайте любой уместный ответ на приветствие. Отдельно отметьте жесты и слово. Если трудно, включите одну фразу, покажите вместе и вернитесь к сцене с отметкой помощи.",
  "43–46 мин. На природе учительница уже не просит сесть. Проверьте реакцию на услышанное, а не привычный порядок. Для новой самостоятельной пробы сами замените последнее слово числом.",
  "46–48 мин. Назовите конкретное действие, которое получилось. Дайте выбрать любимую реплику. Для 45 минут сократите разминку, тоны и письмо на минуту. Финал оставьте всегда.",
];
let s = {},
  n = -1,
  route,
  voice,
  music,
  frame,
  turn = 0,
  mode = "",
  round = 0,
  miss = 0;
try {
  s = JSON.parse(localStorage.getItem(key)) || {};
} catch {}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(s));
  } catch {
    $("#status").textContent =
      "Прогресс сохранится только до закрытия страницы";
  }
}
const file = (p) => window.pack?.[p] || p;
const b = (label, fn, cl = "", extra = "") =>
  `<button class="${cl}" onclick="${fn}" ${extra}>${label}</button>`;
const link = (h, l, c = "") => `<a href="#${h}" class="${c}">${l}</a>`;
const img = (i) =>
  `<img alt="Панда в школе рисования" src="${file(i + ".webp")}">`;
const row = (t) => '<div class="row">' + t + "</div>";
const details = (l, t) =>
  "<details><summary>" + l + "</summary>" + t + "</details>";
const esc = (v) =>
  String(v || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const zh = (t) => '<span lang="zh">' + t + "</span>";
const base = (k) => k.replace(/^p/, "");
function word(k, open = false) {
  let [h, p, t] = data[base(k)].split("|");
  return (
    '<div class="word">' +
    b("▷ " + zh(h), `say('${k}')`) +
    [p, t]
      .map((v, i) =>
        open
          ? "<span>" + v + "</span>"
          : b(
              i ? "Перевод" : "Пиньинь",
              "this.textContent='" + v + "';this.disabled=true",
              "plain",
            ),
      )
      .join("") +
    "</div>"
  );
}
const words = (ks, open = false) =>
  '<div class="words">' + ks.map((k) => word(k, open)).join("") + "</div>";
function sound(k, rate = 1) {
  voice?.pause();
  voice = new Audio(file("a/" + k + ".mp3"));
  voice.playbackRate = rate;
  voice.play().catch(fail);
}
function say(k, r) {
  stopFilm();
  sound(k, r);
}
function fail(e) {
  if (e.name !== "AbortError")
    $("#status").textContent =
      "Не удалось включить звук или видео. Проверь соединение и повтори.";
}
function stopFilm() {
  cancelAnimationFrame(frame);
  voice?.pause();
  music?.pause();
  $("video")?.pause();
  if ($(".cue")) $(".cue").textContent = "";
  if ($("#pause")) $("#pause").hidden = true;
}
function hero(home) {
  return `<div class="hero" style="background-image:linear-gradient(${innerWidth < 621 ? "0deg" : "90deg"},#092d30f5 0%,#103636be 36%,transparent 75%),url('${file("4.webp")}')"><div><p>${home ? "Китайский язык" : "Урок 1"}</p><h1>${home ? "Привет, Даня!" : "Гора в альбоме"}</h1><p>${home ? "Сегодня в школе рисования тебя ждёт панда. Поможешь ей понять учительницу?" : "У панды есть кисти и бумага. Что скажет учительница перед началом урока?"}</p>${link(home ? s.page || 0 : 1, home ? (s.page ? "Продолжить урок" : "Открыть урок 1") : "Войти в класс", "btn primary")}</div></div>`;
}
function homePage() {
  return (
    hero(true) +
    '<div class="links">' +
    [
      ["0", 1, "Гора в альбоме", "Урок 1"],
      ["words", 2, "Мой словарь", "Слушай и повторяй"],
      ["game", 3, "Игра дома", "5–7 минут"],
    ]
      .map(([h, i, t, d]) =>
        link(h, img(i) + "<div>" + t + "<small>" + d + "</small></div>"),
      )
      .join("") +
    "</div>" +
    details(
      "История занятий",
      "Проведённых занятий пока нет. Урок 1 подготовлен.",
    )
  );
}
function menu() {
  stopFilm();
  $("article").innerHTML =
    "<h2>Главы</h2>" +
    order
      .map((i, pos) => link(i, pos + 1 + ". " + titles[i], "btn plain"))
      .join("") +
    details(
      "Игорю • план на 48 минут",
      order
        .map((i) => "<p><b>" + titles[i] + "</b> " + notes[i] + "</p>")
        .join("") +
        "Не перебивайте. «Спасибо, я услышал начало! Давай прокатим голос вместе». Повторы и опоры отмечайте до выставления оценки. Если помогали вне приложения, выбирайте соответствующую отметку.",
    ) +
    row(
      b("Карта звуков", "atlas()") +
        link("report", "Отчёт семье", "btn") +
        b("Начать заново", "resetLesson()"),
    );
  dialog.showModal();
}
function resetLesson() {
  if (confirm("Удалить отметки и заметки этого урока на устройстве?")) {
    s = {};
    save();
    dialog.close();
    location.hash = "0";
    render();
  }
}
function grade(id, label) {
  return `<div id="g${id}">${gradeBody(id, label)}</div>`;
}
function gradeBody(id, label) {
  let m = s[id] || 0,
    limit = s["help" + id] || 0;
  return (
    "<b>" +
    label +
    "</b><small>" +
    (limit === 3
      ? "Открыта опора"
      : limit === 2
        ? "Был повтор"
        : "Оценку выбирает учитель") +
    '</small><div class="row grade">' +
    [1, 2, 3, 4, 0]
      .map((i) =>
        b(
          marks[i],
          `mark('${id}',${i},'${label}')`,
          i === m ? "on" : "",
          i > 0 && i < limit ? "disabled" : "",
        ),
      )
      .join("") +
    "</div>"
  );
}
function mark(id, i, l) {
  s[id] = i;
  if (!i && /^(ear|talk)/.test(id)) s["help" + id] = s["level" + n] || 0;
  save();
  $("#g" + id).innerHTML = gradeBody(id, l);
}
function help(level) {
  s["level" + n] = Math.max(level, s["level" + n] || 0);
  for (let id of ["ear" + n, "talk" + n])
    if (!s[id]) s["help" + id] = s["level" + n];
  save();
  assess();
}
function assess() {
  if ($("#assessment"))
    $("#assessment").innerHTML =
      grade("ear" + n, "Понимание просьб учителя") +
      grade("talk" + n, "Ответ голосом") +
      note("note" + n, "Что услышал, сказал и где помогли");
}
function note(id, label) {
  return `<label>${label}<textarea rows="2" oninput="s['${id}']=this.value;save()">${esc(s[id])}</textarea></label>`;
}
function panel(i, body) {
  return (
    '<section class="split">' + img(i) + "<div>" + body + "</div></section>"
  );
}
function movieId() {
  return n === 4 ? 2 : n === 8 ? 3 : 1;
}
function script() {
  let greet = n === 4 ? "morning" : "hi",
    k = n === 4 ? "three" : n === 8 ? "fire" : "mountain";
  return [
    greet,
    "p" + greet,
    n === 8 ? null : "sit",
    "listen",
    "read",
    k,
    "p" + k,
  ];
}
function cinema() {
  let i = movieId();
  return `<section class="split"><div><div class="media"><video muted playsinline preload="auto" poster="${file(i + ".webp")}" src="${file(i + ".mp4")}"></video><div class="cue"></div></div>
${row(b("Смотреть", `playFilm('test')`, "primary", 'id="watch"') + b("Пауза", "pauseFilm()", "", 'id="pause" hidden'))}</div>
<div><h2>${titles[n]}</h2><p>${n === 4 ? "Какое число ты услышал? Кто произносит его первым?" : n === 8 ? "Теперь урок на природе. Какие просьбы прозвучат? Ответь за панду." : "Ты за панду. Ответь учительнице и покажи движениями, что она просит."}</p>
<div id="after"></div></div></section><div id="studio"></div><div id="assessment"></div>`;
}
function afterFilm() {
  $("#after").innerHTML =
    "<p>Что удалось расслышать? Что сделала бы панда?</p>" +
    row(
      b("Разобрать по репликам", "studio()") + b("Нужна подсказка", "hint()"),
    ) +
    '<div id="hint"></div><small>Сначала отметьте попытку ниже. Разбор учитывается как опора для ещё не оценённых ответов.</small>';
  $("#watch").textContent = "Смотреть ещё раз";
  assess();
}
function hint() {
  help(3);
  let el = $("#hint"),
    v = +(el.dataset.v || 0),
    k = script()[5];
  el.dataset.v = v + 1;
  el.innerHTML = [
    n === 8
      ? "Ладонь к уху. Какое слово прозвучало в конце?"
      : "Кулак на ладонь. Ладонь к уху. А потом эхо.",
    words([script()[0]]),
    words([script()[0], k], true) +
      "Теперь попроси учителя поменять последнее слово.",
  ][Math.min(2, v)];
}
function studio() {
  help(3);
  $("#studio").innerHTML =
    "<h2>Студия озвучки</h2><p>Послушай по одной реплике. Потом выбери, чей голос заменишь.</p>" +
    row(
      b("Оба голоса", `playFilm('all')`) +
        b("Я за панду", `playFilm('panda')`) +
        b("Я за учителя", `playFilm('teacher')`),
    ) +
    '<div class="words">' +
    script()
      .filter(Boolean)
      .map(
        (k) =>
          "<div><small>" +
          (k.startsWith("p") ? "Панда" : "Учительница") +
          "</small>" +
          word(k) +
          b("Медленно", `say('${k}',.75)`, "plain") +
          "</div>",
      )
      .join("") +
    "</div><p>Теперь ты учитель. Поздоровайся по-своему и выбери число для эха. Что ответит панда, если уже вечер?</p>";
  $("#studio").scrollIntoView();
}
function playFilm(m) {
  stopFilm();
  voice = null;
  mode = m;
  turn = 0;
  let v = $("video");
  v.currentTime = 0;
  if (m === "test") {
    if (s["seen" + n]) help(2);
    document.querySelector("#studio").innerHTML = "";
    document.querySelector("#after").innerHTML = "";
  }
  $(".media").scrollIntoView({ block: "center" });
  music = new Audio(file("music.mp3"));
  music.volume = 0.8;
  $("#pause").hidden = false;
  $("#pause").textContent = "Пауза";
  v.play()
    .then(() => {
      if (v !== $("video") || v.paused) return;
      music.play().catch(fail);
      tick();
    })
    .catch(fail);
}
function tick() {
  let v = $("video");
  if (!v) return;
  let t = v.currentTime;
  if (v.ended || t >= 15.94) {
    stopFilm();
    s["seen" + n] = true;
    save();
    afterFilm();
    return;
  }
  let times = [0.6, 2.8, 5, 7, 9, 11, 13];
  if (t >= times[turn]) {
    let k = script()[turn++];
    $(".cue").textContent = "";
    if (k) {
      let panda = k.startsWith("p"),
        mute =
          mode === "test"
            ? n !== 4 && panda
            : mode === "teacher"
              ? !panda
              : mode === "panda" && panda;
      if (!mute) sound(k);
      else if (mode !== "test")
        $(".cue").textContent = data[base(k)].split("|")[0];
    }
  }
  frame = requestAnimationFrame(tick);
}
function pauseFilm() {
  let v = $("video");
  if (!v.paused) {
    cancelAnimationFrame(frame);
    v.pause();
    music.pause();
    voice?.pause();
    $("#pause").textContent = "Продолжить";
  } else {
    v.play();
    music.play();
    if (voice && !voice.ended) voice.play();
    $("#pause").textContent = "Пауза";
    tick();
  }
}
