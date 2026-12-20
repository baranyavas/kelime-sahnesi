(() => {
  "use strict";

  const COLS = 6;
  const ROWS = 20;
  const CELL_COUNT = COLS * ROWS;
  const TARGET = 20;
  const DURATIONS = [30, 60];
  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const els = {
    board: document.getElementById("memBoard"),
    controls: document.getElementById("memControls"),
    hud: document.getElementById("memHud"),
    timeLabel: document.getElementById("memTimeLabel"),
    time: document.getElementById("memTime"),
    found: document.getElementById("memFound"),
    mistakes: document.getElementById("memMistakes"),
    live: document.getElementById("memLive")
  };

  const state = {
    phase: "idle", // idle | reveal | recall | won
    duration: DURATIONS[0],
    marked: new Set(),
    found: new Set(),
    mistakes: 0,
    revealEndsAt: 0,
    recallStartedAt: 0,
    elapsedMs: 0,
    timerId: 0
  };

  function formatClock(ms, mode = "floor") {
    const total = Math.max(0, mode === "ceil" ? Math.ceil(ms / 1000) : Math.floor(ms / 1000));
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    return `${mins}:${String(secs).padStart(2, "0")}`;
  }

  function durationLabel(value) {
    return value === 60 ? "1 dk" : `${value} sn`;
  }

  function announce(message) {
    if (!els.live) return;
    els.live.textContent = "";
    window.setTimeout(() => { els.live.textContent = message; }, 30);
  }

  function setHud({ label, time, found, mistakes }) {
    if (label !== undefined) els.timeLabel.textContent = label;
    if (time !== undefined) els.time.textContent = time;
    if (found !== undefined) els.found.textContent = found;
    if (mistakes !== undefined) els.mistakes.textContent = String(mistakes);
  }

  function clearTimer() {
    if (state.timerId) {
      window.clearInterval(state.timerId);
      state.timerId = 0;
    }
  }

  function buildBoard() {
    els.board.innerHTML = "";
    for (let index = 0; index < CELL_COUNT; index += 1) {
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "mem-cell";
      cell.dataset.index = String(index);
      cell.setAttribute("role", "gridcell");
      cell.setAttribute("aria-label", `Kare ${index + 1}`);
      cell.disabled = true;
      els.board.appendChild(cell);
    }
  }

  function chooseMarked() {
    const marked = new Set();
    const rowCounts = new Array(ROWS).fill(0);
    const colCounts = new Array(COLS).fill(0);
    let attempts = 0;

    while (marked.size < TARGET && attempts < 6000) {
      attempts += 1;
      const index = Math.floor(Math.random() * CELL_COUNT);
      if (marked.has(index)) continue;
      const row = Math.floor(index / COLS);
      const col = index % COLS;
      if (rowCounts[row] >= 2 || colCounts[col] >= 4) continue;
      marked.add(index);
      rowCounts[row] += 1;
      colCounts[col] += 1;
    }

    if (marked.size < TARGET) {
      const remaining = Array.from({ length: CELL_COUNT }, (_, i) => i).filter((i) => !marked.has(i));
      for (let i = remaining.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [remaining[i], remaining[j]] = [remaining[j], remaining[i]];
      }
      for (const index of remaining) {
        if (marked.size >= TARGET) break;
        marked.add(index);
      }
    }
    return marked;
  }

  function renderControls() {
    if (state.phase === "idle") {
      els.controls.innerHTML = `
        <p class="mem-help">Önce yeşil kareleri ezberle, sonra hepsini bul.</p>
        <div class="mem-duration" role="group" aria-label="Gösterim süresi">
          ${DURATIONS.map((value) => `
            <button class="mem-pill ${value === state.duration ? "is-active" : ""}" type="button" data-duration="${value}" aria-pressed="${value === state.duration}">${durationLabel(value)}</button>
          `).join("")}
        </div>
        <button class="btn btn-gold mem-main-btn" type="button" data-action="start">Başla</button>`;
      return;
    }

    if (state.phase === "reveal") {
      els.controls.innerHTML = `<p class="mem-help mem-help--strong">Ezberle! Yeşil kareler birazdan kapanacak.</p>`;
      return;
    }

    if (state.phase === "recall") {
      els.controls.innerHTML = `<p class="mem-help mem-help--strong">Kareler kapandı. Yeşil olanları bul.</p>`;
      return;
    }

    els.controls.innerHTML = `
      <p class="mem-result"><strong>20 / 20</strong><span>Süre <b>${formatClock(state.elapsedMs)}</b> · Hata <b>${state.mistakes}</b> · Gösterim <b>${durationLabel(state.duration)}</b></span></p>
      <div class="mem-actions">
        <button class="btn btn-gold" type="button" data-action="again">Tekrar Oyna</button>
        <button class="btn btn-ghost" type="button" data-action="change">Süreyi Değiştir</button>
      </div>`;
  }

  function resetCells() {
    Array.from(els.board.children).forEach((cell, index) => {
      cell.className = "mem-cell";
      cell.disabled = true;
      cell.setAttribute("aria-label", `Kare ${index + 1}`);
    });
    els.board.classList.remove("is-reveal", "is-recall", "is-won");
  }

  function resetToIdle() {
    clearTimer();
    state.phase = "idle";
    state.marked.clear();
    state.found.clear();
    state.mistakes = 0;
    state.elapsedMs = 0;
    state.revealEndsAt = 0;
    state.recallStartedAt = 0;
    resetCells();
    setHud({
      label: "Süre",
      time: formatClock(state.duration * 1000),
      found: `0/${TARGET}`,
      mistakes: 0
    });
    renderControls();
    announce("Hazır. 20 yeşil kareyi ezberlemek için Başla düğmesine bas.");
  }

  function scrollToHud() {
    if (!els.hud) return;
    const top = window.scrollY + els.hud.getBoundingClientRect().top - 12;
    window.scrollTo({ top: Math.max(0, top), behavior: REDUCED_MOTION ? "auto" : "smooth" });
  }

  function startReveal() {
    clearTimer();
    state.phase = "reveal";
    state.marked = chooseMarked();
    state.found.clear();
    state.mistakes = 0;
    state.elapsedMs = 0;
    state.recallStartedAt = 0;

    Array.from(els.board.children).forEach((cell, index) => {
      cell.className = "mem-cell";
      cell.disabled = true;
      cell.setAttribute("aria-label", `Kare ${index + 1}`);
      if (state.marked.has(index)) cell.classList.add("is-marked");
    });
    els.board.classList.remove("is-recall", "is-won");
    els.board.classList.add("is-reveal");

    setHud({
      label: "Kalan süre",
      time: formatClock(state.duration * 1000),
      found: `0/${TARGET}`,
      mistakes: 0
    });
    renderControls();
    announce(`20 yeşil kare ${durationLabel(state.duration)} boyunca gösteriliyor. Ezberle.`);

    state.revealEndsAt = Date.now() + state.duration * 1000;
    state.timerId = window.setInterval(tick, 100);
    scrollToHud();
  }

  function beginRecall() {
    clearTimer();
    state.phase = "recall";
    state.found.clear();
    state.mistakes = 0;
    state.recallStartedAt = Date.now();
    state.elapsedMs = 0;

    Array.from(els.board.children).forEach((cell, index) => {
      cell.classList.remove("is-marked", "is-wrong", "is-found");
      cell.disabled = false;
      cell.setAttribute("aria-label", `Kapalı kare ${index + 1}`);
    });
    els.board.classList.remove("is-reveal", "is-won");
    els.board.classList.add("is-recall");

    setHud({
      label: "Süre",
      time: "0:00",
      found: `0/${TARGET}`,
      mistakes: 0
    });
    renderControls();
    announce("Kareler kapandı. Yeşil olan 20 kareyi bulmaya çalış.");
    state.timerId = window.setInterval(tick, 100);
  }

  function tick() {
    if (state.phase === "reveal") {
      const remaining = state.revealEndsAt - Date.now();
      if (remaining <= 0) {
        beginRecall();
        return;
      }
      els.timeLabel.textContent = "Kalan süre";
      els.time.textContent = formatClock(remaining, "ceil");
      return;
    }
    if (state.phase === "recall") {
      const elapsed = Date.now() - state.recallStartedAt;
      els.timeLabel.textContent = "Süre";
      els.time.textContent = formatClock(elapsed);
    }
  }

  function selectCell(index) {
    if (state.phase !== "recall") return;
    const cell = els.board.children[index];
    if (!cell || cell.disabled) return;
    if (cell.classList.contains("is-wrong")) return;

    if (state.marked.has(index)) {
      cell.classList.remove("is-wrong");
      cell.classList.add("is-found");
      cell.disabled = true;
      cell.setAttribute("aria-label", `Bulundu: kare ${index + 1}`);
      state.found.add(index);
      els.found.textContent = `${state.found.size}/${TARGET}`;
      if (state.found.size >= TARGET) win();
      return;
    }

    state.mistakes += 1;
    els.mistakes.textContent = String(state.mistakes);
    cell.classList.add("is-wrong");
    window.setTimeout(() => {
      cell.classList.remove("is-wrong");
    }, 430);
  }

  function win() {
    clearTimer();
    state.phase = "won";
    state.elapsedMs = Date.now() - state.recallStartedAt;
    Array.from(els.board.children).forEach((cell) => {
      cell.disabled = true;
      cell.classList.remove("is-wrong");
    });
    els.board.classList.remove("is-recall");
    els.board.classList.add("is-won");
    setHud({
      label: "Süre",
      time: formatClock(state.elapsedMs),
      found: `${TARGET}/${TARGET}`,
      mistakes: state.mistakes
    });
    renderControls();
    announce(`Tebrikler, 20'de 20 yaptın. Süre ${formatClock(state.elapsedMs)}, hata ${state.mistakes}.`);
    window.setTimeout(() => {
      els.controls.scrollIntoView({ behavior: REDUCED_MOTION ? "auto" : "smooth", block: "center" });
      const again = els.controls.querySelector('[data-action="again"]');
      if (again) again.focus({ preventScroll: true });
    }, 220);
  }

  function handleControlsClick(event) {
    const button = event.target.closest("button");
    if (!button) return;

    if (button.dataset.duration) {
      if (state.phase !== "idle") return;
      const next = Number(button.dataset.duration);
      if (!DURATIONS.includes(next)) return;
      state.duration = next;
      setHud({ time: formatClock(state.duration * 1000) });
      renderControls();
      const active = els.controls.querySelector(`[data-duration="${next}"]`);
      if (active) active.focus({ preventScroll: true });
      return;
    }

    if (button.dataset.action === "start" && state.phase === "idle") {
      startReveal();
      return;
    }
    if (button.dataset.action === "again" && state.phase === "won") {
      startReveal();
      return;
    }
    if (button.dataset.action === "change" && state.phase === "won") {
      resetToIdle();
      const active = els.controls.querySelector(`[data-duration="${state.duration}"]`);
      if (active) active.focus({ preventScroll: true });
      els.controls.scrollIntoView({ behavior: REDUCED_MOTION ? "auto" : "smooth", block: "center" });
    }
  }

  function init() {
    buildBoard();
    els.board.addEventListener("click", (event) => {
      const cell = event.target.closest(".mem-cell");
      if (!cell) return;
      selectCell(Number(cell.dataset.index));
    });
    els.controls.addEventListener("click", handleControlsClick);
    resetToIdle();
  }

  init();
})();
