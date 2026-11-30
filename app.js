const STORAGE_KEY = "oakley-workout-tracker-v1";

const CHECK_SVG =
  '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6.2 L4.6 8.8 L10 3.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function emptyState() {
  return { days: {} };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || !parsed.days || typeof parsed.days !== "object") {
      return emptyState();
    }
    const weekId = typeof parsed.weekId === "string" ? parsed.weekId : undefined;
    return { days: parsed.days, weekId };
  } catch {
    return emptyState();
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    showToast("Could not save. Storage may be full or blocked.");
  }
}

function cloneState(state) {
  return JSON.parse(JSON.stringify(state));
}

function emptyWeights(slots) {
  const weights = [];
  for (let i = 0; i < slots; i += 1) weights.push("");
  return weights;
}

function findWeek(weekId) {
  return WEEKS.find((week) => week.id === weekId) || WEEKS[0];
}

function dayDoneCount(day, state) {
  const log = state.days[day.id];
  if (!log) return 0;
  return day.exercises.filter((item) => log.exercises && log.exercises[item.id] && log.exercises[item.id].done).length;
}

function ensureDay(state, dayId) {
  if (!state.days[dayId]) state.days[dayId] = { complete: false, exercises: {} };
  return state.days[dayId];
}

let state = loadState();
let weekId = state.weekId && WEEKS.some((week) => week.id === state.weekId) ? state.weekId : "week-1";

const metricsEl = document.getElementById("metrics");
const pillsEl = document.getElementById("week-pills");
const daysEl = document.getElementById("days");
const installTip = document.getElementById("install-tip");
const exportBtn = document.getElementById("export-btn");
const importBtn = document.getElementById("import-btn");
const importFile = document.getElementById("import-file");
const clearBtn = document.getElementById("clear-btn");

function persist() {
  saveState({ ...state, weekId });
}

function showToast(message) {
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2400);
}

function isStandalone() {
  return (
    window.navigator.standalone === true ||
    window.matchMedia("(display-mode: standalone)").matches
  );
}

function renderPills() {
  pillsEl.innerHTML = WEEKS.map((week, index) => {
    const selected = week.id === weekId;
    return (
      '<button type="button" class="week-pill" role="tab" data-week="' +
      escapeHtml(week.id) +
      '" aria-selected="' +
      (selected ? "true" : "false") +
      '">W' +
      (index + 1) +
      "</button>"
    );
  }).join("");
}

function renderMetrics() {
  const week = findWeek(weekId);
  const allDays = WEEKS.flatMap((item) => item.days);
  const overallDaysDone = allDays.filter((day) => state.days[day.id] && state.days[day.id].complete).length;
  const weekDaysDone = week.days.filter((day) => state.days[day.id] && state.days[day.id].complete).length;
  const exerciseTotal = week.days.reduce((sum, day) => sum + day.exercises.length, 0);
  const exerciseDone = week.days.reduce((sum, day) => sum + dayDoneCount(day, state), 0);
  const items = [
    { value: overallDaysDone + "/" + allDays.length, label: "Days done" },
    { value: weekDaysDone + "/" + week.days.length, label: "This week" },
    { value: exerciseDone + "/" + exerciseTotal, label: "Exercises" },
  ];
  metricsEl.innerHTML = items
    .map(
      (item) =>
        '<div class="metric"><span class="metric-value">' +
        escapeHtml(item.value) +
        '</span><span class="metric-label">' +
        escapeHtml(item.label) +
        "</span></div>",
    )
    .join("");
}

function exerciseFields(item, log) {
  if (!item.slots) return "";
  const compact = item.slots >= 8;
  const weights = (log && log.weights) || emptyWeights(item.slots);
  let html = '<div class="sets">';
  for (let slot = 0; slot < item.slots; slot += 1) {
    const label = item.kind === "cardio" ? "Duration" : (item.slotLabels && item.slotLabels[slot]) || "Set " + (slot + 1);
    const placeholder = item.kind === "cardio" ? "20 min" : "100 × 10";
    html +=
      '<label class="set' +
      (compact ? " compact" : "") +
      '"><span>' +
      escapeHtml(label) +
      '</span><input type="text" inputmode="text" autocomplete="off" spellcheck="false" data-ex="' +
      escapeHtml(item.id) +
      '" data-slot="' +
      slot +
      '" value="' +
      escapeHtml(weights[slot] || "") +
      '" placeholder="' +
      escapeHtml(placeholder) +
      '" aria-label="' +
      escapeHtml(item.name + ", " + label) +
      '"></label>';
  }
  html += "</div>";
  return html;
}

