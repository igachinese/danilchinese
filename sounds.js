journey.examples.zh[1] = "Zhōngguó";
journey.examples.j[2] = "сколько? (о небольшом числе)";
const order = [0, 1, 10, 2, 3, 4, 5, 6, 7, 8, 9];
titles[10] = "Кисти и гора";
notes[10] =
  "7–13 мин. Дайте назвать число и рисунок без модели. Если слово забыто, дайте образец и отметьте опору. Минуту слушаем, две сравниваем по схеме, две играем на слух, минуту меняемся ролями. Не тяните язык назад силой. Если оба звука уже различимы, переходите к смене ролей. Атлас держите в резерве для одной трудности из тетради.";
const tips = {
  a: "Открой рот, язык свободно лежит внизу.",
  o: "Округли губы. Прислушайся к концу слога в примере.",
  e: "Губы спокойные. Спинка языка чуть поднимается сзади.",
  i: "Улыбнись. Кончик у нижних зубов, передняя часть языка высоко.",
  u: "Вытяни губы трубочкой. Задняя часть языка поднята.",
  v: "Начни с «и». Оставь язык на месте, а губы округли трубочкой.",
  b: "Сомкни губы и открой их коротко, без сильного выдоха.",
  p: "Губы вместе. Отпусти воздух так, чтобы качнулся листочек.",
  m: "Сомкни губы и погуди носом. Язык отдыхает.",
  f: "Верхние зубы слегка касаются нижней губы. Выдувай воздух.",
  d: "Кончик касается бугорка за верхними зубами. Отпусти без сильного выдоха.",
  t: "Коснись бугорка за верхними зубами. Отпусти с заметным выдохом.",
  n: "Кончик у бугорка за верхними зубами. Голос гудит в носу.",
  l: "Кончик на бугорке за верхними зубами. Воздух идёт по бокам языка.",
  g: "Задняя часть языка касается мягкого нёба. Отпусти без сильного выдоха.",
  k: "Задняя часть языка касается мягкого нёба. Отпусти с выдохом на ладонь.",
  h: "Приподними заднюю часть языка. Оставь щёлку и тихо выдохни.",
  j: "Кончик внизу у зубов. Передняя часть языка касается нёба и отходит без сильного выдоха.",
  q: "Кончик у нижних зубов. Передняя часть языка касается нёба и отпускает струйку воздуха на ладонь.",
  x: "Кончик у нижних зубов. Приподними переднюю часть языка и оставь щёлку для мягкого шороха.",
  z: "Кончик у передних зубов. На миг закрой дорожку воздуху и открой узкую щёлку без сильного выдоха.",
  c: "Кончик у передних зубов. На миг закрой дорожку, затем отпусти воздух с заметным выдохом.",
  s: "Кисточка впереди. Кончик у нижних передних зубов. Оставь узкую щёлку и пусти тонкую струйку воздуха.",
  zh: "Кончик чуть вверх и назад за бугорок. Коснись нёба и отпусти без сильного выдоха.",
  ch: "Кончик чуть вверх и назад за бугорок. Коснись нёба, затем отпусти с выдохом на ладонь.",
  sh: "Кисточка чуть вверх и назад, за бугорок у верхних зубов. Не касайся нёба. Оставь щёлку для шороха.",
  r: "Кончик чуть вверх и назад за бугорок. Не касайся нёба. Добавь голос, без дрожания кончика.",
};
const families = [
  "a",
  "o",
  "e",
  "i",
  "u",
  "v",
  "b-p-m-f",
  "d-t-n-l",
  "g-k-h",
  "j",
  "q",
  "x",
  "z-c-s",
  "zh-ch-sh-r",
];
const glyph = (k) => (k === "v" ? "ü" : k);
const figure = (k) =>
  '<img class="mouth" alt="Положение языка и губ для ' +
  glyph(k) +
  '" src="' +
  journey.art[families.find((x) => x.split("-").includes(k))] +
  '">';
