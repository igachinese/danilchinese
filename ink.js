function ink() {
  return `<style>
.inkBox{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:clamp(14px,3vw,48px);margin:16px auto;color:var(--ink)}
.inkBoard{position:relative;width:min(100%,43vh,380px);aspect-ratio:1;border:2px solid var(--ink);background:var(--paper);overflow:hidden;border-radius:12px}
.inkBoard canvas,.inkBoard svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.inkBoard canvas{cursor:crosshair;touch-action:none}
.inkTools{width:min(100%,365px);display:grid;gap:14px}
.inkTools div{display:flex;gap:10px;flex-wrap:wrap}
.inkTools button{flex:1;padding:12px 10px;font-size:clamp(16px,1.5vw,21px);line-height:1.2}
.inkTools button[aria-pressed=true],.inkTools .inkNext{background:var(--ink);color:var(--paper)}
.inkTools span{display:block;font-size:2em;font-family:"KaiTi","Noto Serif SC",serif}
.inkHint{font-size:clamp(18px,1.6vw,24px);line-height:1.3;min-height:2.6em}
.inkDemo{stroke-dasharray:100;animation:inkDraw 1.1s ease-in-out}
@keyframes inkDraw{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}
@media(prefers-reduced-motion:reduce){.inkDemo{animation:none}}
</style>
<section class="inkBox" aria-label="Пропись">
<div class="inkBoard"><svg aria-hidden="true" viewBox="0 0 300 300">
<path d="M0 0L300 300M0 300L300 0M150 0V300M0 150H300" stroke="currentColor" opacity=".24" stroke-dasharray="6 6"/>
<g fill="none" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"></g></svg>
<canvas width="900" height="900" aria-label="Пиши пальцем или мышью"></canvas></div>
<div class="inkTools"><div><button type="button" lang="ru"><span lang="zh">山</span>shān · гора</button><button type="button"><span lang="zh">三</span>sān · три</button></div>
<div class="inkHint" aria-live="polite"></div>
<button type="button" class="inkNext"></button>
<div><button type="button">Отменить</button><button type="button">Очистить</button></div></div></section>`;
}
function bindInk() {
  const box = document.querySelector(".inkBox");
  const [mountain, three, next, undo, clear] = box.querySelectorAll("button");
  const canvas = box.querySelector("canvas"),
    ctx = canvas.getContext("2d");
  const data = [
    [
      ["M150 36V231", "Веди вниз от средней вершины."],
      ["M55 108V231H245", "Вниз слева и сразу вправо, не отрывая руки."],
      ["M245 100V253", "Теперь вниз справа."],
    ],
    [
      ["M75 64H225", "Слева направо, сверху."],
      ["M94 144H206", "Ещё раз, чуть короче."],
      ["M38 229H262", "Внизу самая длинная линия."],
    ],
  ];
  const histories = [[], []];
  let current = 0,
    step = 0,
    pointer = null;
  function redraw() {
    ctx.clearRect(0, 0, 900, 900);
    ctx.strokeStyle = getComputedStyle(box).color;
    ctx.lineWidth = 39;
    ctx.lineJoin = ctx.lineCap = "round";
    for (const path of histories[current]) {
      ctx.beginPath();
      ctx.moveTo(...path[0]);
      for (const p of path) ctx.lineTo(...p);
      ctx.stroke();
    }
    undo.disabled = !histories[current].length;
  }
  function show() {
    mountain.setAttribute("aria-pressed", String(!current));
    three.setAttribute("aria-pressed", String(!!current));
    box.querySelector("g").innerHTML = data[current]
      .slice(0, step)
      .map(
        ([d], i) =>
          '<path pathLength="100" d="' +
          d +
          '" ' +
          (i === step - 1
            ? 'stroke="var(--red)" class="inkDemo"'
            : 'stroke="currentColor" opacity=".25"') +
          "/>",
      )
      .join("");
    box.querySelector(".inkHint").textContent = step
      ? step + "/3. " + data[current][step - 1][1]
      : "Напиши сам или посмотри, как идёт кисть.";
    next.textContent =
      step === 3
        ? "Скрыть образец"
        : step
          ? "Следующая черта"
          : "Показать первую черту";
    redraw();
  }
  [mountain, three].forEach(
    (b, i) =>
      (b.onclick = () => {
        pointer = null;
        current = i;
        step = 0;
        show();
      }),
  );
  next.onclick = () => {
    step = (step + 1) % 4;
    show();
  };
  undo.onclick = () => {
    pointer = null;
    histories[current].pop();
    redraw();
  };
  clear.onclick = () => {
    pointer = null;
    histories[current] = [];
    step = 0;
    show();
  };
  function point(e) {
    const r = canvas.getBoundingClientRect();
    return [
      ((e.clientX - r.left) * 900) / r.width,
      ((e.clientY - r.top) * 900) / r.height,
    ];
  }
  canvas.onpointerdown = (e) => {
    if (pointer !== null || e.button !== 0) return;
    pointer = e.pointerId;
    canvas.setPointerCapture(pointer);
    histories[current].push([point(e)]);
    redraw();
  };
  canvas.onpointermove = (e) => {
    if (e.pointerId === pointer) {
      histories[current].at(-1).push(point(e));
      redraw();
    }
  };
  canvas.onlostpointercapture =
    canvas.onpointerup =
    canvas.onpointercancel =
      (e) => {
        if (pointer === e.pointerId) pointer = null;
      };
  show();
}