function renderDays() {
  const week = findWeek(weekId);
  daysEl.innerHTML = week.days
    .map((day) => {
      const done = dayDoneCount(day, state);
      const complete = Boolean(state.days[day.id] && state.days[day.id].complete);
      const caption = complete
        ? "Day complete · " + done + " of " + day.exercises.length + " exercises"
        : done + " of " + day.exercises.length + " exercises";
      const dayLog = state.days[day.id];
      const rows = day.exercises
        .map((item, index) => {
          const prevGroup = index > 0 ? day.exercises[index - 1].group : undefined;
          const showGroup = Boolean(item.group && item.group !== prevGroup);
          const log = dayLog && dayLog.exercises ? dayLog.exercises[item.id] : undefined;
          const isDone = Boolean(log && log.done);
          const group = showGroup
            ? '<div class="group-label">' + escapeHtml(item.group) + "</div>"
            : "";
          return (
            group +
            '<div class="ex" data-ex-row="' +
            escapeHtml(item.id) +
            '" data-done="' +
            (isDone ? "true" : "false") +
            '"><button type="button" class="check" role="checkbox" aria-checked="' +
            (isDone ? "true" : "false") +
            '" data-toggle-ex="' +
            escapeHtml(item.id) +
            '" aria-label="' +
            escapeHtml((isDone ? "Mark " : "Mark ") + item.name + (isDone ? " not done" : " done")) +
            '"><span class="check-box">' +
            CHECK_SVG +
            '</span></button><div class="ex-body"><div class="ex-name">' +
            escapeHtml(item.name) +
            '</div><div class="ex-prescrip">' +
            escapeHtml(item.prescription) +
            "</div>" +
            exerciseFields(item, log) +
            "</div></div>"
          );
        })
        .join("");
      return (
        '<section class="day" data-day="' +
        escapeHtml(day.id) +
        '" data-open="true"><div class="day-head-row"><button type="button" class="check day-check" role="checkbox" aria-checked="' +
        (complete ? "true" : "false") +
        '" data-toggle-day="' +
        escapeHtml(day.id) +
        '" aria-label="Day complete"><span class="check-box">' +
        CHECK_SVG +
        '</span></button><button type="button" class="day-head" data-collapse="' +
        escapeHtml(day.id) +
        '"><div class="day-head-text"><h2>' +
        escapeHtml(day.title) +
        '</h2><p class="day-caption" data-caption="' +
        escapeHtml(day.id) +
        '">' +
        escapeHtml(caption) +
        '</p></div><span class="chevron" aria-hidden="true">▾</span></button></div><div class="day-body">' +
        rows +
        "</div></section>"
      );
    })
    .join("");
}

function updateDayCaption(day) {
  const done = dayDoneCount(day, state);
  const complete = Boolean(state.days[day.id] && state.days[day.id].complete);
  const caption = complete
    ? "Day complete · " + done + " of " + day.exercises.length + " exercises"
    : done + " of " + day.exercises.length + " exercises";
  const cap = daysEl.querySelector('[data-caption="' + day.id + '"]');
  if (cap) cap.textContent = caption;
  const box = daysEl.querySelector('[data-toggle-day="' + day.id + '"]');
  if (box) box.setAttribute("aria-checked", complete ? "true" : "false");
}

function toggleExercise(day, exerciseId) {
  const next = cloneState(state);
  const dayLog = ensureDay(next, day.id);
  const current = dayLog.exercises[exerciseId];
  const item = day.exercises.find((exItem) => exItem.id === exerciseId);
  const slots = item ? item.slots : 1;
  const updated = {
    done: !(current && current.done),
    weights: (current && current.weights) || emptyWeights(slots),
  };
  dayLog.exercises[exerciseId] = updated;
  const allDone = day.exercises.every((exItem) =>
    exItem.id === exerciseId ? updated.done : Boolean(dayLog.exercises[exItem.id] && dayLog.exercises[exItem.id].done),
  );
  if (allDone) dayLog.complete = true;
  state = next;
  persist();
  const row = daysEl.querySelector('[data-ex-row="' + exerciseId + '"]');
  if (row) {
    row.setAttribute("data-done", updated.done ? "true" : "false");
    const btn = row.querySelector("[data-toggle-ex]");
    if (btn) {
      btn.setAttribute("aria-checked", updated.done ? "true" : "false");
      btn.setAttribute(
        "aria-label",
        (updated.done ? "Mark " : "Mark ") + (item ? item.name : "exercise") + (updated.done ? " not done" : " done"),
      );
    }
  }
  updateDayCaption(day);
  renderMetrics();
}

