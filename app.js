/* =========================================================
   KELİME SAHNESİ — oyun motoru
   ========================================================= */
(() => {
  "use strict";

  const GAME = window.KELIME_SAHNESI;
  if (!GAME) {
    console.error("Kelime Sahnesi: questions.js yüklenemedi.");
    return;
  }

  const EPISODES = GAME.episodes;
  const CFG = GAME.config;
  const TOTAL_QUESTIONS = CFG.questionsPerEpisode || 14;
  const MAIN_SECONDS = CFG.mainSeconds;
  const ANSWER_SECONDS = CFG.answerSeconds;
  const POINTS_PER_LETTER = CFG.pointsPerLetter;
  const MAX_SCORE = EPISODES[0].questions.reduce((sum, q) => sum + q.answer.length * POINTS_PER_LETTER, 0);
  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ASSET_VERSION = "20261207-1";

  const STORAGE = {
    name: "kelimeSahnesi.name.v1",
    sound: "kelimeSahnesi.sound.v1",
    best: "kelimeSahnesi.best.v1"
  };

  const CATEGORY_COLORS = {
    "Doğa": "#8bd8b2",
    "Mutfak": "#f2bd75",
    "Edebiyat": "#d9b3ff",
    "Hayvanlar": "#f2a8bf",
    "Giyim": "#b9c8ff",
    "Günlük": "#d3d8a1",
    "Ev": "#e3b18d",
    "Gezi": "#90c7ed",
    "Kültür": "#d8ba78",
    "Bilim": "#9cb8ff",
    "Kavram": "#c9a8f1",
    "Eğitim": "#8cd8cc",
    "Müzik": "#f1a8df",
    "Teknoloji": "#8fc5ff",
    "Sanat": "#e9a8ff",
    "Ulaşım": "#a7c9e5",
    "Mimari": "#dcb98c",
    "Tarih": "#d7c08d",
    "Spor": "#95d7a6"
  };

  const store = {
    getString(key, fallback = "") {
      try {
        const value = window.localStorage.getItem(key);
        return value === null ? fallback : value;
      } catch (_) {
        return fallback;
      }
    },
    setString(key, value) {
      try { window.localStorage.setItem(key, value); } catch (_) { /* sessiz */ }
    },
    getJSON(key, fallback) {
      try {
        const raw = window.localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (_) {
        return fallback;
      }
    },
    setJSON(key, value) {
      try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (_) { /* sessiz */ }
    }
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const el = {
    header: $("#siteHeader"),
    footer: $("#siteFooter"),
    brandBtn: $("#brandBtn"),
    soundBtn: $("#soundBtn"),
    soundBtnGame: $("#soundBtnGame"),
    rulesBtn: $("#rulesBtn"),
    shareSiteBtn: $("#shareSiteBtn"),
    screenHome: $("#screenHome"),
    screenGame: $("#screenGame"),
    screenResults: $("#screenResults"),
    playerNameHome: $("#playerNameHome"),
    chooseEpisodeBtn: $("#chooseEpisodeBtn"),
    challengeBanner: $("#challengeBanner"),
    episodeGrid: $("#episodeGrid"),
    episodesSection: $("#episodesSection"),
    exitGameBtn: $("#exitGameBtn"),
    hudEpisode: $("#hudEpisode"),
    mainClockBox: $("#mainClockBox"),
    mainClock: $("#mainClock"),
    mainClockState: $("#mainClockState"),
    hudScore: $("#hudScore"),
    scoreValue: $("#scoreValue"),
    mainTimeBar: $("#mainTimeBar"),
    questionLadder: $("#questionLadder"),
    gameProgressText: $("#gameProgressText"),
    gameBoard: $("#gameBoard"),
    countdownOverlay: $("#countdownOverlay"),
    countdownKicker: $("#countdownKicker"),
    countdownNumber: $("#countdownNumber"),
    countdownSub: $(".countdown-sub", $("#countdownOverlay")),
    resultsRoot: $("#resultsRoot"),
    modalRoot: $("#modalRoot"),
    toast: $("#toast"),
    confetti: $("#confettiCanvas")
  };

  const state = {
    screen: "home",
    phase: "idle",
    episode: null,
    questions: [],
    qIndex: 0,
    score: 0,
    results: [],
    active: null,
    playerName: store.getString(STORAGE.name, "").slice(0, 22),
    mainRemainingMs: MAIN_SECONDS * 1000,
    mainLastTick: 0,
    mainRaf: 0,
    answerDeadline: 0,
    answerRemainingMs: ANSWER_SECONDS * 1000,
    answerRaf: 0,
    answerLastTickSecond: null,
    mainWarned: { thirty: false, ten: false },
    challenge: null,
    lastResult: null,
    epoch: 0,
    timers: new Set(),
    modal: null,
    toastTimer: 0,
    timeUp: false,
    finishedReason: null
  };

  /* ---------------------------------------------------------
     Yardımcılar
     --------------------------------------------------------- */

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));
  }

  function cleanName(value) {
    return String(value ?? "").replace(/\s+/g, " ").trim().slice(0, 22);
  }

  function initials(name) {
    const parts = cleanName(name).split(" ").filter(Boolean);
    if (!parts.length) return "KS";
    if (parts.length === 1) return parts[0].slice(0, 2).toLocaleUpperCase("tr-TR");
    return (parts[0][0] + parts[parts.length - 1][0]).toLocaleUpperCase("tr-TR");
  }

  const numberFormatter = new Intl.NumberFormat("tr-TR");
  const formatScore = (value) => numberFormatter.format(Number(value) || 0);

  function signed(value, fancy = true) {
    const n = Number(value) || 0;
    if (n > 0) return `+${formatScore(n)}`;
    if (n < 0) return `${fancy ? "−" : "-"}${formatScore(Math.abs(n))}`;
    return "0";
  }

  function formatClock(ms) {
    const total = Math.max(0, Math.ceil(ms / 1000));
    const minutes = Math.floor(total / 60);
    const seconds = total % 60;
    return `${minutes}:${String(seconds).padStart(2, "0")}`;
  }

  function normalizeAnswer(value) {
    const trFold = {
      "ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u",
      "â": "a", "î": "i", "û": "u"
    };
    return String(value ?? "")
      .toLocaleLowerCase("tr-TR")
      .replace(/[çğıöşüâîû]/g, (ch) => trFold[ch])
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  function fnv1a(text) {
    let hash = 2166136261;
    for (let i = 0; i < text.length; i += 1) {
      hash ^= text.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function random() {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function makeRevealOrder(word, episodeId, questionIndex) {
    const order = Array.from({ length: word.length }, (_, i) => i);
    const rng = mulberry32(fnv1a(`${episodeId}:${questionIndex}:${word}:kelime-sahnesi`));
    for (let i = order.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rng() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    return order;
  }

  function episodeById(id) {
    return EPISODES.find((ep) => ep.id === Number(id)) || null;
  }

  function categoryColor(category) {
    return CATEGORY_COLORS[category] || "var(--gold)";
  }

  function getBest(episodeId) {
    const all = store.getJSON(STORAGE.best, {});
    const item = all[String(episodeId)];
    return item && Number.isFinite(Number(item.score)) ? item : null;
  }

  function getAllBests() {
    return store.getJSON(STORAGE.best, {});
  }

  function saveBest(episodeId, entry) {
    const all = getAllBests();
    all[String(episodeId)] = entry;
    store.setJSON(STORAGE.best, all);
  }

  function isInteractiveTarget(target) {
    return !!(target && target.closest && target.closest("input, textarea, select, button, a, [contenteditable='true']"));
  }

  function isTextFieldTarget(target) {
    return !!(target && target.closest && target.closest("input, textarea, select, [contenteditable='true']"));
  }

  function setScreen(screen) {
    state.screen = screen;
    el.screenHome.classList.toggle("is-active", screen === "home");
    el.screenGame.classList.toggle("is-active", screen === "game");
    el.screenResults.classList.toggle("is-active", screen === "results");
    document.body.classList.toggle("is-playing", screen === "game");
    if (screen !== "game") {
      document.body.classList.remove("is-playing");
    }
    window.scrollTo({ top: 0, behavior: REDUCED_MOTION ? "auto" : "smooth" });
  }

  function setDocumentTitle(suffix) {
    document.title = suffix ? `${suffix} — Kelime Sahnesi` : "Kelime Sahnesi — Uzaktan Kelime Düellosu";
  }

  function toast(message, duration = 2800) {
    window.clearTimeout(state.toastTimer);
    el.toast.textContent = message;
    el.toast.classList.add("is-show");
    state.toastTimer = window.setTimeout(() => {
      el.toast.classList.remove("is-show");
    }, duration);
  }

  function clearGameTimeouts() {
    state.timers.forEach((timer) => window.clearTimeout(timer));
    state.timers.clear();
  }

  function gameTimeout(fn, delay) {
    const id = window.setTimeout(() => {
      state.timers.delete(id);
      fn();
    }, delay);
    state.timers.add(id);
    return id;
  }

  function cancelMainLoop() {
    if (state.mainRaf) {
      cancelAnimationFrame(state.mainRaf);
      state.mainRaf = 0;
    }
    state.mainLastTick = 0;
  }

  function cancelAnswerLoop() {
    if (state.answerRaf) {
      cancelAnimationFrame(state.answerRaf);
      state.answerRaf = 0;
    }
  }

  function syncMainRemaining() {
    if (state.phase !== "question" || !state.mainLastTick) return;
    const now = performance.now();
    const delta = Math.max(0, now - state.mainLastTick);
    state.mainRemainingMs = Math.max(0, state.mainRemainingMs - delta);
    state.mainLastTick = now;
  }

  function fullPageUrl() {
    const url = new URL(window.location.href);
    url.search = "";
    url.hash = "";
    return url.href;
  }

  function isPublishedUrl(urlString) {
    try {
      const url = new URL(urlString);
      if (url.protocol !== "http:" && url.protocol !== "https:") return false;
      const host = url.hostname.toLowerCase();
      if (host === "localhost" || host === "127.0.0.1" || host === "::1" || host.endsWith(".local")) return false;
      if (/^10\./.test(host)) return false;
      if (/^192\.168\./.test(host)) return false;
      if (/^172\.(1[6-9]|2\d|3[01])\./.test(host)) return false;
      return true;
    } catch (_) {
      return false;
    }
  }

  /* ---------------------------------------------------------
     Ses
     --------------------------------------------------------- */

  const Sound = (() => {
    let ctx = null;
    let enabled = store.getString(STORAGE.sound, "1") !== "0";

    function ensure() {
      if (!enabled) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!ctx) ctx = new AudioCtx();
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      return ctx;
    }

    function tone(freq, duration = 0.1, type = "sine", gain = 0.025, delay = 0, slideTo = null) {
      const audio = ensure();
      if (!audio) return;
      const t0 = audio.currentTime + delay;
      const osc = audio.createOscillator();
      const amp = audio.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + duration);
      amp.gain.setValueAtTime(0.0001, t0);
      amp.gain.linearRampToValueAtTime(gain, t0 + 0.012);
      amp.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
      osc.connect(amp);
      amp.connect(audio.destination);
      osc.start(t0);
      osc.stop(t0 + duration + 0.04);
    }

    function chord(freqs, duration = 0.22, type = "sine", gain = 0.022) {
      freqs.forEach((freq, i) => tone(freq, duration, type, gain, i * 0.045));
    }

    return {
      init() {
        enabled = store.getString(STORAGE.sound, "1") !== "0";
      },
      isEnabled() {
        return enabled;
      },
      setEnabled(value) {
        enabled = !!value;
        store.setString(STORAGE.sound, enabled ? "1" : "0");
        if (enabled) {
          ensure();
          tone(660, 0.08, "sine", 0.018);
        }
      },
      toggle() {
        this.setEnabled(!enabled);
        return enabled;
      },
      countdown(text) {
        if (text === "Başla!") {
          chord([523.25, 659.25, 783.99], 0.25, "triangle", 0.018);
        } else {
          tone(text === "1" ? 520 : 420, 0.075, "sine", 0.02);
        }
      },
      letter() {
        tone(720, 0.08, "triangle", 0.015);
        tone(1080, 0.108, "sine", 0.012, 0.055);
      },
      stop() {
        tone(190, 0.17, "sine", 0.027);
        tone(120, 0.22, "triangle", 0.018, 0.03);
      },
      answerTick(second) {
        tone(560 + (5 - second) * 24, 0.035, "square", 0.008);
      },
      correct() {
        chord([523.25, 659.25, 783.99], 0.3, "sine", 0.02);
        tone(1046.5, 0.28, "triangle", 0.014, 0.18);
      },
      wrong() {
        tone(196, 0.22, "triangle", 0.022);
        tone(146.83, 0.34, "sine", 0.02, 0.1);
      },
      allopen() {
        tone(392, 0.11, "triangle", 0.018);
        tone(329.63, 0.18, "sine", 0.015, 0.1);
      },
      timeup() {
        tone(220, 0.25, "sine", 0.025);
        tone(164.81, 0.36, "triangle", 0.02, 0.16);
        tone(110, 0.5, "sine", 0.018, 0.32);
      },
      warn() {
        tone(740, 0.07, "sine", 0.012);
        tone(740, 0.07, "sine", 0.012, 0.13);
      },
      results(good) {
        if (good) {
          chord([523.25, 659.25, 783.99, 1046.5], 0.36, "triangle", 0.018);
        } else {
          tone(392, 0.2, "sine", 0.018);
          tone(329.63, 0.3, "triangle", 0.015, 0.12);
        }
      }
    };
  })();

  function updateSoundUI() {
    const on = Sound.isEnabled();
    const icon = on
      ? `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 9.4v5.2h3.5L13 19V5L7.5 9.4H4Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M16.2 9.2a4.2 4.2 0 0 1 0 5.6M18.8 6.7a7.6 7.6 0 0 1 0 10.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`
      : `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 9.4v5.2h3.5L13 19V5L7.5 9.4H4Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="m17 9 4 4m0-4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`;
    $$("[data-sound-icon]").forEach((iconEl) => { iconEl.innerHTML = icon; });
    [el.soundBtn, el.soundBtnGame].forEach((btn) => {
      if (!btn) return;
      btn.setAttribute("aria-label", on ? "Sesi kapat" : "Sesi aç");
      btn.setAttribute("aria-pressed", String(on));
      btn.setAttribute("title", on ? "Ses açık" : "Ses kapalı");
    });
  }

  function toggleSound() {
    const on = Sound.toggle();
    updateSoundUI();
    toast(on ? "Ses açıldı." : "Ses kapalı.");
  }

  /* ---------------------------------------------------------
     İsim alanları
     --------------------------------------------------------- */

  function syncNameFields(source) {
    $$(".name-input").forEach((input) => {
      if (input !== source && input.value !== state.playerName) input.value = state.playerName;
      input.classList.remove("is-invalid");
    });
    const stamp = $(".ticket-stamp");
    if (stamp) stamp.textContent = initials(state.playerName);
    store.setString(STORAGE.name, state.playerName);
  }

  function handleNameInput(input) {
    state.playerName = input.value.slice(0, 22);
    input.classList.remove("is-invalid");
    syncNameFields(input);
  }

  function requireName(sourceInput) {
    const clean = cleanName(state.playerName);
    if (!clean) {
      if (sourceInput) {
        sourceInput.classList.add("is-invalid");
        sourceInput.focus();
      }
      toast("Sahneye çıkmadan önce adını yaz.");
      return null;
    }
    state.playerName = clean;
    syncNameFields();
    return clean;
  }

  /* ---------------------------------------------------------
     Veri doğrulama
     --------------------------------------------------------- */

  function validateGameData() {
    const errors = [];
    EPISODES.forEach((ep) => {
      if (!ep.questions || ep.questions.length !== TOTAL_QUESTIONS) {
        errors.push(`${ep.title}: soru sayısı ${TOTAL_QUESTIONS} değil.`);
        return;
      }
      const counts = {};
      ep.questions.forEach((q, index) => {
        const len = String(q.answer || "").length;
        counts[len] = (counts[len] || 0) + 1;
        if (!q.answer || /\s/.test(q.answer)) errors.push(`${ep.title}/${index + 1}: cevap tek kelime değil.`);
        if (!q.clue || typeof q.clue !== "string") errors.push(`${ep.title}/${index + 1}: ipucu yok.`);
        if (!q.category) errors.push(`${ep.title}/${index + 1}: kategori yok.`);
      });
      for (let len = 4; len <= 10; len += 1) {
        if (counts[len] !== 2) errors.push(`${ep.title}: ${len} harfli kelime sayısı 2 değil.`);
      }
      if (new Set(ep.questions.map((q) => q.answer)).size !== ep.questions.length) {
        errors.push(`${ep.title}: tekrarlanan cevap var.`);
      }
    });
    if (MAX_SCORE !== 9800) errors.push(`Maksimum puan 9800 değil: ${MAX_SCORE}`);
    if (errors.length) console.error("Kelime Sahnesi veri uyarıları:", errors);
    return errors;
  }

  /* ---------------------------------------------------------
     Meydan okuma bağlantıları
     --------------------------------------------------------- */

  function toBase64Url(text) {
    const bytes = new TextEncoder().encode(text);
    let binary = "";
    bytes.forEach((byte) => { binary += String.fromCharCode(byte); });
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }

  function fromBase64Url(token) {
    const base64 = token.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  }

  function encodeChallenge(payload) {
    return toBase64Url(JSON.stringify(payload));
  }

  function decodeChallenge(token) {
    try {
      const data = JSON.parse(fromBase64Url(token));
      if (!data || data.v !== 1) return null;
      const episodeId = Number(data.e);
      if (!Number.isInteger(episodeId) || !episodeById(episodeId)) return null;
      const name = cleanName(data.n);
      if (!name) return null;
      const score = Number(data.s);
      if (!Number.isFinite(score) || !Number.isInteger(score) || score < -50000 || score > MAX_SCORE) return null;
      const correct = Number(data.c);
      const answered = Number(data.a);
      if (!Number.isInteger(correct) || correct < 0 || correct > TOTAL_QUESTIONS) return null;
      if (!Number.isInteger(answered) || answered < 0 || answered > TOTAL_QUESTIONS) return null;
      return {
        episodeId,
        name,
        score,
        correct,
        answered,
        timeLeft: Number.isFinite(Number(data.u)) ? Math.max(0, Math.min(MAIN_SECONDS, Number(data.u))) : null
      };
    } catch (_) {
      return null;
    }
  }

  function buildChallengeUrl(result, inviter = true) {
    const payload = {
      v: 1,
      e: result.episodeId,
      n: result.playerName,
      s: result.score,
      c: result.correct,
      a: result.answered,
      u: Math.round(result.mainRemainingSeconds || 0),
      d: MAIN_SECONDS,
      t: Date.now()
    };
    const url = new URL(window.location.href);
    url.search = "";
    url.hash = "";
    url.searchParams.set("v", ASSET_VERSION);
    url.searchParams.set("davet", encodeChallenge(payload));
    return url.href;
  }

  function readChallengeFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("davet");
    if (!token) return null;
    const challenge = decodeChallenge(token);
    if (!challenge) {
      params.delete("davet");
      const query = params.toString();
      window.history.replaceState({}, "", `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`);
      return null;
    }
    return challenge;
  }

  function clearChallengeFromUrl() {
    const url = new URL(window.location.href);
    url.searchParams.delete("davet");
    window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
  }

  function setChallenge(challenge, { render = true } = {}) {
    state.challenge = challenge;
    if (render) renderChallengeBanner();
  }

  /* ---------------------------------------------------------
     Ana sayfa
     --------------------------------------------------------- */

  function updateHeroFacts() {
    const facts = $$(".hero-fact strong");
    if (facts[0]) facts[0].textContent = String(TOTAL_QUESTIONS);
    if (facts[1]) facts[1].textContent = formatClock(MAIN_SECONDS * 1000);
    if (facts[2]) facts[2].textContent = formatScore(MAX_SCORE);
  }

  function episodeCardHTML(episode) {
    const best = getBest(episode.id);
    const creator = escapeHtml(episode.creator || "Set");
    const bestHtml = best
      ? `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 4h8v3.2a4 4 0 0 1-8 0V4Z" stroke="currentColor" stroke-width="1.4"/><path d="M8 5H5.4v1.6A3.4 3.4 0 0 0 8.8 10M16 5h2.6v1.6a3.4 3.4 0 0 1-3.4 3.4M12 11.2V15m-3 5h6m-5-1.5h4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg><span>Rekorun<strong>${formatScore(best.score)} · ${Number(best.correct) || 0}/${TOTAL_QUESTIONS}</strong></span>`
      : `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 4h8v3.2a4 4 0 0 1-8 0V4Z" stroke="currentColor" stroke-width="1.4"/><path d="M8 5H5.4v1.6A3.4 3.4 0 0 0 8.8 10M16 5h2.6v1.6a3.4 3.4 0 0 1-3.4 3.4M12 11.2V15m-3 5h6m-5-1.5h4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg><span>Henüz oynanmadı</span>`;
    return `
      <button class="episode-card" type="button" data-episode-id="${episode.id}" aria-label="${escapeHtml(episode.title)} sahnesini aç">
        <div class="episode-topline">
          <span class="episode-label">Bölüm ${String(episode.id).padStart(2, "0")}</span>
          <span class="episode-badge" data-creator="${creator}" title="${creator} soru seti">${creator}</span>
        </div>
        <div class="episode-number">${String(episode.id).padStart(2, "0")}</div>
        <p class="episode-title">${escapeHtml(episode.title)}</p>
        <div class="episode-meta">
          <span>14 soru</span>
          <span>4–10 harf</span>
          <span>${formatClock(MAIN_SECONDS * 1000)}</span>
          ${episode.level ? `<span>${escapeHtml(episode.level)} seviye</span>` : ""}
        </div>
        <div class="episode-bottom">
          <div class="episode-best">${bestHtml}</div>
          <span class="episode-go">Sahneye çık
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13m0 0-5-5m5 5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
        </div>
      </button>`;
  }

  function renderHome() {
    updateHeroFacts();
    el.playerNameHome.value = state.playerName;
    const stamp = $(".ticket-stamp");
    if (stamp) stamp.textContent = initials(state.playerName);
    el.episodeGrid.innerHTML = EPISODES.map(episodeCardHTML).join("");
    renderChallengeBanner();
  }

  function renderChallengeBanner() {
    if (!state.challenge) {
      el.challengeBanner.hidden = true;
      el.challengeBanner.innerHTML = "";
      return;
    }
    const challenge = state.challenge;
    const ep = episodeById(challenge.episodeId);
    if (!ep) {
      el.challengeBanner.hidden = true;
      return;
    }
    const correctText = Number.isInteger(challenge.correct) ? ` · ${challenge.correct}/${TOTAL_QUESTIONS} doğru` : "";
    el.challengeBanner.hidden = false;
    el.challengeBanner.innerHTML = `
      <div class="challenge-main">
        <span class="challenge-emblem" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><path d="M13 2 4.8 13h6.1L10 22l8.4-11.4h-6.2L13 2Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>
        </span>
        <div>
          <p class="challenge-kicker">Meydan okuma · ${escapeHtml(ep.title)} · ${escapeHtml(ep.creator || "Set")}</p>
          <p class="challenge-text"><strong>${escapeHtml(challenge.name)}</strong>, bu bölümde <strong>${formatScore(challenge.score)}</strong> puan yaptı${correctText}. Aynı 14 soruyla karşılık ver.</p>
        </div>
      </div>
      <div class="challenge-actions">
        <button class="btn btn-gold" type="button" data-challenge-play>Bölümü oyna</button>
        <button class="challenge-dismiss" type="button" data-challenge-dismiss>Yoksay</button>
      </div>`;
  }

  function dismissChallenge() {
    state.challenge = null;
    clearChallengeFromUrl();
    renderChallengeBanner();
    toast("Meydan okuma yoksayıldı.");
  }

  /* ---------------------------------------------------------
     Modallar
     --------------------------------------------------------- */

  const closeIcon = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`;

  function modalShell({ kicker, title, lead = "", body = "", footer = "", dismissible = true, cardClass = "" }) {
    return `
      <div class="modal-card ${cardClass}" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        ${dismissible ? `<button class="modal-close" type="button" data-modal-close aria-label="Kapat">${closeIcon}</button>` : ""}
        <div class="modal-body">
          <p class="modal-kicker">${kicker}</p>
          <h2 class="modal-title" id="modalTitle">${title}</h2>
          ${lead ? `<p class="modal-lead">${lead}</p>` : ""}
          ${body}
          ${footer ? `<div class="modal-actions">${footer}</div>` : ""}
        </div>
      </div>`;
  }

  function closeModal({ restoreFocus = true, silent = false } = {}) {
    if (!state.modal) return;
    const modal = state.modal;
    state.modal = null;
    document.removeEventListener("keydown", modal.keyHandler);
    if (modal.layer && modal.layer.parentNode) modal.layer.remove();
    if (!el.modalRoot.querySelector(".modal-layer")) {
      document.body.classList.remove("modal-open");
    }
    if (!silent && typeof modal.onClose === "function") {
      try { modal.onClose(); } catch (error) { console.error(error); }
    }
    if (restoreFocus && modal.previousFocus && document.contains(modal.previousFocus)) {
      try { modal.previousFocus.focus({ preventScroll: true }); } catch (_) { /* sessiz */ }
    }
  }

  function mountModal(content, { dismissible = true, onClose = null, initialFocus = null } = {}) {
    closeModal({ restoreFocus: false, silent: true });
    const previousFocus = document.activeElement;
    const layer = document.createElement("div");
    layer.className = "modal-layer";
    layer.innerHTML = content;
    el.modalRoot.appendChild(layer);
    document.body.classList.add("modal-open");

    const focusables = () => $$("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])", layer)
      .filter((node) => !node.disabled && node.offsetParent !== null);

    function keyHandler(event) {
      if (event.key === "Escape" && dismissible) {
        event.preventDefault();
        closeModal();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    state.modal = { layer, previousFocus, onClose, keyHandler };
    document.addEventListener("keydown", keyHandler);

    $$("[data-modal-close]", layer).forEach((button) => {
      button.addEventListener("click", () => closeModal());
    });

    layer.addEventListener("mousedown", (event) => {
      if (event.target === layer && dismissible) closeModal();
    });

    window.requestAnimationFrame(() => {
      const target = initialFocus
        ? layer.querySelector(initialFocus)
        : layer.querySelector("[data-autofocus]") || focusables()[0] || layer;
      if (target) {
        if (target === layer) {
          layer.tabIndex = -1;
          layer.focus({ preventScroll: true });
        } else {
          target.focus({ preventScroll: true });
        }
      }
    });

    return layer;
  }

  function openRulesModal() {
    const content = modalShell({
      kicker: "Sahne el kitabı",
      title: "Kurallar kısa,<br><span class=\"text-gold\">sahne uzun.</span>",
      lead: "Klasik TV formatı: 14 soru için tek bir ana süre, harf başına 100 puan. İşte sahnenin işleyişi:",
      body: `
        <ol class="modal-rule-list">
          <li class="modal-rule-item">
            <span class="rule-index">01</span>
            <div><h3>Tek ana süre: ${formatClock(MAIN_SECONDS * 1000)}</h3><p>14 sorunun tamamı için toplam <strong>${formatClock(MAIN_SECONDS * 1000)}</strong> ana süren var. Bu süre yalnızca soru ekranında, yani cevabı düşünürken işler. Sonuç ekranlarında durur.</p></div>
          </li>
          <li class="modal-rule-item">
            <span class="rule-index">02</span>
            <div><h3>Harf almanın bedeli: 100 puan</h3><p>Kelimenin herhangi bir kapalı kutusunu açabilirsin. Her harf, o sorunun puan değerinden <strong>100 puan</strong> düşer. Harf alma sırası her iki oyuncuda da aynıdır.</p></div>
          </li>
          <li class="modal-rule-item">
            <span class="rule-index">03</span>
            <div><h3>Süreyi durdur: 30 saniye</h3><p>Cevaplamaya karar verdiğinde ana süreyi durdur. <strong>30 saniyelik</strong> cevap süresi başlar. Bu sırada harf alınamaz; yalnızca cevabını yazıp gönderirsin.</p></div>
          </li>
          <li class="modal-rule-item">
            <span class="rule-index">04</span>
            <div><h3>Doğru cevap: kapalı harf × 100</h3><p>Doğru bilirsen kalan her kapalı harf için <strong>100 puan</strong> kazanırsın. Hiç harf almadan bilirsen kelimenin tam değerini alırsın.</p></div>
          </li>
          <li class="modal-rule-item">
            <span class="rule-index">05</span>
            <div><h3>Tüm harfler açılırsa: 0 puan</h3><p>Bir kelimenin bütün harflerini alırsan o sorudan puan kazanamazsın. Soru otomatik olarak kapanır ve sıradakine geçilir.</p></div>
          </li>
          <li class="modal-rule-item">
            <span class="rule-index">06</span>
            <div><h3>Yanlış veya cevapsız: eksi puan</h3><p>Yanlış cevap verirsen ya da 30 saniyede cevap veremezsen, o soruda kapalı kalan her harf için <strong>100 puan</strong> toplam skorundan düşülür. Skor eksiye inebilir.</p></div>
          </li>
          <li class="modal-rule-item">
            <span class="rule-index">07</span>
            <div><h3>Ana süre biterse</h3><p>Ana süre, cevaplamadığın bir soruda tükenirse yalnızca o sorudaki kapalı harf değeri düşülür ve bölüm sona erer. Kalan sorular oynanmaz.</p></div>
          </li>
          <li class="modal-rule-item">
            <span class="rule-index">08</span>
            <div><h3>Sunucu ipucu: 2 kademe</h3><p>Takıldığında <strong>İpucu Al</strong> düğmesiyle iki kademeli sunucu ipucu açabilirsin. İpuçları puanı etkilemez; ana süre işlemeye devam eder. Süreyi durdurduktan sonra, cevabını yazarken de kullanılabilir.</p></div>
          </li>
        </ol>
        <div class="modal-example">
          <strong>Örnek:</strong> 8 harfli bir kelime 800 puan değerindedir. 2 harf alırsan kelimenin değeri 600 puana iner. Doğru bilirsen <strong>+600</strong>; yanlış bilirsen <strong>−600</strong> yazılır. Tüm harfleri açarsan <strong>0</strong> puanla sıradaki soruya geçilir.
        </div>
        <p class="modal-note">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.4"/><path d="M12 10.5v5m0-8.2h.01" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
          <span>Aynı bölüm = aynı 14 soru ve aynı harf açma sırası. Türkçe karakterler olmadan yazım da kabul edilir. Sekmeyi değiştirirsen ana süre işlemeye devam eder.</span>
        </p>`,
      footer: `<button class="btn btn-gold" type="button" data-modal-close>Anladım</button>`
    });
    mountModal(content, { dismissible: true });
  }

  function openBrief(episodeId) {
    const episode = episodeById(episodeId);
    if (!episode) return;
    const best = getBest(episode.id);
    const invite = state.challenge && state.challenge.episodeId === episode.id
      ? `<div class="brief-invite">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13 2 4.8 13h6.1L10 22l8.4-11.4h-6.2L13 2Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>
          <span><strong>${escapeHtml(state.challenge.name)}</strong> seni bekliyor. Skoru: <strong>${formatScore(state.challenge.score)}</strong>. Aynı sahne, aynı 14 soru.</span>
        </div>`
      : "";
    const bestNote = best
      ? `<p class="modal-note"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 4h8v3.2a4 4 0 0 1-8 0V4Z" stroke="currentColor" stroke-width="1.4"/><path d="M8 5H5.4v1.6A3.4 3.4 0 0 0 8.8 10M16 5h2.6v1.6a3.4 3.4 0 0 1-3.4 3.4M12 11.2V15m-3 5h6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg><span>Bu bölümdeki rekorun <strong>${formatScore(best.score)}</strong> puan. Yeni bir gece, yeni bir şans.</span></p>`
      : "";
    const content = modalShell({
      kicker: `Bölüm ${String(episode.id).padStart(2, "0")} · ${escapeHtml(episode.creator || "Set")} seti${episode.level ? ` · ${escapeHtml(episode.level)}` : ""} · Sahne hazır`,
      title: "Perde açılıyor.",
      lead: "Tek ana süre, 14 soru ve harf başına 100 puan. Hazırsan adını yaz ve sahneye çık.",
      body: `
        <div class="brief-metrics">
          <div class="brief-metric"><span>Soru</span><strong>${TOTAL_QUESTIONS}</strong></div>
          <div class="brief-metric"><span>Ana süre</span><strong>${formatClock(MAIN_SECONDS * 1000)}</strong></div>
          <div class="brief-metric"><span>Maks. puan</span><strong>${formatScore(MAX_SCORE)}</strong></div>
        </div>
        <div class="ticket-field brief-name-field">
          <label for="briefPlayerName">Sahne adın</label>
          <div class="input-wrap">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="8.2" r="3.2" stroke="currentColor" stroke-width="1.4"/><path d="M5.8 19c.6-3.3 2.9-5 6.2-5s5.6 1.7 6.2 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
            <input id="briefPlayerName" class="name-input" type="text" maxlength="22" autocomplete="nickname" placeholder="Örn. Baran" value="${escapeHtml(state.playerName)}" aria-describedby="briefNameHint" ${state.playerName ? "" : "data-autofocus"}>
          </div>
          <p class="field-hint" id="briefNameHint">Meydan okuma linkinde ve sonuç ekranında bu ad görünür.</p>
        </div>
        <div class="brief-rules">
          <div class="brief-rule"><strong>Harf al</strong><span>Her harf −100 puan, ana süre işlemeye devam eder.</span></div>
          <div class="brief-rule"><strong>Süreyi durdur</strong><span>30 sn cevap süresi başlar; harf alınamaz.</span></div>
          <div class="brief-rule"><strong>Doğru bil</strong><span>Kapalı harf × 100 puan. Yanlışsa aynı değer ceza.</span></div>
        </div>
        <p class="modal-note">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.4"/><path d="M12 10.5v5m0-8.2h.01" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
          <span>Takılırsan iki kademeli <strong>sunucu ipucu</strong> açabilirsin. Puanı etkilemez; süreyi durdurduktan sonra da kullanılabilir.</span>
        </p>
        ${invite}
        ${bestNote}`,
      footer: `
        <button class="btn btn-ghost" type="button" data-modal-close>Vazgeç</button>
        <button class="btn btn-gold" type="button" id="startEpisodeBtn">Sahneye çık
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13m0 0-5-5m5 5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>`
    });

    const layer = mountModal(content, {
      dismissible: true,
      initialFocus: state.playerName ? "#startEpisodeBtn" : "#briefPlayerName"
    });
    const nameInput = $("#briefPlayerName", layer);
    nameInput.addEventListener("input", () => handleNameInput(nameInput));
    nameInput.addEventListener("blur", () => {
      state.playerName = cleanName(nameInput.value);
      syncNameFields();
    });

    $("#startEpisodeBtn", layer).addEventListener("click", () => {
      const name = requireName(nameInput);
      if (!name) return;
      closeModal({ restoreFocus: false, silent: true });
      startEpisode(episode.id);
    });
  }

  function openExitModal() {
    const isActive = state.phase === "question";
    const isAnswering = state.phase === "answering";
    const waitingNote = isActive
      ? "Ana süre bu sırada işlemeye devam ediyor. Dönmek için zaman kaybetme."
      : isAnswering
        ? "Cevap süresi bu sırada işlemeye devam ediyor. Dönmek için zaman kaybetme."
        : "Oyun şu an beklemede.";
    const content = modalShell({
      kicker: "Ara ver?",
      title: "Sahneden ayrıl.",
      lead: "Bu bölümdeki ilerlemen ve topladığın puan kaybolacak. Rekor tablosuna kaydedilmez.",
      body: `
        <div class="exit-emblem" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><path d="M14.5 4H7.8A1.8 1.8 0 0 0 6 5.8v12.4A1.8 1.8 0 0 0 7.8 20h6.7M14 8l4 4-4 4m4-4H9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div>
        <p class="exit-note">${waitingNote}</p>`,
      footer: `
        <button class="btn btn-danger" type="button" id="confirmExitBtn">Yine de çık</button>
        <button class="btn btn-gold" type="button" data-modal-close data-autofocus>Sahneye dön</button>`
    });
    const layer = mountModal(content, { dismissible: true });
    $("#confirmExitBtn", layer).addEventListener("click", abortGame);
  }

  function openLinkModal(title, lead, url) {
    const content = modalShell({
      kicker: "Paylaş",
      title,
      lead,
      body: `
        <div class="link-box">
          <input id="shareLinkInput" type="text" readonly value="${escapeHtml(url)}" aria-label="Paylaşım bağlantısı">
          <button class="btn btn-gold" type="button" id="copyShareLinkBtn">Kopyala</button>
        </div>
        <p class="modal-note">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.4"/><path d="M12 10.5v5m0-8.2h.01" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
          <span>${isPublishedUrl(url)
            ? "Bağlantıyı arkadaşına gönder. Aynı bölümü oynadığında skorlar karşılaştırılır."
            : "Bu bağlantı yerel bir dosyaya ait. Arkadaşınla paylaşmak için siteyi internete yayınlaman gerekir."}</span>
        </p>`,
      footer: `<button class="btn btn-ghost" type="button" data-modal-close>Kapat</button>`
    });
    const layer = mountModal(content, {
      dismissible: true,
      onClose: () => {}
    });
    const input = $("#shareLinkInput", layer);
    input.addEventListener("focus", () => input.select());
    $("#copyShareLinkBtn", layer).addEventListener("click", async () => {
      const ok = await copyText(input.value);
      if (ok) {
        toast("Bağlantı kopyalandı.");
        input.select();
      } else {
        input.focus();
        input.select();
        toast("Bağlantı seçildi. Kopyalamak için ⌘/Ctrl + C kullan.");
      }
    });
  }

  /* ---------------------------------------------------------
     Panoya kopyalama / paylaşma
     --------------------------------------------------------- */

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) { /* fallback */ }

    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      area.style.pointerEvents = "none";
      area.style.top = "0";
      area.style.left = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      return ok;
    } catch (_) {
      return false;
    }
  }

  async function shareUrl({ title, text, url }) {
    if (!isPublishedUrl(url) && url.includes(window.location.pathname)) {
      openLinkModal(title, "Bu bağlantı yalnızca bu cihazda açılır. Arkadaşınla paylaşmak için siteyi yayınlaman gerekiyor.", url);
      return;
    }

    const isTouch = window.matchMedia("(pointer: coarse)").matches || navigator.maxTouchPoints > 0;
    if (isTouch && navigator.share) {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch (error) {
        if (error && error.name === "AbortError") return;
      }
    }

    const payload = `${text}\n${url}`;
    const ok = await copyText(payload);
    if (ok) {
      toast("Meydan okuma bağlantısı kopyalandı. Göndermeye hazır.");
    } else {
      openLinkModal(title, "Panoya erişemedim. Bağlantıyı aşağıdan kopyalayabilirsin.", url);
    }
  }

  async function shareSite() {
    const url = fullPageUrl();
    if (!isPublishedUrl(url)) {
      openLinkModal("Site henüz yerel", "Bu adres yalnızca bu bilgisayarda çalışır. Siteyi Netlify Drop veya GitHub Pages gibi bir yere yükledikten sonra arkadaşına gönderebilirsin.", url);
      return;
    }
    const ok = await copyText(`🎭 Kelime Sahnesi — aynı sorularla uzaktan kelime düellosu\n${url}`);
    if (ok) toast("Site bağlantısı kopyalandı.");
    else openLinkModal("Site bağlantısı", "Arkadaşınla paylaşmak için bu adresi kullan.", url);
  }

  /* ---------------------------------------------------------
     Oyun: başlangıç
     --------------------------------------------------------- */

  function resetGameState() {
    clearGameTimeouts();
    cancelMainLoop();
    cancelAnswerLoop();
    state.phase = "idle";
    state.episode = null;
    state.questions = [];
    state.qIndex = 0;
    state.score = 0;
    state.results = [];
    state.active = null;
    state.mainRemainingMs = MAIN_SECONDS * 1000;
    state.answerRemainingMs = ANSWER_SECONDS * 1000;
    state.timeUp = false;
    state.finishedReason = null;
    state.mainWarned = { thirty: false, ten: false };
    state.answerLastTickSecond = null;
    el.countdownOverlay.hidden = true;
    el.gameBoard.innerHTML = "";
    clearConfetti();
  }

  function startEpisode(episodeId) {
    const episode = episodeById(episodeId);
    if (!episode) return;
    if (!cleanName(state.playerName)) {
      openBrief(episode.id);
      return;
    }
    endCurrentGame({ silent: true });
    closeModal({ restoreFocus: false, silent: true });
    state.epoch += 1;
    const epoch = state.epoch;
    resetGameState();
    state.episode = episode;
    state.questions = episode.questions;
    state.phase = "countdown";
    state.qIndex = 0;
    state.results = new Array(episode.questions.length).fill(null);
    state.score = 0;
    state.mainRemainingMs = MAIN_SECONDS * 1000;
    state.answerRemainingMs = ANSWER_SECONDS * 1000;
    state.timeUp = false;
    state.finishedReason = null;
    setScreen("game");
    setDocumentTitle(episode.title);
    el.hudEpisode.textContent = `BÖLÜM ${episode.id} · ${(episode.creator || "Set").toLocaleUpperCase("tr-TR")}`;
    el.scoreValue.textContent = "0";
    el.hudScore.classList.remove("is-negative", "is-up", "is-down");
    el.mainClock.textContent = formatClock(state.mainRemainingMs);
    el.mainTimeBar.style.width = "100%";
    updateMainClockState("countdown");
    updateMainClockUI();
    renderLadder();
    updateProgressText();
    el.gameBoard.innerHTML = `
      <div class="stage-waiting">
        <span class="stage-waiting-mark">KS</span>
        <p>Perde açılıyor</p>
      </div>`;
    el.countdownOverlay.hidden = false;
    playCountdown(epoch);
  }

  function playCountdown(epoch) {
    const sequence = [
      { text: "3", ms: 760, sub: "Sahne hazır. Nefes al." },
      { text: "2", ms: 760, sub: "14 soru. Tek ana süre." },
      { text: "1", ms: 760, sub: "Süre başlıyor..." },
      { text: "Başla!", ms: 640, sub: "Perde açıldı." }
    ];
    let index = 0;

    function step() {
      if (epoch !== state.epoch) return;
      if (index >= sequence.length) {
        el.countdownOverlay.hidden = true;
        beginQuestion(0);
        return;
      }
      const item = sequence[index];
      index += 1;
      el.countdownNumber.textContent = item.text;
      el.countdownNumber.classList.toggle("is-go", item.text === "Başla!");
      el.countdownNumber.classList.remove("is-pop");
      void el.countdownNumber.offsetWidth;
      el.countdownNumber.classList.add("is-pop");
      el.countdownKicker.textContent = `${state.episode.title} · Sahne hazır`;
      if (el.countdownSub) el.countdownSub.textContent = item.sub;
      Sound.countdown(item.text);
      gameTimeout(step, item.ms);
    }

    step();
  }

  function updateProgressText() {
    const shown = Math.min(state.qIndex + 1, TOTAL_QUESTIONS);
    el.gameProgressText.textContent = state.phase === "finished"
      ? `14 / 14 soru`
      : `Soru ${shown} / ${TOTAL_QUESTIONS}`;
  }

  function renderLadder() {
    const groups = [];
    for (let len = 4; len <= 10; len += 1) {
      const indices = state.questions.map((q, i) => (q.answer.length === len ? i : -1)).filter((i) => i >= 0);
      groups.push(`
        <div class="ladder-group" aria-hidden="true">
          <div class="ladder-pips">
            ${indices.map((i) => `<span class="ladder-pip" data-ladder-index="${i}"></span>`).join("")}
          </div>
          <span class="ladder-label">${len}</span>
        </div>`);
    }
    el.questionLadder.innerHTML = groups.join("");
    updateLadder();
  }

  function updateLadder() {
    if (!state.questions.length) {
      el.questionLadder.innerHTML = "";
      return;
    }
    $$("[data-ladder-index]", el.questionLadder).forEach((pip) => {
      const index = Number(pip.dataset.ladderIndex);
      pip.classList.remove("is-current", "is-correct", "is-wrong", "is-allopen");
      const result = state.results[index];
      if (result) {
        if (result.status === "correct") pip.classList.add("is-correct");
        else if (result.status === "allopen") pip.classList.add("is-allopen");
        else if (result.status === "unplayed") { /* boş */ }
        else pip.classList.add("is-wrong");
      } else if (index === state.qIndex && ["question", "answering", "verdict", "countdown"].includes(state.phase)) {
        pip.classList.add("is-current");
      }
    });
  }

  function beginQuestion(index) {
    if (state.phase === "finished") return;
    if (index >= state.questions.length) {
      finishEpisode("completed");
      return;
    }
    clearGameTimeouts();
    cancelMainLoop();
    cancelAnswerLoop();
    state.qIndex = index;
    const question = state.questions[index];
    state.active = {
      index,
      word: question.answer,
      category: question.category,
      clue: question.clue,
      hints: Array.isArray(question.hints) ? question.hints.filter(Boolean).slice(0, 2) : [],
      hintsUsed: 0,
      length: question.answer.length,
      opened: new Set(),
      closed: question.answer.length,
      revealOrder: makeRevealOrder(question.answer, state.episode.id, index),
      status: "active",
      guess: "",
      points: 0
    };
    state.phase = "question";
    state.timeUp = false;
    state.answerRemainingMs = ANSWER_SECONDS * 1000;
    state.answerLastTickSecond = null;
    renderQuestionBoard();
    updateLadder();
    updateProgressText();
    updateMainClockState("running");
    updateMainClockUI();
    el.countdownOverlay.hidden = true;
    window.scrollTo({ top: 0, behavior: REDUCED_MOTION ? "auto" : "smooth" });
    state.mainLastTick = performance.now();
    state.mainRaf = requestAnimationFrame(mainTick);
    focusGameBoard();
  }

  function focusGameBoard() {
    el.gameBoard.tabIndex = -1;
    try { el.gameBoard.focus({ preventScroll: true }); } catch (_) { /* sessiz */ }
  }

  function renderQuestionBoard() {
    const active = state.active;
    if (!active) return;
    const slots = Array.from({ length: active.length }, (_, index) => (
      `<div class="letter-slot" data-slot-index="${index}" aria-hidden="true"><span class="letter"></span></div>`
    )).join("");
    el.gameBoard.innerHTML = `
      <div class="question-head">
        <div class="question-head-left">
          <span class="category-chip" style="--cat-color:${escapeHtml(categoryColor(active.category))}">${escapeHtml(active.category)}</span>
          <span class="question-index">Soru ${active.index + 1} / ${TOTAL_QUESTIONS}</span>
          <span class="question-length">${active.length} harf</span>
        </div>
        <div class="word-value">
          <span id="wordValueLabel">Bu soru</span>
          <strong id="potentialValue">${formatScore(active.closed * POINTS_PER_LETTER)}</strong>
        </div>
      </div>
      <div class="clue-block">
        <p class="clue-text">${escapeHtml(active.clue)}</p>
      </div>
      <div class="slots-shell">
        <div class="slots" id="letterSlots" style="--n:${active.length}" role="img" aria-label="${active.length} harfli kelime. Henüz harf açılmadı.">
          ${slots}
        </div>
        <p class="slots-caption" id="slotsCaption"></p>
      </div>
      ${active.hints.length ? `
      <div class="hint-zone" id="hintZone">
        <div class="hint-bar">
          <div class="hint-label">
            <span class="hint-kicker">Sunucu ipucu</span>
            <small>Puanı etkilemez · 2 kademe</small>
          </div>
          <button class="hint-btn" id="hintBtn" type="button">
            <span id="hintBtnText">İpucu al</span>
            <span class="hint-count" id="hintRemaining">${active.hints.length}</span>
          </button>
        </div>
        <div class="hint-list" id="hintList" hidden aria-live="polite"></div>
      </div>` : ""}
      <div class="play-zone" id="playZone">
        <div class="play-actions">
          <button class="action-btn stop-btn" id="stopClockBtn" type="button">
            <span class="action-copy"><strong>Süreyi durdur</strong><span>ve cevabı yaz · 30 sn</span></span>
            <span class="action-key">BOŞLUK</span>
          </button>
          <button class="action-btn letter-btn" id="buyLetterBtn" type="button">
            <span class="action-copy"><strong>Harf al</strong><span><span class="mini-cost">−100</span> puan · <span id="closedCountLabel">${active.closed}</span> kapalı</span></span>
            <span class="action-key">H</span>
          </button>
        </div>
        <p class="play-note" id="playNote"></p>
      </div>`;
    $("#stopClockBtn", el.gameBoard).addEventListener("click", stopClock);
    $("#buyLetterBtn", el.gameBoard).addEventListener("click", buyLetter);
    const hintButton = $("#hintBtn", el.gameBoard);
    if (hintButton) hintButton.addEventListener("click", useHint);
    updateSlotsUI();
    updateHintUI();
  }

  function useHint() {
    const active = state.active;
    if (!active || !["question", "answering"].includes(state.phase)) return;
    if (active.hintsUsed >= active.hints.length) return;
    const hintText = active.hints[active.hintsUsed];
    active.hintsUsed += 1;
    const list = $("#hintList", el.gameBoard);
    if (list) {
      const item = document.createElement("p");
      item.className = "hint-line";
      item.innerHTML = `<span class="hint-no">${active.hintsUsed}</span><span>${escapeHtml(hintText)}</span>`;
      list.appendChild(item);
      list.hidden = false;
    }
    updateHintUI();
  }

  function updateHintUI() {
    const active = state.active;
    const button = $("#hintBtn", el.gameBoard);
    const remaining = $("#hintRemaining", el.gameBoard);
    if (!active || !button) return;
    const left = Math.max(0, active.hints.length - active.hintsUsed);
    if (remaining) remaining.textContent = String(left);
    const text = $("#hintBtnText", el.gameBoard);
    if (!["question", "answering"].includes(state.phase)) {
      button.disabled = true;
      if (text) text.textContent = "İpuçları kapandı";
      return;
    }
    if (left <= 0) {
      button.disabled = true;
      if (text) text.textContent = "İpuçları bitti";
    } else {
      button.disabled = false;
      if (text) text.textContent = active.hintsUsed ? "Sonraki ipucu" : "İpucu al";
    }
  }

  function lockHints() {
    const button = $("#hintBtn", el.gameBoard);
    if (!button) return;
    button.disabled = true;
    const text = $("#hintBtnText", el.gameBoard);
    if (text) text.textContent = "İpuçları kapandı";
    const remaining = $("#hintRemaining", el.gameBoard);
    if (remaining) remaining.textContent = "0";
  }

  function updateSlotsUI() {
    const active = state.active;
    if (!active) return;
    const word = active.word;
    const openedLabel = [...word].map((char, index) => active.opened.has(index) ? char : "_").join(" ");
    const slots = $("#letterSlots", el.gameBoard);
    if (slots) slots.setAttribute("aria-label", `${active.length} harfli kelime. Açık harfler: ${openedLabel}`);
    const value = $("#potentialValue", el.gameBoard);
    if (value) {
      value.textContent = formatScore(active.closed * POINTS_PER_LETTER);
      value.classList.remove("is-bump");
      void value.offsetWidth;
      value.classList.add("is-bump");
    }
    const closedLabel = $("#closedCountLabel", el.gameBoard);
    if (closedLabel) closedLabel.textContent = String(active.closed);
    const caption = $("#slotsCaption", el.gameBoard);
    if (caption) {
      if (active.closed === 0) {
        caption.innerHTML = `Tüm harfler açıldı. <strong>0 puan</strong> · sıradaki soruya geçiliyor.`;
      } else if (active.closed === 1) {
        caption.innerHTML = `Son harf kaldı. Harf alırsan bu soru <strong>0 puanla</strong> geçilir.`;
      } else {
        const opened = active.length - active.closed;
        caption.innerHTML = opened
          ? `${opened} harf açık · <strong>${active.closed} kapalı harf × ${POINTS_PER_LETTER} = ${formatScore(active.closed * POINTS_PER_LETTER)} puan</strong>`
          : `Harfler kapalı. Harf almanın bedeli <strong>${POINTS_PER_LETTER} puan</strong>.`;
      }
    }
    const note = $("#playNote", el.gameBoard);
    if (note) {
      note.innerHTML = active.closed === 1
        ? `Bir harf daha alırsan tüm harfler açılır ve soru <strong>0 puan</strong> olur.`
        : `Doğru cevap: kapalı harf × ${POINTS_PER_LETTER} puan.<span class="dot-sep"></span>Süreyi durdurunca 30 sn cevap hakkın başlar.`;
    }
    const letterBtn = $("#buyLetterBtn", el.gameBoard);
    if (letterBtn) {
      letterBtn.classList.toggle("is-last", active.closed <= 1);
      const span = $(".action-copy span", letterBtn);
      if (span) {
        span.innerHTML = active.closed === 1
          ? `<span class="mini-cost">−100</span> puan · tüm harfler açılır`
          : `<span class="mini-cost">−100</span> puan · <span id="closedCountLabel">${active.closed}</span> kapalı`;
      }
    }
  }

  function buyLetter() {
    const active = state.active;
    if (!active || state.phase !== "question" || active.closed <= 0) return;
    syncMainRemaining();
    if (state.mainRemainingMs <= 0) {
      handleMainTimeUp();
      return;
    }
    const nextIndex = active.revealOrder.find((index) => !active.opened.has(index));
    if (nextIndex === undefined) return;
    active.opened.add(nextIndex);
    active.closed = active.length - active.opened.size;
    const slot = $(`[data-slot-index="${nextIndex}"]`, el.gameBoard);
    if (slot) {
      const letter = $(".letter", slot);
      letter.textContent = active.word[nextIndex];
      slot.classList.add("is-revealed");
    }
    Sound.letter();
    updateSlotsUI();
    if (active.closed === 0) {
      handleAllLettersOpen();
    }
  }

  function handleAllLettersOpen() {
    if (!state.active || state.phase !== "question") return;
    syncMainRemaining();
    cancelMainLoop();
    const active = state.active;
    const result = {
      index: active.index,
      number: active.index + 1,
      word: active.word,
      category: active.category,
      length: active.length,
      opened: active.length,
      closed: 0,
      status: "allopen",
      guess: "",
      points: 0
    };
    state.results[active.index] = result;
    state.phase = "verdict";
    updateMainClockState("paused");
    updateMainClockUI();
    revealAllSlots("is-allopen");
    updateHeadResult(0);
    updateSlotsCaption("Tüm harfler açıldı. Bu sorudan puan alınmıyor.");
    lockHints();
    Sound.allopen();
    renderOutcome(result, { auto: true });
    updateLadder();
    state.phase = "verdict";
    const epoch = state.epoch;
    gameTimeout(() => {
      if (epoch !== state.epoch) return;
      if (active.index + 1 >= state.questions.length) finishEpisode("completed");
      else beginQuestion(active.index + 1);
    }, 1650);
  }

  /* ---------------------------------------------------------
     Oyun: cevap verme
     --------------------------------------------------------- */

  function stopClock() {
    if (state.phase !== "question" || !state.active) return;
    syncMainRemaining();
    if (state.mainRemainingMs <= 0) {
      handleMainTimeUp();
      return;
    }
    cancelMainLoop();
    state.phase = "answering";
    state.answerRemainingMs = ANSWER_SECONDS * 1000;
    state.answerDeadline = performance.now() + state.answerRemainingMs;
    state.answerLastTickSecond = null;
    updateMainClockState("paused");
    updateMainClockUI();
    Sound.stop();
    renderAnswerPhase();
    state.answerRaf = requestAnimationFrame(answerTick);
  }

  function renderAnswerPhase() {
    const active = state.active;
    if (!active) return;
    const playZone = $("#playZone", el.gameBoard);
    if (!playZone) return;
    playZone.innerHTML = `
      <div class="answer-panel">
        <div class="answer-top">
          <div class="answer-kicker">
            <strong>Cevap zamanı</strong>
            <span>Ana süre durdu. Harf alma kapalı.</span>
          </div>
          <div class="answer-timer" id="answerTimer">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="13" r="7.4" stroke="currentColor" stroke-width="1.4"/><path d="M12 9.2V13l2.3 1.4M9.2 3.6h5.6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
            <div>
              <div class="answer-clock-digits" id="answerClock" role="timer" aria-label="Cevap süresi">0:30</div>
              <div class="answer-timer-label">Cevap süresi</div>
            </div>
          </div>
          <div class="answer-potential">
            <span>Cevap değeri</span>
            <strong>${formatScore(active.closed * POINTS_PER_LETTER)}<small> puan</small></strong>
          </div>
        </div>
        <div class="answer-countdown-track" id="answerCountdownTrack"><span id="answerBar"></span></div>
        <form class="answer-form" id="answerForm" novalidate>
          <input class="answer-input" id="answerInput" type="text" maxlength="${active.length}" autocomplete="off" autocorrect="off" autocapitalize="characters" spellcheck="false" placeholder="${active.length} harfli cevabı yaz" aria-label="Cevabın">
          <button class="answer-submit" type="submit">Cevapla</button>
        </form>
        <div class="answer-meta">
          <span id="answerMeta">Türkçe karakterler olmadan da yazabilirsin. <kbd>Enter</kbd> ile gönder.</span>
          <span id="answerError" class="answer-error" role="alert"></span>
        </div>
      </div>`;
    const form = $("#answerForm", el.gameBoard);
    const input = $("#answerInput", el.gameBoard);
    const error = $("#answerError", el.gameBoard);
    updateAnswerUI(state.answerRemainingMs);
    input.addEventListener("input", () => {
      input.classList.remove("is-invalid");
      error.textContent = "";
      const meta = $("#answerMeta", el.gameBoard);
      if (meta) meta.innerHTML = `${active.length} harf · <strong>${Math.min(input.value.length, active.length)}/${active.length}</strong> · Türkçe karakterler olmadan da yazabilirsin.`;
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      evaluateAnswer({ auto: false });
    });
    window.requestAnimationFrame(() => {
      try {
        input.focus({ preventScroll: true });
        input.scrollIntoView({ block: "center", behavior: REDUCED_MOTION ? "auto" : "smooth" });
      } catch (_) { /* sessiz */ }
    });
  }

  function updateAnswerUI(remainingMs) {
    const safeRemaining = Math.max(0, remainingMs);
    const clock = $("#answerClock", el.gameBoard);
    const bar = $("#answerBar", el.gameBoard);
    const timer = $("#answerTimer", el.gameBoard);
    const track = $("#answerCountdownTrack", el.gameBoard);
    if (clock) clock.textContent = formatClock(safeRemaining);
    if (bar) bar.style.width = `${Math.max(0, Math.min(100, (safeRemaining / (ANSWER_SECONDS * 1000)) * 100))}%`;
    const low = safeRemaining <= 10000;
    if (timer) timer.classList.toggle("is-low", low);
    if (track) track.classList.toggle("is-low", low);
  }

  function answerTick(now) {
    if (state.phase !== "answering") return;
    const remaining = state.answerDeadline - now;
    if (remaining <= 0) {
      updateAnswerUI(0);
      handleAnswerTimeout();
      return;
    }
    state.answerRemainingMs = remaining;
    updateAnswerUI(remaining);
    const second = Math.ceil(remaining / 1000);
    if (second <= 5 && second !== state.answerLastTickSecond) {
      state.answerLastTickSecond = second;
      Sound.answerTick(second);
    }
    state.answerRaf = requestAnimationFrame(answerTick);
  }

  function handleAnswerTimeout() {
    if (state.phase !== "answering") return;
    cancelAnswerLoop();
    if (state.modal) closeModal({ restoreFocus: false, silent: true });
    evaluateAnswer({ auto: true, timeout: true });
  }

  function evaluateAnswer({ auto = false, timeout = false } = {}) {
    if (state.phase !== "answering" || !state.active) return;
    const active = state.active;
    const input = $("#answerInput", el.gameBoard);
    const error = $("#answerError", el.gameBoard);
    const rawValue = input ? input.value : "";
    const guess = rawValue.trim();

    if (!auto) {
      if (!guess) {
        if (error) error.textContent = "Önce bir cevap yaz.";
        if (input) {
          input.classList.add("is-invalid");
          input.focus();
        }
        return;
      }
      if (normalizeAnswer(guess).length !== active.length) {
        if (error) error.textContent = `Cevap ${active.length} harfli olmalı.`;
        if (input) {
          input.classList.add("is-invalid");
          input.focus();
        }
        return;
      }
    }

    cancelAnswerLoop();
    state.phase = "verdict";
    updateMainClockState("paused");
    updateMainClockUI();
    lockHints();
    if (input) input.blur();

    const correct = normalizeAnswer(guess) === normalizeAnswer(active.word);
    let status;
    let points;
    if (correct) {
      status = "correct";
      points = active.closed * POINTS_PER_LETTER;
    } else {
      status = guess ? "wrong" : "blank";
      points = -(active.closed * POINTS_PER_LETTER);
    }
    active.status = status;
    active.guess = guess;
    active.points = points;
    const result = {
      index: active.index,
      number: active.index + 1,
      word: active.word,
      category: active.category,
      length: active.length,
      opened: active.length - active.closed,
      closed: active.closed,
      status,
      guess,
      points,
      auto
    };
    state.results[active.index] = result;
    state.score += points;
    updateScoreUI(points);
    revealAllSlots(correct ? "is-correct" : "is-wrong");
    updateHeadResult(points);
    updateSlotsCaption(correct ? "Doğru cevap." : `Doğru cevap: ${active.word}`);
    if (correct) Sound.correct(); else Sound.wrong();
    renderOutcome(result, { timeout: timeout || auto });
    updateLadder();
  }

  function revealAllSlots(extraClass) {
    const active = state.active;
    const slots = $("#letterSlots", el.gameBoard);
    if (!active || !slots) return;
    for (let index = 0; index < active.length; index += 1) {
      const slot = $(`[data-slot-index="${index}"]`, slots);
      if (!slot) continue;
      if (!slot.classList.contains("is-revealed")) slot.classList.add("is-revealed");
      const letter = $(".letter", slot);
      if (letter) letter.textContent = active.word[index];
    }
    if (extraClass) slots.classList.add(extraClass);
  }

  function updateHeadResult(points) {
    const label = $("#wordValueLabel", el.gameBoard);
    const value = $("#potentialValue", el.gameBoard);
    if (label) label.textContent = "Sonuç";
    if (value) {
      value.textContent = signed(points);
      value.style.color = points > 0 ? "var(--green)" : points < 0 ? "var(--red)" : "var(--gold)";
    }
  }

  function updateSlotsCaption(text) {
    const caption = $("#slotsCaption", el.gameBoard);
    if (caption) caption.innerHTML = escapeHtml(text);
  }

  function updateScoreUI(delta) {
    el.scoreValue.textContent = formatScore(state.score);
    el.hudScore.classList.toggle("is-negative", state.score < 0);
    el.hudScore.classList.remove("is-up", "is-down");
    if (delta !== 0) {
      void el.hudScore.offsetWidth;
      el.hudScore.classList.add(delta > 0 ? "is-up" : "is-down");
    }
  }

  function outcomeIcon(status) {
    if (status === "correct") {
      return `<svg viewBox="0 0 24 24" fill="none"><path d="m5 12.5 4.3 4.3L19 7.2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    }
    if (status === "allopen") {
      return `<svg viewBox="0 0 24 24" fill="none"><path d="M5 7h14M5 12h14M5 17h9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`;
    }
    if (status === "timeup") {
      return `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="13" r="7.4" stroke="currentColor" stroke-width="1.5"/><path d="M12 9.2V13l2.3 1.4M9.2 3.6h5.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`;
    }
    return `<svg viewBox="0 0 24 24" fill="none"><path d="m6.5 6.5 11 11m0-11-11 11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
  }

  function renderOutcome(result, { auto = false, timeout = false } = {}) {
    const playZone = $("#playZone", el.gameBoard);
    if (!playZone) return;
    const final = result.index + 1 >= state.questions.length || result.status === "timeup";
    const isTimeup = result.status === "timeup";
    const statusClass = isTimeup ? "is-timeup" : result.status === "allopen" ? "is-allopen" : result.status === "correct" ? "is-correct" : "is-wrong";
    let title = "Olumlu";
    let delta = signed(result.points);
    let copy = "";
    let action = "";

    if (result.status === "correct") {
      title = "Doğru!";
      copy = `<strong>${result.closed} kapalı harf × ${POINTS_PER_LETTER} = ${formatScore(result.points)} puan.</strong> Toplam skorun güncellendi.`;
    } else if (result.status === "wrong" || result.status === "blank") {
      title = result.status === "blank" ? "Cevapsız kaldın." : "Olmadı.";
      copy = `Doğru cevap <strong>${escapeHtml(result.word)}</strong>. ${result.closed} kapalı harf × ${POINTS_PER_LETTER} = <strong>${formatScore(Math.abs(result.points))} puan ceza</strong>.`;
    } else if (result.status === "allopen") {
      title = "Tüm harfler açıldı.";
      delta = "0 puan";
      copy = `Bu sorudan puan alınamıyor. Sıradaki soruya geçiliyor...`;
    } else if (result.status === "timeup") {
      title = "Ana süre bitti.";
      copy = `Bu sorunun <strong>${result.closed} kapalı harfi × ${POINTS_PER_LETTER} = ${formatScore(Math.abs(result.points))} puan</strong> düşürdü ve bölüm sona erdi.`;
    }

    if (result.status === "allopen") {
      action = `<span class="auto-advance">Sıradaki soruya geçiliyor</span>`;
    } else if (isTimeup) {
      action = `<button class="btn btn-gold" type="button" id="finishGameBtn">Sonuçları gör
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13m0 0-5-5m5 5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
    } else if (final) {
      action = `<button class="btn btn-gold" type="button" id="finishGameBtn">Sonuçları gör
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13m0 0-5-5m5 5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
    } else {
      action = `<button class="btn btn-gold" type="button" id="nextQuestionBtn">Sonraki soru
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13m0 0-5-5m5 5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
    }

    const autoNote = result.status === "allopen"
      ? ""
      : `<kbd>Enter</kbd>`;
    playZone.innerHTML = `
      <div class="outcome-panel ${statusClass}" role="status" aria-live="assertive">
        <div class="outcome-head">
          <div class="outcome-title-row">
            <span class="outcome-icon" aria-hidden="true">${outcomeIcon(result.status)}</span>
            <h2 class="outcome-title">${title}</h2>
          </div>
          <span class="outcome-delta">${delta}</span>
        </div>
        <p class="outcome-copy">${copy}${timeout && result.status !== "allopen" && result.status !== "timeup" ? " Cevap süresi doldu." : ""}</p>
        <div class="outcome-actions">
          <div class="outcome-total">Toplam puan<strong>${formatScore(state.score)}</strong></div>
          ${action}
        </div>
      </div>`;

    if (result.status === "allopen") return;
    const finishButton = $("#finishGameBtn", el.gameBoard);
    const nextButton = $("#nextQuestionBtn", el.gameBoard);
    if (finishButton) {
      finishButton.addEventListener("click", () => finishEpisode(result.status === "timeup" ? "timeup" : "completed"));
      window.requestAnimationFrame(() => finishButton.focus({ preventScroll: true }));
    }
    if (nextButton) {
      nextButton.addEventListener("click", () => beginQuestion(result.index + 1));
      window.requestAnimationFrame(() => nextButton.focus({ preventScroll: true }));
    }
    if (!finishButton && !nextButton) {
      // beklenmeyen durumda klavye ile devam
    }
    void autoNote;
  }

  /* ---------------------------------------------------------
     Oyun: ana süre
     --------------------------------------------------------- */

  function mainTick(now) {
    if (state.phase !== "question") return;
    const delta = Math.max(0, now - state.mainLastTick);
    state.mainRemainingMs = Math.max(0, state.mainRemainingMs - delta);
    state.mainLastTick = now;
    updateMainClockUI();
    if (state.mainRemainingMs <= 0) {
      handleMainTimeUp();
      return;
    }
    if (state.mainRemainingMs <= 30000 && !state.mainWarned.thirty) {
      state.mainWarned.thirty = true;
      Sound.warn();
    }
    if (state.mainRemainingMs <= 10000 && !state.mainWarned.ten) {
      state.mainWarned.ten = true;
      Sound.warn();
    }
    state.mainRaf = requestAnimationFrame(mainTick);
  }

  function updateMainClockState(mode) {
    el.mainClockState.classList.remove("is-running", "is-paused", "is-critical");
    if (mode === "running") {
      el.mainClockState.textContent = "İŞLİYOR";
      el.mainClockState.classList.add("is-running");
    } else if (mode === "answered") {
      el.mainClockState.textContent = "DURDU";
      el.mainClockState.classList.add("is-paused");
    } else if (mode === "countdown") {
      el.mainClockState.textContent = "HAZIR";
      el.mainClockState.classList.add("is-paused");
    } else if (mode === "paused") {
      el.mainClockState.textContent = state.timeUp ? "BİTTİ" : "DURDU";
      el.mainClockState.classList.add(state.timeUp ? "is-critical" : "is-paused");
    } else if (mode === "finished") {
      el.mainClockState.textContent = "BİTTİ";
      el.mainClockState.classList.add("is-critical");
    }
  }

  function updateMainClockUI() {
    el.mainClock.textContent = formatClock(state.mainRemainingMs);
    el.mainClock.setAttribute("aria-label", `Ana süre ${formatClock(state.mainRemainingMs)}`);
    const percent = Math.max(0, Math.min(100, (state.mainRemainingMs / (MAIN_SECONDS * 1000)) * 100));
    el.mainTimeBar.style.width = `${percent}%`;
    el.mainTimeBar.style.opacity = percent <= 0 ? "0" : "1";
    const critical = state.mainRemainingMs <= 30000;
    el.mainClockBox.classList.toggle("is-critical", critical);
    el.mainTimeBar.parentElement.classList.toggle("is-critical", critical);
    if (critical && (state.phase === "question" || state.timeUp)) {
      el.mainClockState.classList.add("is-critical");
    } else {
      el.mainClockState.classList.remove("is-critical");
    }
    el.gameBoard.classList.toggle("is-urgent", critical && state.phase === "question");
    if (critical) {
      const lowNote = el.gameBoard.querySelector(".urgent-note");
      if (!lowNote && state.phase === "question" && state.mainRemainingMs <= 10000) {
        const note = document.createElement("p");
        note.className = "urgent-note";
        note.textContent = "Ana sürenin son saniyeleri. Karar ver!";
        const zone = $("#playZone", el.gameBoard);
        if (zone) zone.appendChild(note);
      }
    }
  }

  function handleMainTimeUp() {
    if (state.phase !== "question" || !state.active) return;
    cancelMainLoop();
    state.mainRemainingMs = 0;
    state.phase = "verdict";
    state.timeUp = true;
    state.finishedReason = "timeup";
    if (state.modal) closeModal({ restoreFocus: false, silent: true });
    const active = state.active;
    const points = -(active.closed * POINTS_PER_LETTER);
    active.points = points;
    active.status = "timeup";
    const result = {
      index: active.index,
      number: active.index + 1,
      word: active.word,
      category: active.category,
      length: active.length,
      opened: active.length - active.closed,
      closed: active.closed,
      status: "timeup",
      guess: "",
      points,
      auto: true
    };
    state.results[active.index] = result;
    state.score += points;
    updateScoreUI(points);
    updateMainClockState("paused");
    updateMainClockUI();
    lockHints();
    revealAllSlots("is-timeup");
    updateHeadResult(points);
    updateSlotsCaption("Ana süre bitti.");
    Sound.timeup();
    updateLadder();
    renderOutcome(result, { timeout: true });
  }

  function updateAnswerHeadMeta() {
    const head = $(".question-head", el.gameBoard);
    if (head) head.classList.add("is-answered");
  }

  /* ---------------------------------------------------------
     Oyun bitişi / sonuçlar
     --------------------------------------------------------- */

  function endCurrentGame({ silent = false } = {}) {
    state.epoch += 1;
    clearGameTimeouts();
    cancelMainLoop();
    cancelAnswerLoop();
    if (state.modal) closeModal({ restoreFocus: false, silent: true });
    state.phase = silent ? "idle" : "finished";
    state.active = null;
  }

  function abortGame() {
    endCurrentGame();
    closeModal({ restoreFocus: false, silent: true });
    resetGameState();
    setScreen("home");
    setDocumentTitle("");
    renderHome();
    toast("Sahneden ayrıldın. Perde yine açılır.");
  }

  function finishEpisode(reason = "completed") {
    if (state.phase === "finished") return;
    const episode = state.episode;
    if (!episode) return;
    endCurrentGame();
    state.phase = "finished";
    state.finishedReason = reason;
    const fullResults = episode.questions.map((question, index) => {
      const stored = state.results[index];
      if (stored) return stored;
      return {
        index,
        number: index + 1,
        word: question.answer,
        category: question.category,
        length: question.answer.length,
        opened: 0,
        closed: question.answer.length,
        status: "unplayed",
        guess: "",
        points: 0
      };
    });
    const computedScore = fullResults.reduce((sum, result) => sum + (Number(result.points) || 0), 0);
    state.score = computedScore;
    const correct = fullResults.filter((result) => result.status === "correct").length;
    const wrong = fullResults.filter((result) => result.status === "wrong" || result.status === "blank").length;
    const allOpen = fullResults.filter((result) => result.status === "allopen").length;
    const timeUp = fullResults.some((result) => result.status === "timeup");
    const answered = fullResults.filter((result) => result.status !== "unplayed").length;
    const lettersOpened = fullResults.reduce((sum, result) => sum + (Number(result.opened) || 0), 0);
    const remainingSeconds = Math.max(0, Math.ceil(state.mainRemainingMs / 1000));
    const previousBest = getBest(episode.id);
    const isRecord = !previousBest || state.score > Number(previousBest.score);
    if (isRecord) {
      saveBest(episode.id, {
        score: state.score,
        correct,
        answered,
        name: state.playerName,
        date: Date.now()
      });
    }
    const finalResult = {
      episodeId: episode.id,
      episodeTitle: episode.title,
      episodeCreator: episode.creator || "Set",
      playerName: state.playerName,
      score: state.score,
      correct,
      wrong,
      allOpen,
      timeUp,
      answered,
      lettersOpened,
      mainRemainingSeconds: remainingSeconds,
      completed: reason === "completed" || !timeUp,
      reason,
      results: fullResults,
      previousBest,
      isRecord,
      date: Date.now()
    };
    state.lastResult = finalResult;
    setScreen("results");
    setDocumentTitle(`${episode.title} sonucu`);
    renderResults(finalResult);
    const challenge = state.challenge && state.challenge.episodeId === episode.id ? state.challenge : null;
    const challengeWin = Boolean(challenge && state.score > challenge.score);
    const celebrate = state.score > 0 && (challengeWin || (isRecord && state.score >= 3500) || state.score >= 7000);
    Sound.results(state.score > 0);
    if (!REDUCED_MOTION && celebrate) {
      launchConfetti();
    }
  }

  function rankFor(score) {
    if (score >= 8000) {
      return { title: "Sahnenin efsanesi.", note: "14 kelimenin altından kalktın; bu gece sahne senin." };
    }
    if (score >= 6000) {
      return { title: "Kelime ustası.", note: "Harf ekonomisi ve zamanlama yerinde. Perdeyi güçlü kapattın." };
    }
    if (score >= 3500) {
      return { title: "Güçlü bir gece.", note: "Sahne seni tanıdı. Bir tur daha, daha yükseğe." };
    }
    if (score >= 1000) {
      return { title: "Perde aralandı.", note: "Doğru kelimeler var; sıradaki turda daha cesur ol." };
    }
    if (score >= 0) {
      return { title: "İlk sahne.", note: "Her şey bir harfle başlar. Tekrar dene." };
    }
    return { title: "Zorlu bir gece.", note: "Eksiye düştün ama sahne hâlâ açık. Rövanş?" };
  }

  function breakdownStatus(status) {
    if (status === "correct") return "Doğru";
    if (status === "wrong") return "Yanlış";
    if (status === "blank") return "Cevapsız";
    if (status === "allopen") return "Tüm harfler";
    if (status === "timeup") return "Süre bitti";
    return "Oynanmadı";
  }

  function breakdownPoints(result) {
    if (result.status === "unplayed") return "—";
    if (result.status === "allopen") return "0";
    return signed(result.points);
  }

  function breakdownDetail(result) {
    if (result.status === "unplayed") return "Bu soruya ulaşılamadı";
    const opened = `${result.opened} harf açıldı`;
    if (result.status === "wrong" || result.status === "blank") {
      return result.guess ? `Cevabın: ${escapeHtml(result.guess)} · ${opened}` : `Cevap yok · ${opened}`;
    }
    if (result.status === "timeup") return `${opened} · ana süre bitti`;
    return `${result.category} · ${opened}`;
  }

  function resultDuelHTML(result) {
    const challenge = state.challenge;
    if (!challenge || challenge.episodeId !== result.episodeId) return "";
    const diff = result.score - challenge.score;
    let verdict = "";
    if (diff > 0) verdict = `<strong>${escapeHtml(result.playerName)}</strong>, ${formatScore(diff)} puan farkla sahneyi kazandı.`;
    else if (diff < 0) verdict = `<strong>${escapeHtml(challenge.name)}</strong>, ${formatScore(Math.abs(diff))} puan önde. Rövanş?`;
    else verdict = `Skorlar aynı: <strong>berabere</strong>. Rövanş şart.`;
    return `
      <div class="duel-card" aria-label="Meydan okuma karşılaştırması">
        <div class="duel-side">
          <span class="duel-avatar">${escapeHtml(initials(challenge.name))}</span>
          <div>
            <p class="duel-name">${escapeHtml(challenge.name)} · ${challenge.correct}/${TOTAL_QUESTIONS} doğru</p>
            <p class="duel-score">${formatScore(challenge.score)}</p>
          </div>
        </div>
        <div class="duel-vs"><strong>VS</strong>meydan okuma</div>
        <div class="duel-side duel-side--right">
          <div>
            <p class="duel-name">${escapeHtml(result.playerName)} · ${result.correct}/${TOTAL_QUESTIONS} doğru</p>
            <p class="duel-score">${formatScore(result.score)}</p>
          </div>
          <span class="duel-avatar">${escapeHtml(initials(result.playerName))}</span>
        </div>
        <p class="duel-verdict">${verdict}</p>
      </div>`;
  }

  function resultBreakdownHTML(result) {
    return result.results.map((entry) => {
      const word = entry.status === "unplayed" ? "—" : escapeHtml(entry.word);
      return `
        <div class="breakdown-row">
          <span class="breakdown-no">${String(entry.number).padStart(2, "0")}</span>
          <div class="breakdown-word">
            <strong>${word}</strong>
            <span>${breakdownDetail(entry)}</span>
          </div>
          <div class="breakdown-result">
            <span class="breakdown-status">${breakdownStatus(entry.status)}</span>
            <span class="breakdown-points ${entry.status === "correct" ? "is-correct" : entry.status === "wrong" || entry.status === "blank" || entry.status === "timeup" ? "is-wrong" : entry.status === "allopen" ? "is-allopen" : ""}">${breakdownPoints(entry)}</span>
          </div>
        </div>`;
    }).join("");
  }

  function renderResults(result) {
    const rank = rankFor(result.score);
    const challenge = state.challenge && state.challenge.episodeId === result.episodeId ? state.challenge : null;
    const creatorText = result.episodeCreator || episodeById(result.episodeId)?.creator || "Set";
    const kicker = `${result.episodeTitle} · ${creatorText} seti · ${result.timeUp ? "Ana süre bitti" : "Perde kapandı"}`;
    const best = getBest(result.episodeId);
    const shareLabel = challenge ? "Rövanş linkini paylaş" : "Meydan okuma linkini paylaş";
    const recordBadge = result.isRecord
      ? `<span class="results-badge is-record">${result.previousBest ? "Yeni rekor" : "İlk skor"}</span>`
      : best
        ? `<span class="results-badge">Rekor: ${formatScore(best.score)}</span>`
        : "";
    el.resultsRoot.innerHTML = `
      <section class="results-hero">
        <div>
          <p class="results-kicker"><span class="live-dot"></span> ${escapeHtml(kicker)}</p>
          <h1 class="results-heading">${rank.title}</h1>
          <p class="results-sub">${rank.note} ${escapeHtml(result.playerName)} olarak ${result.correct}/${TOTAL_QUESTIONS} doğruyla ${formatScore(result.score)} puan topladın.</p>
          <div class="results-stats">
            <div class="result-stat"><span>Doğru</span><strong class="is-green">${result.correct} / ${TOTAL_QUESTIONS}</strong></div>
            <div class="result-stat"><span>Yanlış</span><strong class="${result.wrong > 0 ? "is-red" : ""}">${result.wrong}</strong></div>
            <div class="result-stat"><span>Açılan harf</span><strong>${result.lettersOpened}</strong></div>
            <div class="result-stat"><span>Kalan süre</span><strong>${formatClock(result.mainRemainingSeconds * 1000)}</strong></div>
          </div>
        </div>
        <div class="results-score-block">
          <div class="results-score-label">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 4h8v3.2a4 4 0 0 1-8 0V4Z" stroke="currentColor" stroke-width="1.4"/><path d="M8 5H5.4v1.6A3.4 3.4 0 0 0 8.8 10M16 5h2.6v1.6a3.4 3.4 0 0 1-3.4 3.4M12 11.2V15m-3 5h6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
            Toplam puan
          </div>
          <strong class="results-score ${result.score < 0 ? "is-negative" : ""}" id="finalScore">${formatScore(result.score)}</strong>
          <div class="results-score-max">${formatScore(MAX_SCORE)} üzerinden</div>
          ${recordBadge}
        </div>
      </section>
      ${resultDuelHTML(result)}
      <div class="results-grid">
        <section class="results-card results-breakdown">
          <div class="results-card-head">
            <h2>Soru dökümü</h2>
            <p>${result.answered} soru oynandı${result.timeUp ? " · süre bitti" : ""}</p>
          </div>
          <div class="breakdown-list">${resultBreakdownHTML(result)}</div>
        </section>
        <aside class="results-card result-side-card">
          <div class="results-card-head" style="padding:0;border:0;display:block;">
            <h2>Sahneyi paylaş</h2>
            <p>Arkadaşın aynı bölümü oynasın; skorlar aynı sahnede karşılaşsın.</p>
          </div>
          <div class="share-panel">
            <button class="btn btn-gold" type="button" id="shareResultBtn">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 15V4m0 0L8.7 7.3M12 4l3.3 3.3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 12.5v5.7A1.8 1.8 0 0 0 7.8 20h8.4a1.8 1.8 0 0 0 1.8-1.8v-5.7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
              ${shareLabel}
            </button>
            <p class="share-note">${challenge ? "Rövanş bağlantısı senin skorunu da taşır." : "Bağlantı, arkadaşının aynı 14 soruyla oynamasını sağlar."}</p>
            <div class="result-actions">
              <button class="btn btn-ghost" type="button" id="replayBtn">Aynı bölümü tekrar oyna</button>
              <button class="btn btn-ghost" type="button" id="newEpisodeBtn">Başka bir bölüm seç</button>
            </div>
          </div>
          ${challenge ? "" : `<p class="results-footnote">En iyi skorun bu cihazda saklanır. Arkadaşınla karşılaştırmak için meydan okuma linkini kullan.</p>`}
        </aside>
      </div>
      <p class="results-footnote">Aynı bölüm, aynı sorular. <strong>${escapeHtml(result.playerName)}</strong> için perde kapandı; sıradaki sahne seni bekliyor.</p>`;

    animateFinalScore(result.score);
    const shareBtn = $("#shareResultBtn", el.resultsRoot);
    if (shareBtn) shareBtn.addEventListener("click", () => shareResult(result, Boolean(challenge)));
    const replayBtn = $("#replayBtn", el.resultsRoot);
    if (replayBtn) replayBtn.addEventListener("click", () => startEpisode(result.episodeId));
    const newEpisodeBtn = $("#newEpisodeBtn", el.resultsRoot);
    if (newEpisodeBtn) newEpisodeBtn.addEventListener("click", showHome);
  }

  function animateFinalScore(target) {
    const scoreEl = $("#finalScore", el.resultsRoot);
    if (!scoreEl) return;
    if (REDUCED_MOTION) {
      scoreEl.textContent = formatScore(target);
      return;
    }
    const start = performance.now();
    const duration = 760;
    const from = 0;
    function frame(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(from + (target - from) * eased);
      scoreEl.textContent = formatScore(value);
      if (progress < 1) requestAnimationFrame(frame);
      else scoreEl.textContent = formatScore(target);
    }
    requestAnimationFrame(frame);
  }

  function shareResult(result, isRematch = false) {
    if (!result) return;
    const url = buildChallengeUrl(result);
    const text = `${isRematch ? "🔁 Rövanş" : "🎭 Meydan okuma"} · Kelime Sahnesi — ${result.episodeTitle} (${result.episodeCreator || "Set"} seti)\n${result.playerName}: ${formatScore(result.score)} / ${formatScore(MAX_SCORE)} puan · ${result.correct}/${TOTAL_QUESTIONS} doğru\nAynı 14 soru, tek ${formatClock(MAIN_SECONDS * 1000)} ana süre. Sen de oyna:`;
    shareUrl({ title: `Kelime Sahnesi · ${result.episodeTitle}`, text, url });
  }

  function showHome() {
    endCurrentGame({ silent: true });
    closeModal({ restoreFocus: false, silent: true });
    state.phase = "idle";
    resetGameState();
    setScreen("home");
    setDocumentTitle("");
    renderHome();
  }

  /* ---------------------------------------------------------
     Konfeti
     --------------------------------------------------------- */

  let confettiRaf = 0;

  function clearConfetti() {
    if (confettiRaf) cancelAnimationFrame(confettiRaf);
    confettiRaf = 0;
    const canvas = el.confetti;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  function launchConfetti() {
    const canvas = el.confetti;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const colors = ["#ecc16c", "#ffe4a6", "#f7f0e2", "#70d6a1", "#ff8176", "#8ab9ff"];
    const particles = Array.from({ length: 110 }, () => {
      const angle = (-Math.PI / 2) + (Math.random() - 0.5) * 2.4;
      const speed = 5 + Math.random() * 9;
      return {
        x: width / 2 + (Math.random() - 0.5) * width * 0.45,
        y: height * 0.3,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 3 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.2,
        life: 0
      };
    });
    const start = performance.now();
    function frame(now) {
      const elapsed = now - start;
      ctx.clearRect(0, 0, width, height);
      particles.forEach((particle) => {
        particle.life += 1;
        particle.vy += 0.16;
        particle.vx *= 0.994;
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.rotation += particle.vr;
        if (particle.y < height + 30) {
          ctx.save();
          ctx.translate(particle.x, particle.y);
          ctx.rotate(particle.rotation);
          ctx.fillStyle = particle.color;
          ctx.globalAlpha = Math.max(0, 1 - elapsed / 2600);
          ctx.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size * 0.55);
          ctx.restore();
        }
      });
      if (elapsed < 2600) confettiRaf = requestAnimationFrame(frame);
      else {
        ctx.clearRect(0, 0, width, height);
        confettiRaf = 0;
      }
    }
    confettiRaf = requestAnimationFrame(frame);
  }

  /* ---------------------------------------------------------
     Olaylar
     --------------------------------------------------------- */

  function bindEvents() {
    el.brandBtn.addEventListener("click", () => {
      if (state.screen === "home") {
        window.scrollTo({ top: 0, behavior: REDUCED_MOTION ? "auto" : "smooth" });
      } else {
        showHome();
      }
    });

    [el.soundBtn, el.soundBtnGame].forEach((button) => {
      if (button) button.addEventListener("click", toggleSound);
    });

    el.rulesBtn.addEventListener("click", openRulesModal);
    $$("[data-open-rules]").forEach((button) => button.addEventListener("click", openRulesModal));
    el.shareSiteBtn.addEventListener("click", shareSite);
    el.playerNameHome.addEventListener("input", () => handleNameInput(el.playerNameHome));
    el.playerNameHome.addEventListener("blur", () => {
      state.playerName = cleanName(el.playerNameHome.value);
      el.playerNameHome.value = state.playerName;
      syncNameFields();
    });

    el.chooseEpisodeBtn.addEventListener("click", () => {
      const first = $(".episode-card", el.episodeGrid);
      el.episodesSection.scrollIntoView({ behavior: REDUCED_MOTION ? "auto" : "smooth", block: "start" });
      if (first) window.setTimeout(() => first.focus({ preventScroll: true }), 450);
    });

    el.episodeGrid.addEventListener("click", (event) => {
      const card = event.target.closest("[data-episode-id]");
      if (!card) return;
      openBrief(Number(card.dataset.episodeId));
    });

    el.challengeBanner.addEventListener("click", (event) => {
      if (event.target.closest("[data-challenge-play]")) {
        if (!state.challenge) return;
        openBrief(state.challenge.episodeId);
      } else if (event.target.closest("[data-challenge-dismiss]")) {
        dismissChallenge();
      }
    });

    el.exitGameBtn.addEventListener("click", openExitModal);

    document.addEventListener("keydown", (event) => {
      if (state.modal) return;
      if (state.screen !== "game") return;
      if (isTextFieldTarget(event.target)) return;

      if (state.phase === "question") {
        if (event.code === "Space" || event.key === " ") {
          event.preventDefault();
          stopClock();
          return;
        }
        if ((event.key === "h" || event.key === "H") && !event.metaKey && !event.ctrlKey && !event.altKey) {
          event.preventDefault();
          buyLetter();
          return;
        }
      }

      if (state.phase === "verdict" && (event.key === "Enter" || event.code === "Space")) {
        if (isInteractiveTarget(event.target)) return;
        const button = $("#nextQuestionBtn", el.gameBoard) || $("#finishGameBtn", el.gameBoard);
        if (button) {
          event.preventDefault();
          button.click();
        }
      }
    });

    window.addEventListener("beforeunload", (event) => {
      if (state.screen === "game" && ["question", "answering", "countdown"].includes(state.phase)) {
        event.preventDefault();
        event.returnValue = "";
      }
    });

    document.addEventListener("visibilitychange", () => {
      // Ana süre arka planda da işler; kare döngüsü geri geldiğinde farkı kapatır.
    });
  }

  /* ---------------------------------------------------------
     Başlat
     --------------------------------------------------------- */

  function init() {
    const errors = validateGameData();
    if (errors.length) {
      // Geliştirme uyarısı; oyun yine de açılır.
    }
    Sound.init();
    updateSoundUI();
    updateHeroFacts();
    state.playerName = cleanName(store.getString(STORAGE.name, ""));
    $$(".name-input").forEach((input) => { input.value = state.playerName; });
    syncNameFields();
    const hadChallengeParam = new URLSearchParams(window.location.search).has("davet");
    state.challenge = readChallengeFromUrl();
    if (hadChallengeParam && !state.challenge) {
      window.setTimeout(() => toast("Meydan okuma bağlantısı okunamadı."), 500);
    }
    renderHome();
    bindEvents();
    setScreen("home");
    setDocumentTitle("");
    updateMainClockUI();
    updateMainClockState("countdown");

    const isLocalPreview = ["localhost", "127.0.0.1"].includes(window.location.hostname);
    if (isLocalPreview && new URLSearchParams(window.location.search).has("debug")) {
      window.__KS_DEBUG = {
        state,
        startEpisode,
        beginQuestion,
        stopClock,
        buyLetter,
        evaluateAnswer,
        handleMainTimeUp,
        finishEpisode,
        openBrief,
        getMaxScore: () => MAX_SCORE
      };
    }
  }

  init();
})();
