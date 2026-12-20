(() => {
  "use strict";

  const ALL_QUESTIONS = Array.isArray(window.QUIZ_DATA) ? window.QUIZ_DATA : [];
  const EXPLANATIONS = window.QUIZ_EXPLANATIONS || {};
  const STORAGE_KEY = "atbmtt_quiz_state_v1";

  function getMeta(id) {
    return EXPLANATIONS[String(id)] || { hint: "", explain: "" };
  }
  const THEME_KEY = "atbmtt_quiz_theme_v1";
  const OPTION_KEYS = ["A", "B", "C", "D"];

  // Persistent progress
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          mastered: Array.isArray(parsed.mastered) ? parsed.mastered : [],
          wrong: Array.isArray(parsed.wrong) ? parsed.wrong : [],
          flagged: Array.isArray(parsed.flagged) ? parsed.flagged : [],
          history: Array.isArray(parsed.history) ? parsed.history : []
        };
      }
    } catch (_) {}
    return { mastered: [], wrong: [], flagged: [], history: [] };
  }

  let progress = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (_) {}
  }

  function hasInSet(arr, id) {
    return arr.includes(id);
  }
  function addUnique(arr, id) {
    if (!arr.includes(id)) arr.push(id);
  }
  function removeItem(arr, id) {
    const idx = arr.indexOf(id);
    if (idx >= 0) arr.splice(idx, 1);
  }

  // Active quiz session
  let session = null;
  let timerInterval = null;
  let modalCallback = null;

  // DOM helpers
  const $ = (id) => document.getElementById(id);

  function showView(viewId) {
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    $(viewId).classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function normalizeText(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Modal
  function openModal(title, desc, okLabel, onOk) {
    $("modalTitle").textContent = title;
    $("modalDesc").textContent = desc;
    $("modalOk").textContent = okLabel || "Đồng ý";
    modalCallback = onOk;
    $("confirmModal").classList.add("open");
    $("modalOk").focus();
  }

  function closeModal() {
    $("confirmModal").classList.remove("open");
    modalCallback = null;
  }

  $("modalCancel").addEventListener("click", closeModal);
  $("modalOk").addEventListener("click", () => {
    const cb = modalCallback;
    closeModal();
    if (cb) cb();
  });
  $("confirmModal").addEventListener("click", (e) => {
    if (e.target === $("confirmModal")) closeModal();
  });

  // Theme
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    $("iconSun").style.display = theme === "dark" ? "block" : "none";
    $("iconMoon").style.display = theme === "dark" ? "none" : "block";
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (_) {}
  }

  (function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch (_) {}
    if (!saved && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      saved = "dark";
    }
    applyTheme(saved === "dark" ? "dark" : "light");
  })();

  $("btnTheme").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    applyTheme(cur === "dark" ? "light" : "dark");
  });

  // Home stats & dynamic chips
  function getFilteredPool() {
    const sec = $("cfgSection").value;
    if (sec === "all") return ALL_QUESTIONS;
    return ALL_QUESTIONS.filter((q) => q.section === sec);
  }

  function getSelectedCount() {
    const pool = getFilteredPool();
    const val = $("cfgCount").value;
    if (val === "all") return pool.length;
    return Math.min(parseInt(val, 10) || pool.length, pool.length);
  }

  function updateHomeUI() {
    $("heroTotalCount").textContent = `${ALL_QUESTIONS.length} câu hỏi trắc nghiệm`;
    $("statMastered").textContent = progress.mastered.length;
    $("statWrong").textContent = progress.wrong.length;
    $("statFlagged").textContent = progress.flagged.length;

    const count = getSelectedCount();
    const mins = parseInt($("cfgTime").value, 10) || 0;
    $("chipPracticeCount").textContent = `${count} câu`;
    $("chipExamMeta").textContent = mins > 0 ? `${count} câu • ${mins}p` : `${count} câu • Tự do`;
    $("chipWrongCount").textContent = `${progress.wrong.length} câu`;
    $("chipFlaggedCount").textContent = `${progress.flagged.length} câu`;

    $("btnStartWrong").disabled = progress.wrong.length === 0;
    $("btnStartFlagged").disabled = progress.flagged.length === 0;

    // History
    const hPanel = $("historyPanel");
    const hList = $("historyList");
    if (progress.history.length > 0) {
      hPanel.style.display = "block";
      hList.innerHTML = progress.history
        .slice(0, 6)
        .map((h) => {
          const color = h.scoreTen >= 8 ? "var(--success)" : h.scoreTen >= 5 ? "var(--warning)" : "var(--danger)";
          return `<div class="history-item">
            <div>
              <strong>${escapeHtml(h.label)}</strong>
              <span style="color:var(--text-subtle);margin-left:8px;font-size:12.5px">${escapeHtml(h.date)}</span>
            </div>
            <div style="display:flex;align-items:center;gap:14px">
              <span style="color:var(--text-muted);font-size:13px">${h.correct}/${h.total} đúng • ${escapeHtml(h.duration)}</span>
              <span class="history-score" style="color:${color}">${h.scoreTen.toFixed(1)}đ</span>
            </div>
          </div>`;
        })
        .join("");
    } else {
      hPanel.style.display = "none";
    }
  }

  $("cfgSection").addEventListener("change", updateHomeUI);
  $("cfgCount").addEventListener("change", updateHomeUI);
  $("cfgTime").addEventListener("change", updateHomeUI);

  // Build quiz items with optional option shuffling
  function buildItems(rawQuestions, shuffleQuestions, shuffleOptions) {
    let list = rawQuestions.slice();
    if (shuffleQuestions) list = shuffle(list);
    return list.map((q) => {
      const indices = q.options.map((_, i) => i);
      const order = shuffleOptions ? shuffle(indices) : indices;
      const newOptions = order.map((origIdx) => q.options[origIdx]);
      const newAnswer = order.indexOf(q.answer);
      return {
        id: q.id,
        num: q.num,
        section: q.section,
        question: q.question,
        options: newOptions,
        answer: newAnswer,
        userChoice: null,
        hintShown: false,
        explainShown: false
      };
    });
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function startSession({ mode, label, questions, timeMinutes, shuffleQ, shuffleO }) {
    if (!questions.length) return;
    stopTimer();

    const items = buildItems(questions, shuffleQ, shuffleO);
    session = {
      mode, // "practice" | "exam"
      label,
      items,
      index: 0,
      startedAt: Date.now(),
      timeLimitSec: mode === "exam" && timeMinutes > 0 ? timeMinutes * 60 : 0,
      remainingSec: mode === "exam" && timeMinutes > 0 ? timeMinutes * 60 : 0,
      rawQuestions: questions,
      shuffleQ,
      shuffleO,
      timeMinutes
    };

    $("quizModeTag").textContent = label;
    $("timerPill").style.display = session.timeLimitSec > 0 ? "inline-flex" : "none";
    $("timerPill").classList.remove("urgent");

    if (session.timeLimitSec > 0) {
      $("timerText").textContent = formatDuration(session.remainingSec);
      timerInterval = setInterval(() => {
        session.remainingSec--;
        $("timerText").textContent = formatDuration(session.remainingSec);
        if (session.remainingSec <= 60) {
          $("timerPill").classList.add("urgent");
        }
        if (session.remainingSec <= 0) {
          stopTimer();
          finishQuiz(true);
        }
      }, 1000);
    }

    renderNavGrid();
    renderCurrentQuestion();
    showView("viewQuiz");
  }

  function renderNavGrid() {
    const grid = $("navGrid");
    grid.innerHTML = session.items
      .map((item, i) => {
        const cls = ["nav-dot"];
        if (i === session.index) cls.push("current");
        if (item.userChoice !== null) {
          if (session.mode === "practice") {
            cls.push(item.userChoice === item.answer ? "correct" : "wrong");
          } else {
            cls.push("answered");
          }
        }
        if (hasInSet(progress.flagged, item.id)) cls.push("flagged");
        return `<button type="button" class="${cls.join(" ")}" data-nav-idx="${i}" aria-label="Câu ${i + 1}">${i + 1}</button>`;
      })
      .join("");

    grid.querySelectorAll(".nav-dot").forEach((btn) => {
      btn.addEventListener("click", () => {
        session.index = parseInt(btn.dataset.navIdx, 10);
        closeNavDrawer();
        renderCurrentQuestion();
        renderNavGrid();
      });
    });

    const answered = session.items.filter((x) => x.userChoice !== null).length;
    $("quizAnsweredMeta").textContent = `Đã làm ${answered}/${session.items.length}`;
    $("navProgressCount").textContent = `${answered}/${session.items.length}`;
    const mobileNav = $("mobileNavCount");
    if (mobileNav) mobileNav.textContent = `${answered}/${session.items.length}`;
    const pct = session.items.length ? Math.round((answered / session.items.length) * 100) : 0;
    $("progressFill").style.width = `${pct}%`;
  }

  function renderCurrentQuestion() {
    const item = session.items[session.index];
    const total = session.items.length;

    $("qNumBadge").textContent = `Câu ${session.index + 1} / ${total}`;
    $("qSecBadge").textContent = `${item.section} #${item.num}`;
    $("qText").textContent = item.question;

    const isFlagged = hasInSet(progress.flagged, item.id);
    $("btnFlag").classList.toggle("flagged", isFlagged);
    $("flagLabel").textContent = isFlagged ? "Đã đánh dấu" : "Đánh dấu";

    const meta = getMeta(item.id);
    const canHint = session.mode === "practice" && !!meta.hint;
    $("btnHint").style.display = canHint ? "inline-flex" : "none";
    $("btnHint").classList.toggle("active", canHint && item.hintShown);
    $("hintBox").style.display = canHint && item.hintShown ? "flex" : "none";
    $("hintText").textContent = meta.hint;

    const isAnswered = item.userChoice !== null;
    const isPracticeLocked = session.mode === "practice" && isAnswered;

    const list = $("optionsList");
    list.innerHTML = item.options
      .map((opt, oi) => {
        const cls = ["option-card"];
        if (isPracticeLocked) {
          if (oi === item.answer) cls.push("correct");
          else if (oi === item.userChoice && oi !== item.answer) cls.push("wrong");
        } else if (item.userChoice === oi) {
          cls.push("selected");
        }
        return `<button type="button" class="${cls.join(" ")}" data-opt-idx="${oi}" ${isPracticeLocked ? "disabled" : ""}>
          <span class="option-key">${OPTION_KEYS[oi]}</span>
          <span class="option-text">${escapeHtml(opt)}</span>
        </button>`;
      })
      .join("");

    list.querySelectorAll(".option-card").forEach((btn) => {
      btn.addEventListener("click", () => selectOption(parseInt(btn.dataset.optIdx, 10)));
    });

    const fb = $("feedbackBanner");
    const exToggle = $("btnExplainToggle");
    const exBox = $("explainBox");
    if (isPracticeLocked) {
      const ok = item.userChoice === item.answer;
      fb.style.display = "flex";
      fb.className = `feedback-banner ${ok ? "correct" : "wrong"}`;
      fb.textContent = ok
        ? "Chính xác! Đã lưu vào danh sách câu làm đúng."
        : `Chưa đúng. Đáp án đúng là ${OPTION_KEYS[item.answer]}: ${item.options[item.answer]}`;

      if (meta.explain) {
        if (!ok) {
          exToggle.style.display = "none";
          exBox.style.display = "block";
          $("explainText").textContent = meta.explain;
        } else {
          exToggle.style.display = "inline-flex";
          exToggle.textContent = item.explainShown ? "Ẩn giải thích" : "Xem giải thích";
          exBox.style.display = item.explainShown ? "block" : "none";
          $("explainText").textContent = meta.explain;
        }
      } else {
        exToggle.style.display = "none";
        exBox.style.display = "none";
      }
    } else {
      fb.style.display = "none";
      exToggle.style.display = "none";
      exBox.style.display = "none";
    }

    $("btnPrev").disabled = session.index === 0;
    if (session.index === total - 1) {
      $("btnNext").textContent = "Nộp bài";
    } else {
      $("btnNext").innerHTML = `Tiếp <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`;
    }
  }

  function selectOption(optIdx) {
    if (!session) return;
    const item = session.items[session.index];
    if (session.mode === "practice" && item.userChoice !== null) return;

    item.userChoice = optIdx;

    if (session.mode === "practice") {
      if (optIdx === item.answer) {
        addUnique(progress.mastered, item.id);
        removeItem(progress.wrong, item.id);
      } else {
        addUnique(progress.wrong, item.id);
        removeItem(progress.mastered, item.id);
      }
      saveState();
    }

    renderCurrentQuestion();
    renderNavGrid();
  }

  function toggleFlagCurrent() {
    if (!session) return;
    const item = session.items[session.index];
    if (hasInSet(progress.flagged, item.id)) {
      removeItem(progress.flagged, item.id);
    } else {
      addUnique(progress.flagged, item.id);
    }
    saveState();
    renderCurrentQuestion();
    renderNavGrid();
  }

  function finishQuiz(autoTimeout = false) {
    stopTimer();
    const elapsedSec = Math.round((Date.now() - session.startedAt) / 1000);
    const total = session.items.length;
    let correct = 0;
    let wrong = 0;
    let blank = 0;

    session.items.forEach((item) => {
      if (item.userChoice === null) {
        blank++;
      } else if (item.userChoice === item.answer) {
        correct++;
        addUnique(progress.mastered, item.id);
        removeItem(progress.wrong, item.id);
      } else {
        wrong++;
        addUnique(progress.wrong, item.id);
        removeItem(progress.mastered, item.id);
      }
    });

    const pct = total ? Math.round((correct / total) * 100) : 0;
    const scoreTen = total ? (correct / total) * 10 : 0;
    const durationStr = formatDuration(elapsedSec);

    // Save history
    const now = new Date();
    const dateStr = `${String(now.getDate()).padStart(2, "0")}/${String(now.getMonth() + 1).padStart(2, "0")} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    progress.history.unshift({
      label: session.label,
      correct,
      total,
      scoreTen,
      duration: durationStr,
      date: dateStr
    });
    progress.history = progress.history.slice(0, 15);
    saveState();

    // Render result hero
    const scoreColor = scoreTen >= 8 ? "var(--success)" : scoreTen >= 5 ? "var(--warning)" : "var(--danger)";
    const circle = $("scoreCircle");
    circle.style.setProperty("--score-pct", pct);
    circle.style.setProperty("--score-color", scoreColor);
    $("resultScoreTen").textContent = scoreTen.toFixed(1);
    $("resultTitle").textContent = autoTimeout
      ? "Hết giờ làm bài!"
      : scoreTen >= 8
        ? "Xuất sắc! Rất sẵn sàng đi thi"
        : scoreTen >= 5
          ? "Làm tốt rồi! Cố thêm chút nữa"
          : "Cần ôn thêm các câu sai nhé";
    $("resultSubtitle").textContent = `${session.label} • Đạt ${pct}% (${correct}/${total} câu đúng)`;

    $("resCorrect").textContent = correct;
    $("resWrong").textContent = wrong;
    $("resBlank").textContent = blank;
    $("resTime").textContent = durationStr;

    const wrongItems = session.items.filter((i) => i.userChoice !== i.answer);
    $("btnRetryWrongOnly").disabled = wrongItems.length === 0;
    $("btnRetryWrongOnly").textContent = wrongItems.length ? `Ôn lại ${wrongItems.length} câu sai/bỏ` : "Không có câu sai";

    $("resFilter").value = wrongItems.length > 0 ? "wrong" : "all";
    renderResultReview();
    updateHomeUI();
    showView("viewResult");
  }

  function renderResultReview() {
    if (!session) return;
    const filter = $("resFilter").value;
    let items = session.items.map((item, idx) => ({ item, idx }));
    if (filter === "wrong") {
      items = items.filter(({ item }) => item.userChoice !== item.answer);
    } else if (filter === "correct") {
      items = items.filter(({ item }) => item.userChoice === item.answer);
    }

    const container = $("resultReviewList");
    if (!items.length) {
      container.innerHTML = `<div class="empty-state">Không có câu hỏi nào trong mục lọc này.</div>`;
      return;
    }

    container.innerHTML = items
      .map(({ item, idx }) => {
        const isCorrect = item.userChoice === item.answer;
        const badgeColor = isCorrect
          ? "background:var(--success-soft);color:var(--success)"
          : "background:var(--danger-soft);color:var(--danger)";
        const statusText = isCorrect
          ? "Đúng"
          : item.userChoice === null
            ? "Chưa làm"
            : "Sai";
        const meta = getMeta(item.id);
        const explainHtml = meta.explain
          ? `<div class="bank-explain"><strong>Giải thích:</strong> ${escapeHtml(meta.explain)}</div>`
          : "";
        return `<div class="bank-card">
          <div class="bank-card-header">
            <div class="q-badges">
              <span class="q-num-badge">Câu ${idx + 1}</span>
              <span class="q-sec-badge">${escapeHtml(item.section)} #${item.num}</span>
            </div>
            <span class="q-num-badge" style="${badgeColor}">${statusText}</span>
          </div>
          <p class="bank-q">${escapeHtml(item.question)}</p>
          <div class="bank-opts">
            ${item.options
              .map((opt, oi) => {
                const cls = ["bank-opt"];
                if (oi === item.answer) cls.push("is-correct");
                else if (oi === item.userChoice && oi !== item.answer) cls.push("is-wrong");
                return `<div class="${cls.join(" ")}"><strong>${OPTION_KEYS[oi]}.</strong><span>${escapeHtml(opt)}</span></div>`;
              })
              .join("")}
          </div>
          ${!isCorrect ? explainHtml : meta.explain ? `<details style="margin-top:10px"><summary style="cursor:pointer;font-size:13px;font-weight:600;color:var(--primary)">Xem giải thích</summary>${explainHtml}</details>` : ""}
        </div>`;
      })
      .join("");
  }

  $("resFilter").addEventListener("change", renderResultReview);

  // Quiz button listeners
  $("btnStartPractice").addEventListener("click", () => {
    const pool = getFilteredPool();
    const count = getSelectedCount();
    const shuffleQ = $("cfgShuffleQ").checked;
    const shuffleO = $("cfgShuffleO").checked;
    const chosen = shuffleQ ? shuffle(pool).slice(0, count) : pool.slice(0, count);
    const secLabel = $("cfgSection").value === "all" ? "Tất cả" : $("cfgSection").value;
    startSession({
      mode: "practice",
      label: `Ôn tập • ${secLabel}`,
      questions: chosen,
      timeMinutes: 0,
      shuffleQ: false,
      shuffleO
    });
  });

  $("btnStartExam").addEventListener("click", () => {
    const pool = getFilteredPool();
    const count = getSelectedCount();
    const mins = parseInt($("cfgTime").value, 10) || 0;
    const shuffleQ = $("cfgShuffleQ").checked;
    const shuffleO = $("cfgShuffleO").checked;
    const chosen = shuffleQ ? shuffle(pool).slice(0, count) : pool.slice(0, count);
    const secLabel = $("cfgSection").value === "all" ? "Tất cả" : $("cfgSection").value;
    startSession({
      mode: "exam",
      label: `Thi thử • ${secLabel}`,
      questions: chosen,
      timeMinutes: mins,
      shuffleQ: false,
      shuffleO
    });
  });

  $("btnStartWrong").addEventListener("click", () => {
    const qs = ALL_QUESTIONS.filter((q) => hasInSet(progress.wrong, q.id));
    startSession({
      mode: "practice",
      label: "Ôn lại câu sai",
      questions: qs,
      timeMinutes: 0,
      shuffleQ: true,
      shuffleO: $("cfgShuffleO").checked
    });
  });

  $("btnStartFlagged").addEventListener("click", () => {
    const qs = ALL_QUESTIONS.filter((q) => hasInSet(progress.flagged, q.id));
    startSession({
      mode: "practice",
      label: "Câu đã đánh dấu",
      questions: qs,
      timeMinutes: 0,
      shuffleQ: false,
      shuffleO: $("cfgShuffleO").checked
    });
  });

  function toggleHintCurrent() {
    if (!session || session.mode !== "practice") return;
    const item = session.items[session.index];
    if (!getMeta(item.id).hint) return;
    item.hintShown = !item.hintShown;
    renderCurrentQuestion();
  }

  $("btnHint").addEventListener("click", toggleHintCurrent);
  $("btnExplainToggle").addEventListener("click", () => {
    if (!session) return;
    const item = session.items[session.index];
    item.explainShown = !item.explainShown;
    renderCurrentQuestion();
  });

  $("btnFlag").addEventListener("click", toggleFlagCurrent);

  $("btnPrev").addEventListener("click", () => {
    if (session && session.index > 0) {
      session.index--;
      renderCurrentQuestion();
      renderNavGrid();
    }
  });

  $("btnNext").addEventListener("click", () => {
    if (!session) return;
    if (session.index < session.items.length - 1) {
      session.index++;
      renderCurrentQuestion();
      renderNavGrid();
    } else {
      confirmSubmit();
    }
  });

  function confirmSubmit() {
    if (!session) return;
    const blank = session.items.filter((x) => x.userChoice === null).length;
    if (blank > 0 && session.mode === "exam") {
      openModal(
        "Nộp bài ngay?",
        `Bạn còn ${blank} câu chưa chọn đáp án. Bạn vẫn muốn nộp bài và chấm điểm chứ?`,
        "Nộp bài",
        () => finishQuiz(false)
      );
    } else {
      finishQuiz(false);
    }
  }

  $("btnSubmitQuiz").addEventListener("click", confirmSubmit);

  $("btnQuitQuiz").addEventListener("click", () => {
    openModal(
      "Thoát phiên làm bài?",
      "Kết quả của phiên hiện tại sẽ không được chấm điểm nếu bạn thoát ngay bây giờ.",
      "Thoát",
      () => {
        stopTimer();
        session = null;
        updateHomeUI();
        showView("viewHome");
      }
    );
  });

  $("btnRetryAll").addEventListener("click", () => {
    if (!session) return;
    startSession({
      mode: session.mode,
      label: session.label,
      questions: session.rawQuestions,
      timeMinutes: session.timeMinutes,
      shuffleQ: session.shuffleQ,
      shuffleO: session.shuffleO
    });
  });

  $("btnRetryWrongOnly").addEventListener("click", () => {
    if (!session) return;
    const wrongIds = new Set(session.items.filter((i) => i.userChoice !== i.answer).map((i) => i.id));
    const qs = ALL_QUESTIONS.filter((q) => wrongIds.has(q.id));
    startSession({
      mode: "practice",
      label: "Ôn lại câu sai",
      questions: qs,
      timeMinutes: 0,
      shuffleQ: false,
      shuffleO: false
    });
  });

  $("btnResultHome").addEventListener("click", () => {
    session = null;
    updateHomeUI();
    showView("viewHome");
  });

  $("btnHomeLogo").addEventListener("click", () => {
    if ($("viewQuiz").classList.contains("active")) {
      $("btnQuitQuiz").click();
      return;
    }
    stopTimer();
    session = null;
    updateHomeUI();
    showView("viewHome");
  });

  $("btnResetProgress").addEventListener("click", () => {
    openModal(
      "Đặt lại toàn bộ tiến độ?",
      "Thao tác này sẽ xóa lịch sử thi, danh sách câu làm đúng, câu sai và các câu đã đánh dấu.",
      "Xóa tiến độ",
      () => {
        progress = { mastered: [], wrong: [], flagged: [], history: [] };
        saveState();
        updateHomeUI();
      }
    );
  });

  // Question Bank View
  function renderBank() {
    const qNorm = normalizeText($("bankSearch").value.trim());
    const sec = $("bankSection").value;
    const st = $("bankStatus").value;
    const showAns = $("bankShowAns").checked;

    const filtered = ALL_QUESTIONS.filter((q) => {
      if (sec !== "all" && q.section !== sec) return false;
      if (st === "wrong" && !hasInSet(progress.wrong, q.id)) return false;
      if (st === "flagged" && !hasInSet(progress.flagged, q.id)) return false;
      if (qNorm) {
        const hay = normalizeText(q.question + " " + q.options.join(" "));
        if (!hay.includes(qNorm)) return false;
      }
      return true;
    });

    $("bankCountInfo").textContent = `Hiển thị ${filtered.length} / ${ALL_QUESTIONS.length} câu hỏi`;

    const list = $("bankList");
    if (!filtered.length) {
      list.innerHTML = `<div class="empty-state">Không tìm thấy câu hỏi phù hợp. Hãy thử đổi từ khóa hoặc bộ lọc.</div>`;
      return;
    }

    list.innerHTML = filtered
      .map((q) => {
        const flagged = hasInSet(progress.flagged, q.id);
        const meta = getMeta(q.id);
        return `<div class="bank-card">
          <div class="bank-card-header">
            <div class="q-badges">
              <span class="q-num-badge">#${q.id}</span>
              <span class="q-sec-badge">${escapeHtml(q.section)} #${q.num}</span>
            </div>
            <button type="button" class="flag-btn ${flagged ? "flagged" : ""}" data-bank-flag="${q.id}">
              ${flagged ? "Đã đánh dấu" : "Đánh dấu"}
            </button>
          </div>
          <p class="bank-q">${escapeHtml(q.question)}</p>
          <div class="bank-opts">
            ${q.options
              .map((opt, oi) => {
                const isRight = showAns && oi === q.answer;
                return `<div class="bank-opt ${isRight ? "is-correct" : ""}"><strong>${OPTION_KEYS[oi]}.</strong><span>${escapeHtml(opt)}</span></div>`;
              })
              .join("")}
          </div>
          ${showAns && meta.explain ? `<div class="bank-explain"><strong>Giải thích:</strong> ${escapeHtml(meta.explain)}</div>` : ""}
        </div>`;
      })
      .join("");

    list.querySelectorAll("[data-bank-flag]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.dataset.bankFlag, 10);
        if (hasInSet(progress.flagged, id)) removeItem(progress.flagged, id);
        else addUnique(progress.flagged, id);
        saveState();
        renderBank();
        updateHomeUI();
      });
    });
  }

  $("btnNavBank").addEventListener("click", () => {
    if ($("viewQuiz").classList.contains("active")) {
      stopTimer();
      session = null;
    }
    renderBank();
    showView("viewBank");
  });

  $("btnBankBack").addEventListener("click", () => {
    updateHomeUI();
    showView("viewHome");
  });

  $("bankSearch").addEventListener("input", renderBank);
  $("bankSection").addEventListener("change", renderBank);
  $("bankStatus").addEventListener("change", renderBank);
  $("bankShowAns").addEventListener("change", renderBank);

  // Keyboard shortcuts during quiz
  document.addEventListener("keydown", (e) => {
    if (!$("viewQuiz").classList.contains("active") || !session) return;
    if ($("confirmModal").classList.contains("open")) {
      if (e.key === "Escape") closeModal();
      return;
    }
    if (e.target && ["INPUT", "SELECT", "TEXTAREA"].includes(e.target.tagName)) return;

    const k = e.key.toLowerCase();
    if (["1", "2", "3", "4"].includes(k)) {
      selectOption(parseInt(k, 10) - 1);
    } else if (["a", "b", "c", "d"].includes(k)) {
      selectOption(OPTION_KEYS.indexOf(k.toUpperCase()));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      if (session.index < session.items.length - 1) {
        session.index++;
        renderCurrentQuestion();
        renderNavGrid();
      }
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      if (session.index > 0) {
        session.index--;
        renderCurrentQuestion();
        renderNavGrid();
      }
    } else if (k === "h") {
      toggleHintCurrent();
    } else if (k === "f") {
      toggleFlagCurrent();
    }
  });

  // Mobile navigator drawer
  function openNavDrawer() {
    $("navCard").classList.add("open");
    $("navDrawerBackdrop").classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeNavDrawer() {
    $("navCard").classList.remove("open");
    $("navDrawerBackdrop").classList.remove("open");
    document.body.style.overflow = "";
  }

  $("btnOpenNavMobile").addEventListener("click", openNavDrawer);
  $("btnCloseNavMobile").addEventListener("click", closeNavDrawer);
  $("navDrawerBackdrop").addEventListener("click", closeNavDrawer);

  // Swipe left/right on question card for mobile navigation
  (function initSwipe() {
    const card = document.querySelector(".question-card");
    if (!card) return;
    let startX = 0;
    let startY = 0;
    card.addEventListener("touchstart", (e) => {
      if (e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });
    card.addEventListener("touchend", (e) => {
      if (!session || !$("viewQuiz").classList.contains("active")) return;
      if ($("navCard").classList.contains("open") || $("confirmModal").classList.contains("open")) return;
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      if (dx < 0 && session.index < session.items.length - 1) {
        session.index++;
        renderCurrentQuestion();
        renderNavGrid();
      } else if (dx > 0 && session.index > 0) {
        session.index--;
        renderCurrentQuestion();
        renderNavGrid();
      }
    }, { passive: true });
  })();

  // Boot
  updateHomeUI();
})();