function toggleDay(day, value) {
  const next = cloneState(state);
  const dayLog = ensureDay(next, day.id);
  dayLog.complete = value;
  state = next;
  persist();
  updateDayCaption(day);
  renderMetrics();
}

function setWeight(day, exerciseId, index, value) {
  const next = cloneState(state);
  const dayLog = ensureDay(next, day.id);
  const item = day.exercises.find((exItem) => exItem.id === exerciseId);
  const slots = item ? item.slots : 1;
  const current = dayLog.exercises[exerciseId];
  const weights = ((current && current.weights) || emptyWeights(slots)).slice();
  while (weights.length < slots) weights.push("");
  weights[index] = value;
  dayLog.exercises[exerciseId] = {
    done: Boolean(current && current.done),
    weights: weights,
  };
  state = next;
  persist();
}

function currentWeek() {
  return findWeek(weekId);
}

function setWeek(id) {
  weekId = id;
  persist();
  renderPills();
  renderMetrics();
  renderDays();
  window.scrollTo(0, 0);
}

function exportBackup() {
  const payload = JSON.stringify({ ...state, weekId }, null, 2);
  const blob = new Blob([payload], { type: "application/json" });
  const stamp = new Date();
  const y = stamp.getFullYear();
  const m = String(stamp.getMonth() + 1).padStart(2, "0");
  const d = String(stamp.getDate()).padStart(2, "0");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "workout-tracker-backup-" + y + "-" + m + "-" + d + ".json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 500);
  showToast("Backup downloaded");
}

function importBackup(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      if (!parsed || typeof parsed !== "object" || !parsed.days || typeof parsed.days !== "object") {
        showToast("That file is not a workout backup.");
        return;
      }
      state = {
        days: parsed.days,
        weekId: typeof parsed.weekId === "string" ? parsed.weekId : weekId,
      };
      if (state.weekId && WEEKS.some((week) => week.id === state.weekId)) {
        weekId = state.weekId;
      }
      persist();
      renderPills();
      renderMetrics();
      renderDays();
      showToast("Backup imported");
    } catch {
      showToast("Could not read that file.");
    }
  };
  reader.readAsText(file);
}

function clearWeek() {
  const week = currentWeek();
  if (!confirm("Clear all checks and weights for " + week.label + "? This cannot be undone.")) return;
  const next = cloneState(state);
  week.days.forEach((day) => {
    delete next.days[day.id];
  });
  state = next;
  persist();
  renderMetrics();
  renderDays();
  showToast(week.label + " cleared");
}

pillsEl.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-week]");
  if (!btn) return;
  setWeek(btn.getAttribute("data-week"));
});

daysEl.addEventListener("click", (event) => {
  const week = currentWeek();
  const collapse = event.target.closest("[data-collapse]");
  if (collapse && !event.target.closest("[data-toggle-day]")) {
    const section = collapse.closest(".day");
    if (section) {
      const open = section.getAttribute("data-open") !== "false";
      section.setAttribute("data-open", open ? "false" : "true");
    }
    return;
  }
  const exBtn = event.target.closest("[data-toggle-ex]");
  if (exBtn) {
    const day = week.days.find((item) => item.id === exBtn.closest(".day").getAttribute("data-day"));
    if (day) toggleExercise(day, exBtn.getAttribute("data-toggle-ex"));
    return;
  }
  const dayBtn = event.target.closest("[data-toggle-day]");
  if (dayBtn) {
    const day = week.days.find((item) => item.id === dayBtn.getAttribute("data-toggle-day"));
    if (day) {
      const next = dayBtn.getAttribute("aria-checked") !== "true";
      toggleDay(day, next);
    }
  }
});

daysEl.addEventListener("input", (event) => {
  const input = event.target;
  if (!input.matches("input[data-ex]")) return;
  const week = currentWeek();
  const section = input.closest(".day");
  const day = week.days.find((item) => item.id === section.getAttribute("data-day"));
  if (!day) return;
  setWeight(day, input.getAttribute("data-ex"), Number(input.getAttribute("data-slot")), input.value);
});

exportBtn.addEventListener("click", exportBackup);
importBtn.addEventListener("click", () => importFile.click());
importFile.addEventListener("change", () => {
  const file = importFile.files && importFile.files[0];
  importFile.value = "";
  if (file) importBackup(file);
});
clearBtn.addEventListener("click", clearWeek);

if (!isStandalone()) {
  installTip.hidden = false;
}

renderPills();
renderMetrics();
renderDays();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
