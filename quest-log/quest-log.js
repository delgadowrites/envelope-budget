/*
  Quest Log panel
  ---------------
  A lesson panel that floats over your page while you build it.
  Load it with ONE script tag, placed AFTER your own script.js:

    <script src="quest-log/quest-log.js"></script>

  Removing that tag removes the panel. Your app keeps working without it.
  This file is scaffolding: you don't need to read or edit it.
*/
(function () {
  "use strict";

  // Where this file lives, so it can find quests.js and quest-log.css next to it
  const thisScript = document.currentScript;
  const BASE = thisScript ? thisScript.src.replace(/[^/]*$/, "") : "quest-log/";
  // v2: quests were rebuilt on 2026-12-07, so progress starts fresh
  const STORAGE_KEY = "ql-progress-v2";

  const chapters = [];

  // Public helpers used by quests.js
  window.QuestLog = {
    addChapter(chapter) {
      chapters.push(chapter);
    },

    // Reads a top-level const/let/function from the learner's script by name.
    // Returns undefined if it doesn't exist.
    getGlobal(name) {
      try {
        return new Function(
          "return typeof " + name + " !== 'undefined' ? " + name + " : undefined;"
        )();
      } catch (error) {
        return undefined;
      }
    },

    // Fetches the page's own HTML file (as saved on disk, before JavaScript ran)
    async fetchOriginalPage() {
      const url = location.href.split("#")[0];
      const response = await fetch(url, { cache: "no-store" });
      if (!response.ok) throw new Error("status " + response.status);
      const text = await response.text();
      return new DOMParser().parseFromString(text, "text/html");
    },

    // Shows a value the way it would look in code: "text" in quotes, numbers plain
    show(value) {
      if (typeof value === "string") return '"' + value + '"';
      if (value === undefined) return "undefined";
      try {
        return JSON.stringify(value);
      } catch (error) {
        return String(value);
      }
    },
  };

  // ---------- Saved progress ----------

  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && Array.isArray(saved.done)) return saved;
    } catch (error) {
      /* ignore broken saved data */
    }
    return { done: [], current: null, open: true };
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
      /* storage not available: progress just won't survive a reload */
    }
  }

  let progress = loadProgress();
  let results = null; // { questId, rows, allPassed }
  let checking = false;

  // ---------- Quest helpers ----------

  function allQuests() {
    return chapters.flatMap((chapter) =>
      chapter.quests.map((quest) => ({ ...quest, chapterNumber: chapter.number }))
    );
  }

  function isDone(id) {
    return progress.done.includes(id);
  }

  function isUnlocked(id) {
    const quests = allQuests();
    const index = quests.findIndex((quest) => quest.id === id);
    if (index <= 0) return true;
    return isDone(quests[index - 1].id);
  }

  function currentQuest() {
    const quests = allQuests();
    const saved = quests.find((quest) => quest.id === progress.current);
    if (saved && isUnlocked(saved.id)) return saved;
    return quests.find((quest) => !isDone(quest.id)) || quests[quests.length - 1];
  }

  function chapterOf(quest) {
    return chapters.find((chapter) => chapter.number === quest.chapterNumber);
  }

  function nextQuestAfter(quest) {
    const quests = allQuests();
    const index = quests.findIndex((item) => item.id === quest.id);
    return quests[index + 1] || null;
  }

  // ---------- Building the panel ----------

  const host = document.createElement("div");
  host.id = "ql-host";
  const root = host.attachShadow({ mode: "open" });

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // Like el(), but text inside `backticks` is shown as code
  function rich(tag, className, text) {
    const node = el(tag, className);
    String(text)
      .split(/(`[^`]+`)/)
      .forEach((part) => {
        if (part.length > 1 && part.startsWith("`") && part.endsWith("`")) node.append(el("code", "ql-code", part.slice(1, -1)));
        else if (part) node.append(part);
      });
    return node;
  }

  function render() {
    const quest = currentQuest();
    root.replaceChildren();

    const style = document.createElement("link");
    style.rel = "stylesheet";
    style.href = BASE + "quest-log.css";
    root.append(style);

    if (!quest) {
      root.append(el("div", "ql-toggle", "Quest Log: no quests loaded"));
      return;
    }

    // Toggle button (visible while the panel is closed)
    const toggle = el("button", "ql-toggle", "📜 Quest " + quest.id);
    toggle.type = "button";
    toggle.setAttribute("aria-expanded", String(progress.open));
    toggle.setAttribute("aria-label", "Open Quest Log, Quest " + quest.id);
    toggle.hidden = progress.open;
    toggle.addEventListener("click", () => {
      progress.open = true;
      saveProgress();
      render();
      const close = root.querySelector(".ql-close");
      if (close) close.focus();
    });
    root.append(toggle);

    // Panel
    const panel = el("aside", "ql-panel");
    panel.setAttribute("aria-label", "Quest Log");
    panel.hidden = !progress.open;

    const chapter = chapterOf(quest);
    const header = el("header", "ql-header");
    const headerText = el("div");
    headerText.append(
      el("p", "ql-chapter-num", "Chapter " + chapter.number),
      el("h2", "ql-chapter-title", chapter.title)
    );
    const close = el("button", "ql-close", "✕");
    close.type = "button";
    close.setAttribute("aria-label", "Close Quest Log");
    close.addEventListener("click", () => {
      progress.open = false;
      saveProgress();
      render();
      const toggleButton = root.querySelector(".ql-toggle");
      if (toggleButton) toggleButton.focus();
    });
    header.append(headerText, close);

    const body = el("div", "ql-body");
    body.append(buildCard(quest), buildCheckButton(quest), buildResults(quest), buildList(quest));

    panel.append(header, body);
    root.append(panel);
  }

  function buildCard(quest) {
    const card = el("article", "ql-card");

    const titleRow = el("div", "ql-title-row");
    titleRow.append(
      el("h3", "ql-quest-title", "Quest " + quest.id + ": " + quest.title),
      el("span", "ql-zone ql-zone-" + quest.zone.toLowerCase(), quest.zone + " zone")
    );
    card.append(titleRow);

    card.append(el("h4", "ql-label", "Ticket"), rich("p", "ql-ticket", quest.ticket));

    // Concept review: one short idea + a tiny example (different data), before the task
    (quest.conceptReview || []).forEach((concept) => {
      const box = el("details", "ql-concept");
      box.open = true;
      box.append(rich("summary", null, "📘 Concept review: " + concept.name));
      box.append(rich("p", null, concept.text));
      // Each example: the code on top, its result underneath (readable on a phone)
      (concept.rows || []).forEach(([code, result]) => {
        const row = el("div", "ql-ex");
        const pre = el("pre", "ql-ex-code");
        pre.textContent = code;
        row.append(pre);
        if (result) row.append(rich("p", "ql-ex-result", "→ " + result));
        box.append(row);
      });
      card.append(box);
    });

    card.append(el("h4", "ql-label", "What to do"));
    const list = el("ol", "ql-acceptance");
    quest.acceptance.forEach((item) => list.append(rich("li", null, item)));
    card.append(list);

    if (quest.example) {
      card.append(el("h4", "ql-label", quest.example.label || "Example"));
      const pre = el("pre", "ql-example");
      pre.textContent = quest.example.code;
      card.append(pre);
    }

    if (quest.gotchas && quest.gotchas.length) {
      card.append(el("h4", "ql-label", "⚠️ Gotchas"));
      const gotchas = el("ul", "ql-acceptance");
      quest.gotchas.forEach((item) => gotchas.append(rich("li", null, item)));
      card.append(gotchas);
    }

    if (quest.youShouldSee) {
      card.append(el("h4", "ql-label", "👀 What you should see"));
      card.append(rich("p", "ql-ticket", quest.youShouldSee));
    }

    if (quest.testYourself) {
      card.append(el("h4", "ql-label", "🧪 Test it yourself first"));
      const pre = el("pre", "ql-example");
      pre.textContent = quest.testYourself;
      card.append(pre);
    }

    if (quest.concepts && quest.concepts.length) {
      card.append(el("h4", "ql-label", "Concepts"));
      const concepts = el("p", "ql-concepts");
      quest.concepts.forEach((concept) => concepts.append(el("code", null, concept), " "));
      card.append(concepts);
    }

    if (quest.mdn && quest.mdn.length) {
      card.append(el("h4", "ql-label", "MDN"));
      const links = el("ul", "ql-links");
      quest.mdn.forEach((link) => {
        const item = el("li");
        const anchor = el("a", null, link.label);
        anchor.href = link.url;
        anchor.target = "_blank";
        anchor.rel = "noopener";
        item.append(anchor);
        links.append(item);
      });
      card.append(links);
    }
    return card;
  }

  function buildCheckButton(quest) {
    const button = el("button", "ql-check", checking ? "Checking…" : "Check quest");
    button.type = "button";
    button.disabled = checking;
    button.addEventListener("click", () => runChecks(quest));
    return button;
  }

  function buildResults(quest) {
    const area = el("div", "ql-results");
    area.setAttribute("aria-live", "polite");
    if (!results || results.questId !== quest.id) return area;

    results.rows.forEach((row) => {
      const item = el("div", "ql-row " + (row.pass ? "ql-pass" : "ql-fail"));
      item.append(el("p", "ql-row-status", (row.pass ? "✅ Passed: " : "❌ Not yet: ") + row.name));
      if (row.called) {
        const called = el("p", "ql-row-called");
        called.append(el("code", null, row.called));
        item.append(called);
      }
      const values = el("dl", "ql-row-values");
      values.append(el("dt", null, "Wanted"), rich("dd", null, row.wanted));
      values.append(el("dt", null, "Got"), rich("dd", null, row.got));
      item.append(values);
      if (!row.pass && row.note) item.append(rich("p", "ql-row-note", "💡 " + row.note));
      area.append(item);
    });

    if (results.allPassed) {
      const next = nextQuestAfter(quest);
      const chapter = chapterOf(quest);
      const chapterDone = chapter.quests.every((item) => isDone(item.id));
      const isLastInChapter = chapter.quests[chapter.quests.length - 1].id === quest.id;

      const message = el("div", "ql-complete");
      if (chapterDone && isLastInChapter) {
        message.append(el("p", "ql-complete-title", "🏆 Chapter " + chapter.number + " complete"));
        message.append(
          el("p", null, next ? "The next chapter is unlocked." : "The next chapter's quests appear when they're added.")
        );
      } else {
        message.append(el("p", "ql-complete-title", "⭐ Quest complete"));
      }
      if (next) {
        const nextButton = el("button", "ql-next", "Next quest →");
        nextButton.type = "button";
        nextButton.addEventListener("click", () => {
          progress.current = next.id;
          results = null;
          saveProgress();
          render();
        });
        message.append(nextButton);
      }
      area.append(message);
    }
    return area;
  }

  function buildList(currentQuestItem) {
    const nav = el("nav", "ql-list");
    nav.setAttribute("aria-label", "Quests in this chapter");
    const chapter = chapterOf(currentQuestItem);
    nav.append(el("h4", "ql-label", "Chapter " + chapter.number + " quests"));
    const list = el("ol");
    chapter.quests.forEach((quest) => {
      const item = el("li");
      const unlocked = isUnlocked(quest.id);
      const mark = isDone(quest.id) ? "✅" : unlocked ? "⬜" : "🔒";
      const button = el("button", "ql-list-item", mark + " " + quest.id + " " + quest.title);
      button.type = "button";
      button.disabled = !unlocked;
      if (quest.id === currentQuestItem.id) button.setAttribute("aria-current", "step");
      button.addEventListener("click", () => {
        progress.current = quest.id;
        results = null;
        saveProgress();
        render();
      });
      item.append(button);
      list.append(item);
    });
    nav.append(list);
    return nav;
  }

  // ---------- Running checks ----------

  async function runChecks(quest) {
    checking = true;
    results = null;
    render();

    const rows = [];
    for (const check of quest.checks) {
      let outcome;
      try {
        outcome = await check.run();
      } catch (error) {
        outcome = {
          pass: false,
          wanted: check.wanted || "This check to run",
          got: "Your code stopped with an error: " + (error && error.message ? error.message : error),
        };
      }
      rows.push({ name: check.name, ...outcome });
    }

    const allPassed = rows.every((row) => row.pass);
    if (allPassed && !isDone(quest.id)) progress.done.push(quest.id);
    progress.current = quest.id;
    saveProgress();

    checking = false;
    results = { questId: quest.id, rows, allPassed };
    render();
  }

  // ---------- Start ----------

  function start() {
    document.body.append(host);
    render();
  }

  const questsScript = document.createElement("script");
  questsScript.src = BASE + "quests.js";
  questsScript.onload = () => {
    if (document.body) start();
    else document.addEventListener("DOMContentLoaded", start);
  };
  questsScript.onerror = () => {
    console.warn("Quest Log: couldn't load quest-log/quests.js");
  };
  document.head.append(questsScript);
})();
