const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

const sheets = {
  girando: {
    columns: 4,
    rows: 2,
    durations: [350, 130, 130, 130, 130, 130, 130, 130],
  },
  tampa: {
    columns: 5,
    rows: 4,
    durations: [
      500, 120, 60, 50, 50, 50, 60, 80, 80, 90, 250, 250, 250, 250, 250, 60, 50,
      50, 60, 300,
    ],
  },
};

function playSprite(element) {
  const { columns, rows, durations } = sheets[element.dataset.sheet];
  let frame = 0;

  function show() {
    const column = frame % columns;
    const row = Math.floor(frame / columns);
    element.style.backgroundPosition = `${(column / (columns - 1)) * 100}% ${(row / (rows - 1)) * 100}%`;
    setTimeout(show, durations[frame]);
    frame = (frame + 1) % durations.length;
  }

  show();
}

if (!reducedMotion) {
  document.querySelectorAll(".sprite").forEach(playSprite);
}

const tv = document.querySelector("#tv");

if (tv) {
  const channels = tv.querySelectorAll("[data-channel]");
  const label = tv.querySelector("#tv-label");
  let current = 0;

  tv.addEventListener("click", () => {
    current = (current + 1) % channels.length;
    channels.forEach((channel, index) => (channel.hidden = index !== current));
    label.textContent = `CH 0${current + 1}`;
  });
}

const clock = document.querySelector("#clock");

if (clock) {
  const date = document.querySelector("#date");

  const tick = () => {
    const now = new Date();
    clock.textContent = now.toLocaleTimeString("en-GB");
    date.textContent = now.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  };

  tick();
  setInterval(tick, 1000);
}

document.querySelectorAll("[data-filters]").forEach((group) => {
  const items = document.querySelectorAll(group.dataset.filters);
  const count = document.querySelector(group.dataset.count);

  group.addEventListener("click", (event) => {
    const chosen = event.target.closest("button");
    if (!chosen) return;

    group
      .querySelectorAll("button")
      .forEach((button) =>
        button.setAttribute("aria-pressed", button === chosen),
      );

    let visible = 0;
    items.forEach((item) => {
      item.hidden = chosen.value !== "all" && item.dataset.tag !== chosen.value;
      if (!item.hidden) visible += 1;
    });

    count.textContent = visible;
  });
});

const ingredients = document.querySelector("#ingredients");

if (ingredients) {
  const boxes = ingredients.querySelectorAll("input");
  const done = document.querySelector("#ingredients-done");
  const bar = document.querySelector("#ingredients-bar");

  ingredients.addEventListener("change", () => {
    const checked = [...boxes].filter((box) => box.checked).length;
    done.textContent = checked;
    bar.style.setProperty("--value", `${(checked / boxes.length) * 100}%`);
  });
}
