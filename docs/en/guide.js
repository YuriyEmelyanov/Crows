(() => {
  "use strict";
  const official = "https://www.patreon.com/mcdm/posts/crows-public-3-172281213";
  const bookName = {R: "Rules Booklet", C: "Character Booklet"};
  const groups = [
    "Character", "Tests", "Inventory Rules", "Combat", "Spellcasting", "Expeditions",
    "Rest", "Advancement", "Backgrounds", "Expertises", "Traits", "Village", "Crafting"
  ];
  const sectionFor = {
    background: "start-crow", characteristics: "start-crow", connection: "player-village-connections",
    omen: "start-crow", test: "checks", crit: "checks", edges: "checks", effort: "checks",
    inventory: "pack", draw: "pack", usage: "pack", wounds: "pack", armor: "combat-basics",
    attack: "combat", turns: "combat-basics", maneuver: "maneuvers", held: "maneuvers",
    conditions: "conditions", spell: "magic", chaos: "pt3-backlash", healing: "crow-pt3-item-spellbook-minor-healing",
    delve: "dungeon-turn", travel: "pt3-overland", miasma: "pt3-miasma", "miasma-rest": "pt3-miasma",
    rest: "overnight", watch: "overnight", xp: "advancement", level: "levels",
    "buy-traits": "advancement", "create-pc": "start-crow", "vill-cycle": "player-village-cycle",
    "actions-rest": "overnight", "rest-clock": "overnight", greed: "dungeon-turn",
    craft: "player-crafting-steps", "spell-targets": "magic", "weapon-qualities": "pack",
    "vill-animal-lover": "player-village-connections", "vill-caretaker": "player-village-connections",
    "vill-concerned": "player-village-connections", "vill-crafty": "player-village-connections",
    "vill-foodie": "player-village-connections", "vill-magic-enthusiast": "player-village-connections",
    "vill-money-bags": "player-village-connections", "vill-monster-collector": "player-village-connections",
    "vill-rival": "player-village-connections", "vill-smarty-pants": "player-village-connections"
  };
  const get = id => document.getElementById(id);
  const input = get("q"), clear = get("clear"), filters = get("filters"),
    results = get("results"), status = get("count");
  if (![input, clear, filters, results, status].every(Boolean)) return;

  const norm = value => String(value ?? "").toLowerCase().replace(/ё/g, "е")
    .normalize("NFKC").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const data = [...(window.crowsRulesExtra ?? []), ...(window.crowsTraitsExtra ?? [])];
  const index = data.map(([id, group, title, alias, summary, book, page, tags]) => ({
    id, group: /^(Черты|Traits)$/i.test(group) || id.startsWith("trait-") ? "Traits" : group,
    title, summary, book, page, names: norm([title, alias, tags].join(" ")),
    hay: norm([group, title, alias, summary, tags].join(" "))
  }));
  function match(hay, term) {
    return hay.includes(term) || (term.length >= 6 && hay.includes(term.slice(0, -2)));
  }
  function score(hay, terms) {
    if (!terms.length) return 0;
    return (hay.startsWith(terms.join(" ")) ? 2 : 0) +
      terms.filter(term => match(hay, term)).length;
  }
  const make = (tag, value, className) => {
    const el = document.createElement(tag);
    if (value) el.textContent = value;
    if (className) el.className = className;
    return el;
  };
  const anchor = (label, href, cssClass) => {
    const el = make("a", label, cssClass);
    el.href = href;
    return el;
  };
  let active = "All", forcedID;
  const buttons = new Map();
  for (const label of ["All", ...groups]) {
    const button = make("button", label);
    button.type = "button";
    button.addEventListener("click", () => { active = label; forcedID = undefined; render(); });
    buttons.set(label, button);
    filters.append(button);
  }

  function render() {
    const terms = norm(input.value).split(" ").filter(Boolean);
    const visible = index.filter(row => row.id === forcedID ||
      ((active === "All" || row.group === active) &&
        (row.group !== "Traits" || active === "Traits" || terms.length) &&
        terms.every(term => match(row.hay, term))));
    if (terms.length) visible.sort((a, b) => score(b.names, terms) - score(a.names, terms));

    for (const [label, button] of buttons) button.setAttribute("aria-pressed", String(label === active));
    clear.hidden = !input.value;
    results.replaceChildren();

    const cardMatches = terms.length && ["All", "Spellcasting", "Inventory Rules"].includes(active)
      ? (window.crowsCatalogue ?? []).filter(row => {
        if (active === "Spellcasting" && row.kind !== "spellbook" ||
            active === "Inventory Rules" && row.kind === "spellbook") return false;
        const hay = norm([row.ru, row.en, row.effect, ...(row.tiers || [])].join(" "));
        return terms.every(term => match(hay, term));
      }).sort((a, b) => score(norm(b.en + " " + b.ru), terms) - score(norm(a.en + " " + a.ru), terms))
      : [];
    status.textContent = "Rules: " + visible.length +
      (cardMatches.length ? " · Cards: " + cardMatches.length : "");

    for (const row of cardMatches) {
      const item = make("article", null, "entry");
      const heading = make("h3");
      heading.append(anchor(row.en, "#" + row.id));
      item.append(make("div", row.kind === "spellbook" ? "Spell" : "Item", "summaryGroup"),
        heading, make("p", row.effect, "cardBody"));
      results.append(item);
    }
    for (const row of visible) {
      const item = make("article", null, "entry");
      item.id = "entry-" + row.id;
      const body = make("div", null, "cardBody");
      body.append(make("p", row.summary));
      const links = make("div", null, "cardMeta");
      const src = anchor(bookName[row.book] || row.book || "PT3 Source", official);
      src.target = "_blank";
      src.rel = "noopener noreferrer";
      links.append(src);
      if (row.page) {
        const page = String(row.page);
        links.append(make("span", /^\d/.test(page) ? "PDF p. " + page : page));
      }
      if (row.group === "Traits") {
        links.append(anchor("In trait tree", "en/traits.html#" + row.id));
      } else if (row.id === "trait") {
        links.append(anchor("Trait trees", "en/traits.html"));
      } else {
        const dest = sectionFor[row.id] || row.id;
        const inCatalogue = (window.crowsCatalogue ?? []).some(card => card.id === dest);
        if (get(dest) || inCatalogue) links.append(anchor(inCatalogue ? "Item card" : "Rule in context", "#" + dest));
      }
      const link = anchor("Copyable link", "#" + item.id, "permalink");
      link.setAttribute("aria-label", "Permalink: " + row.title);
      links.append(link);
      body.append(links);
      item.append(make("div", row.group, "summaryGroup"), make("h3", row.title), body);
      results.append(item);
    }
    if (!visible.length && !cardMatches.length) {
      results.append(make("p", "No matches. Try another word or choose All.", "empty"));
    }
  }

  function openHash() {
    const hash = location.hash.slice(1);
    if (!hash.startsWith("entry-")) return;
    if (!get(hash) && index.some(row => row.id === hash.slice(6))) {
      forcedID = hash.slice(6);
      active = "All";
      input.value = "";
      render();
    }
    get(hash)?.scrollIntoView({block: "start"});
  }
  const levels = get("levels-body");
  if (levels) for (const [level, xp, effort, characteristic] of window.crowsLevels ?? []) {
    const tr = make("tr"), th = make("th", String(level));
    th.scope = "row";
    tr.append(th, make("td", xp.toLocaleString("en-US")), make("td", String(effort)),
      make("td", characteristic ? "Yes" : "—"));
    levels.append(tr);
  }
  get("print-guide")?.addEventListener("click", () => window.print());
  input.disabled = false;
  input.addEventListener("input", () => { forcedID = undefined; render(); });
  clear.addEventListener("click", () => { forcedID = undefined; input.value = ""; render(); input.focus(); });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && document.activeElement === input && input.value) {
      forcedID = undefined;
      input.value = "";
      render();
    }
  });
  window.addEventListener("hashchange", openHash);
  render();
  openHash();
})();