function atlasPlay(k, rate) {
  stopFilm();
  voice = new Audio(journey.audio[journey.examples[k][0]]);
  voice.playbackRate = rate;
  voice.play().catch(fail);
}
function atlas(k = "s") {
  stopFilm();
  $("article").innerHTML =
    '<h2>Карта звуков</h2><p>Скажи слово, проверь по схеме и повтори без неё.</p><div class="soundKeys">' +
    Object.keys(tips)
      .map((x) => b(glyph(x), "atlas('" + x + "')", x === k ? "on" : ""))
      .join("") +
    '</div><div class="atlasPair">' +
    figure(k) +
    "<div><h2>" +
    glyph(k) +
    "</h2><p>" +
    tips[k] +
    "</p>" +
    zh(journey.examples[k][0]) +
    " " +
    journey.examples[k].slice(1).join(" — ") +
    row(
      b("Слушать", "atlasPlay('" + k + "',1)", "primary") +
        b("Медленнее", "atlasPlay('" + k + "',.78)"),
    ) +
    "</div></div><small>Схемы и примеры из Chinese Journey. На общей схеме группы смотри, где работает язык. Движение и выдох подсказывает текст. В 四 (sì, четыре) и 十 (shí, десять) слушай начало. Буква i здесь звучит иначе, чем в 七 (qī, семь).</small>";
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
const clue = (k) =>
  k === "s"
    ? '<svg viewBox="0 0 160 100" aria-label="Три кисти">' +
      [35, 80, 125]
        .map(
          (x) =>
            `<g transform="translate(${x} 50) rotate(15)"><path stroke="var(--red)" stroke-width="10" stroke-linecap="round" d="M0 39V-12"/><path fill="currentColor" d="M-6 -13Q-18 -26 2 -47Q2 -36 8 -30Q13 -21 6 -13Z"/><path stroke="var(--gold)" stroke-width="6" d="M-6 -9H6"/></g>`,
        )
        .join("") +
      "</svg>"
    : '<svg viewBox="0 0 160 100" aria-label="Гора"><path fill="currentColor" d="M4 86L80 8L156 86Z"/><path fill="var(--paper)" d="M45 55L80 18L114 54L83 42L72 51L63 43Z"/></svg>';
const target = (k) => (k === "s" ? "three" : "mountain");
function pairTrial(end) {
  let id = end ? "artEnd" : "artStart";
  return (
    '<div class="split"><div class="row trial">' +
    (end ? ["sh", "s"] : ["s", "sh"])
      .map((k) => b(clue(k), "pickClue(this)"))
      .join("") +
    "</div><div><h2>" +
    (end ? "Теперь ты учитель" : "Кисти и гора") +
    "</h2><p>" +
    (end
      ? "Загадай картинку молча, не нажимай. Скажи слово. Игорь покажет, что услышал. Теперь загадай другую."
      : "Сколько здесь кистей? Что нарисовала панда? Назови по-китайски, как умеешь.") +
    '</p><p id="choice" aria-live="polite"></p>' +
    details(
      "Игорю • отметить попытку",
      "Слушайте начало обоих слов. Примите тихий ответ. Если дали модель, отметьте опору." +
        grade(id, "Как прозвучали два слова") +
        (end ? note("artNote", "Что изменилось и что проверить ещё") : ""),
    ) +
    "</div></div>"
  );
}
function pickClue(el) {
  document
    .querySelectorAll(".trial button")
    .forEach((x) => x.classList.toggle("on", x === el));
  $("#choice").textContent = "А теперь скажи вслух. Можно тихонько.";
}
function compare(k) {
  return (
    '<div class="split">' +
    figure(k) +
    "<div><h2>Где кончик языка?</h2>" +
    row(
      ["s", "sh"]
        .map((x) => b(x, `brush('${x}')`, k === x ? "on" : ""))
        .join(""),
    ) +
    "<p>" +
    tips[k] +
    "</p>" +
    word(target(k), true) +
    b("Медленно", `say('${target(k)}',.78)`) +
    "<p>Покажи путь кисточки пальцем. Попробуй сказать слово ещё раз.</p>" +
    row(
      ["Так и говорил", "Попробовал иначе", "Давай вместе"]
        .map((t, i) => b(t, "reflect(" + i + ",this)"))
        .join(""),
    ) +
    '<small id="reflection" aria-live="polite"></small></div></div>'
  );
}
function reflect(i, el) {
  for (let x of el.parentNode.children) x.classList.toggle("on", x === el);
  $("#reflection").textContent = [
    "Поменяй кисточку и сравни звук.",
    "Что изменилось в начале слова? Покажи пальцем.",
    "Сначала послушай медленно, потом повтори вместе с Игорем.",
  ][i];
}
function brush(k) {
  stopFilm();
  $("#work").innerHTML = compare(k);
}
let deck = [],
  earIndex = 0,
  heard = false;
function earGame() {
  let over = earIndex === deck.length;
  return (
    '<div class="split"><div class="row trial">' +
    (over
      ? img(2)
      : ["s", "sh"]
          .map((k) => b(clue(k), `guessBrush('${k}')`, "", "disabled"))
          .join("")) +
    "</div><div><h2>" +
    (over ? "Теперь без схем" : "Что говорит панда?") +
    "</h2>" +
    (over
      ? "Вспомни оба движения. В следующем раунде панда будет слушать тебя."
      : "<p>Послушай и выбери кисти или гору. Можно показать пальцем.</p>" +
        row(
          b("▷ Слушать", "hearBrush()", "primary") +
            b("Медленно", "hearBrush(.78)"),
        ) +
        '<div id="reply" aria-live="polite"></div>') +
    "</div></div>"
  );
}
function hearBrush(rate = 1) {
  say("p" + target(deck[earIndex]), rate);
  heard = true;
  document
    .querySelectorAll(".trial button")
    .forEach((x) => (x.disabled = false));
}
function guessBrush(k) {
  if (!heard) return;
  if (k !== deck[earIndex]) {
    $("#reply").innerHTML =
      "Спасибо за попытку! Прислушайся к самому началу." +
      row(b("Сравнить два слова", "goBrush(1)"));
    hearBrush(0.78);
    return;
  }
  heard = false;
  document
    .querySelectorAll(".trial button")
    .forEach((x) => (x.disabled = true));
  $("#reply").innerHTML =
    "Ты услышал " +
    (k === "s" ? "«три»." : "«гора».") +
    word(target(k), true) +
    row(
      b(
        earIndex === 3 ? "Закончить раунд" : "Следующий звук",
        "nextEar()",
        "primary",
      ),
    );
}
function nextEar() {
  earIndex++;
  $("#work").innerHTML = earGame();
}
function goBrush(i) {
  stopFilm();
  s.brush = i;
  save();
  main.innerHTML = soundGame();
  window.scrollTo(0, 0);
}
function soundGame() {
  let i = s.brush || 0;
  if (i === 2) {
    deck =
      Math.random() < 0.5 ? ["s", "sh", "sh", "s"] : ["sh", "s", "s", "sh"];
    earIndex = 0;
    heard = false;
  }
  return (
    '<section class="brush"><div class="row steps">' +
    ["Моя проба", "Две схемы", "Угадай на слух", "Меняемся ролями"]
      .map((t, j) => b(t, "goBrush(" + j + ")", j === i ? "on" : ""))
      .join("") +
    '</div><div id="work">' +
    (i === 1 ? compare("s") : i === 2 ? earGame() : pairTrial(i === 3)) +
    '</div><div class="row">' +
    b("Карта звуков", "atlas()", "plain") +
    (i < 3
      ? b(
          ["Проверить с пандой", "Играть на слух", "Загадать слово"][i],
          "goBrush(" + (i + 1) + ")",
          "primary",
        )
      : link(2, "К игре «Три сигнала»", "btn primary")) +
    "</div></section>"
  );
}
