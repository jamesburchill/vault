(() => {
  const root = document.querySelector("[data-vault-search]");
  if (!root) {
    return;
  }

  const form = root.querySelector("[data-search-form]");
  const input = root.querySelector("[data-search-input]");
  const status = root.querySelector("[data-search-status]");
  const results = root.querySelector("[data-search-results]");

  const state = {
    index: null,
    items: [],
    homeUrl: null
  };

  const normalize = (value) =>
    String(value || "")
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();

  const tokenize = (value) =>
    normalize(value)
      .split(/[^\p{L}\p{N}]+/u)
      .filter(Boolean);

  const escapeHtml = (value) =>
    String(value || "").replace(/[&<>"']/g, (character) => {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[character];
    });

  const displayDate = (value) => {
    if (!value) {
      return "";
    }

    const date = new Date(`${value}T00:00:00Z`);
    if (Number.isNaN(date.getTime())) {
      return value;
    }

    return new Intl.DateTimeFormat("en-CA", {
      dateStyle: "medium",
      timeZone: "UTC"
    }).format(date);
  };

  const localUrl = (value) => {
    if (!value) {
      return "#";
    }

    try {
      const itemUrl = new URL(value);
      if (state.homeUrl && itemUrl.hostname === state.homeUrl.hostname) {
        return `${itemUrl.pathname}${itemUrl.search}${itemUrl.hash}`;
      }
      return itemUrl.toString();
    } catch {
      return value;
    }
  };

  const searchableText = (item) => {
    return normalize([
      item.title,
      item.summary,
      item.slug,
      item.date_published,
      item.content_type,
      item.content_type === "Field Note" ? "field notes" : "",
      ...(item.projects || []),
      ...(item.subjects || []),
      ...(item.topics || [])
    ].join(" "));
  };

  const more = root.querySelector("[data-more]");
  const { subject, format, year, sort } = form.elements;
  const params = new URLSearchParams(location.search);
  input.value = params.get("q") || "";
  const pageSize = 15;
  let limit = pageSize;

  // Keep article markup inert. Insert spaces at block boundaries before extracting text.
  const articleText = (html) => {
    const template = document.createElement("template");
    template.innerHTML = html;
    template.content.querySelectorAll("script,style,noscript,iframe,svg,template,[hidden]").forEach(node => node.remove());
    template.content.querySelectorAll("h1,h2,h3,h4,h5,h6,p,li,br,div,td,th,pre,blockquote,figcaption,hr")
      .forEach(node => node.after(" "));
    return template.content.textContent.replace(/\s+/g, " ").trim();
  };

  const scoreItem = (item, query, tokens) => {
    if (!tokens.every(token => item.words.has(token))) return 0;
    let score = 1;
    for (const [field, weight] of item.fields) {
      if (field.includes(query)) score += weight * 3;
      for (const token of tokens) if (field.includes(token)) score += weight;
    }
    return score;
  };

  const excerpt = (item, query, tokens) => {
    if (!tokens.length) return escapeHtml(item.summary);
    const body = item.body;
    const folded = normalize(body);
    const phrase = folded.indexOf(query);
    const words = body.matchAll(/[\p{L}\p{N}]+/gu);
    let first = -1;
    for (const word of words) {
      if (tokens.includes(normalize(word[0]))) {
        first = word.index;
        break;
      }
    }
    if (first < 0) return escapeHtml(item.summary);
    const centre = tokens.length > 1 && phrase >= 0 ? phrase : first;
    const start = centre > 85 ? Math.max(centre - 85, body.lastIndexOf(" ", centre - 65) + 1) : 0;
    const end = body.indexOf(" ", start + 205);
    const text = body.slice(start, end < 0 || end > start + 255 ? start + 255 : end);
    // Escape each part before adding the only markup we display from an excerpt.
    return (start ? "… " : "") + text.split(/([\p{L}\p{N}]+)/u).map(part =>
      tokens.includes(normalize(part)) ? "<mark>" + escapeHtml(part) + "</mark>" : escapeHtml(part)
    ).join("") + (start + text.length < body.length ? " …" : "");
  };

  const runSearch = () => {
    if (!state.index) return;
    const query = normalize(input.value.trim());
    const tokens = [...new Set(tokenize(query))];
    const url = new URL(location.href);
    for (const [key, value] of new FormData(form)) {
      if (value.trim()) url.searchParams.set(key, value.trim());
      else url.searchParams.delete(key);
    }
    if (url.href !== location.href) history.replaceState(null, "", url);
    const active = query || subject.value || format.value || year.value;
    form.querySelector(".search-reset").hidden = !active && !sort.value;
    results.replaceChildren();
    more.hidden = true;
    const warning = state.partial ? "Article text is unavailable. Searching metadata only. " : "";
    if (!active) {
      status.textContent = warning + `Search ${state.items.length} published articles.`;
      return;
    }

    const matches = state.items.filter(item =>
      (!subject.value || item.subjects.includes(subject.value)) &&
      (!format.value || item.content_type === format.value) &&
      (!year.value || item.date_published.startsWith(year.value))
    ).map(item => ({ item, score: query ? scoreItem(item, query, tokens) : 1 }))
      .filter(match => match.score && (!query || tokens.length))
      .sort((a, b) => (sort.value === "date" ? 0 : b.score - a.score) ||
        b.item.date_published.localeCompare(a.item.date_published));

    status.textContent = warning + (matches.length
      ? `${matches.length} result${matches.length === 1 ? "" : "s"}.`
      : "No results. Try fewer words or clear a filter.");
    results.innerHTML = matches.slice(0, limit).map(({item}) => `
      <li class="search-result">
        <h2><a href="${escapeHtml(localUrl(item.url))}">${escapeHtml(item.title || item.slug)}</a></h2>
        <p class="search-result__meta">${escapeHtml(displayDate(item.date_published))} · ${escapeHtml(item.content_type)}</p>
        <p>${excerpt(item, query, tokens)}</p>
      </li>`).join("");
    more.hidden = matches.length <= limit;
  };

  const refresh = () => {
    limit = pageSize;
    runSearch();
  };
  form.addEventListener("submit", event => { event.preventDefault(); refresh(); });
  form.addEventListener("input", refresh);
  form.addEventListener("reset", () => setTimeout(() => { refresh(); input.focus(); }, 0));
  more.addEventListener("click", () => {
    const next = limit;
    limit += pageSize;
    runSearch();
    results.children[next]?.querySelector("a").focus();
  });

  const load = async path => {
    const response = await fetch(path);
    if (!response.ok) throw new Error(path + " returned " + response.status);
    return response.json();
  };

  Promise.all([load("/search-index.json"), load("/full-text-index.json").catch(() => null)])
    .then(([index, full]) => {
      const bodies = new Map((full?.items || []).map(item => [item.url, item.content_html]));
      state.homeUrl = new URL(index.home_page_url);
      state.items = index.items.filter(item => item.slug !== "test-for-2025").map(item => {
        const html = bodies.get(item.url);
        if (!html) state.partial = true;
        const body = articleText(html || "");
        const metadata = searchableText(item);
        const fields = [
          [normalize(item.title), 12], [normalize(item.projects.join(" ")), 9],
          [normalize(item.summary), 5], [metadata, 2], [normalize(body), 1]
        ];
        return { ...item, body, fields, words: new Set(tokenize(metadata + " " + body)) };
      });
      const years = new Set(state.items.map(item => item.date_published.slice(0, 4)));
      for (const value of [...years].sort().reverse()) year.add(new Option(value, value));
      for (const select of [subject, format, year, sort]) {
        const value = params.get(select.name);
        if ([...select.options].some(option => option.value === value)) select.value = value;
      }
      state.index = index;
      runSearch();
    })
    .catch(error => {
      console.error(error);
      status.textContent = "Search is unavailable. Please reload or browse Writing.";
    });
})();
