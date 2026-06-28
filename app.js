const sampleIdea = {
  idea: "a tiny browser tool that turns a rough project idea into a README draft, launch checklist, and first GitHub issues",
  audience: "indie hackers and open source builders",
  tech: "HTML/CSS/JS",
  angle: "developer tool",
  delivery: "zero setup",
  hook: "It helps people publish tiny projects with clearer positioning and fewer blank-page moments."
};

const stopWords = new Set([
  "a",
  "an",
  "and",
  "app",
  "browser",
  "build",
  "for",
  "from",
  "help",
  "helps",
  "idea",
  "into",
  "make",
  "project",
  "rough",
  "small",
  "that",
  "the",
  "their",
  "this",
  "tiny",
  "tool",
  "turns",
  "with"
]);

const suffixes = ["spark", "forge", "pilot", "kit", "deck", "flow", "lift", "pad"];
const reassuringWords = ["clear", "fast", "simple", "shareable", "practical"];

const form = document.getElementById("idea-form");
const loadSampleButton = document.getElementById("load-sample");
const generateTopButton = document.getElementById("generate-top");

const fields = {
  idea: document.getElementById("idea"),
  audience: document.getElementById("audience"),
  tech: document.getElementById("tech"),
  angle: document.getElementById("angle"),
  delivery: document.getElementById("delivery"),
  hook: document.getElementById("hook")
};

function titleCase(value) {
  return value
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join("");
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 2 && !stopWords.has(word));
}

function unique(items) {
  return [...new Set(items.filter(Boolean))];
}

function getData() {
  return {
    idea: fields.idea.value.trim(),
    audience: fields.audience.value.trim(),
    tech: fields.tech.value,
    angle: fields.angle.value,
    delivery: fields.delivery.value,
    hook: fields.hook.value.trim()
  };
}

function buildNames(data) {
  const tokens = tokenize(`${data.idea} ${data.audience}`);
  const lead = tokens[0] || "repo";
  const second = tokens[1] || "launch";

  const pairs = [
    `${lead}-${suffixes[0]}`,
    `${lead}-${second}`,
    `${second}-${suffixes[3]}`,
    `${lead}-${data.angle.split(" ")[0]}`,
    `${titleCase(lead)}${titleCase(suffixes[2])}`,
    `${titleCase(second)}${titleCase(suffixes[1])}`
  ];

  const descriptions = [
    "Warm, memorable, product-like.",
    "Direct and keyword friendly.",
    "Feels practical and lightweight.",
    "Tells people what category this lives in.",
    "Looks clean in a repo list.",
    "Slightly more brandable."
  ];

  return unique(pairs).slice(0, 6).map((name, index) => ({
    name: slugify(name),
    note: descriptions[index] || "Short and readable."
  }));
}

function buildTagline(data) {
  const audience = data.audience || "small open source builders";
  return `A ${data.delivery} ${data.angle} for ${audience} who want to ship clearer GitHub projects.`;
}

function buildDescription(data) {
  const core = data.idea || "shape rough project ideas";
  return `Turn ${core.replace(/\.$/, "")} into a GitHub-ready README, issue list, and launch checklist.`;
}

function buildShareHook(data) {
  const promise = data.hook || "It removes the blank-page friction before you publish.";
  return `Built a tiny ${data.angle} for ${data.audience || "builders"}: ${promise}`;
}

function buildFeatures(data) {
  return [
    `Transforms a rough idea into copy-paste GitHub launch assets for ${data.audience || "builders"}.`,
    `Suggests repo names and positioning that are easier to understand at a glance.`,
    `Generates a README draft focused on outcomes instead of filler.`,
    `Creates starter issues so the repository feels alive on day one.`,
    `Works with ${data.tech} and stays ${data.delivery} from the first visit.`
  ];
}

function buildIssues(data) {
  return [
    {
      title: "Add screenshot-first README examples",
      body: "Show a real before/after example so visitors understand the output in under 10 seconds."
    },
    {
      title: "Ship opinionated presets",
      body: `Add presets for common ${data.angle} use cases so first-time users can generate better results faster.`
    },
    {
      title: "Improve launch scoring hints",
      body: "Suggest clearer names, stronger hooks, and more demo-friendly phrasing when the idea is too vague."
    }
  ];
}

function buildChecklist(data) {
  return [
    "Pick the shortest clear repo name and set a one-line description.",
    "Add 2-3 screenshots or a 15-second GIF before launch.",
    "Create a polished first release or pinned example output.",
    `Tag the repo with keywords related to ${data.angle} and ${data.tech}.`,
    "Open three issues: enhancement, docs, and first contribution.",
    "Post one concrete before/after use case instead of a generic launch post."
  ];
}

function scoreIdea(data, names) {
  let score = 46;
  const tips = [];

  if (data.idea.length > 48) {
    score += 10;
  } else {
    tips.push("Explain the outcome more clearly in the main idea.");
  }

  if (data.audience.length > 8) {
    score += 10;
  } else {
    tips.push("Name a real audience so the repo feels targeted.");
  }

  if (data.hook.length > 20) {
    score += 12;
  } else {
    tips.push("Add a stronger sharing reason or before/after promise.");
  }

  if (["zero setup", "offline friendly", "demo ready"].includes(data.delivery)) {
    score += 12;
  } else {
    tips.push("Make the first-use experience easier to try.");
  }

  if (names[0] && names[0].name.length <= 18) {
    score += 10;
  } else {
    tips.push("Shorten the best repo name candidate.");
  }

  if (/(readme|launch|issue|checklist|generator|starter|tool)/i.test(data.idea)) {
    score += 8;
  } else {
    tips.push("Use more concrete utility language in the core idea.");
  }

  const finalScore = Math.max(38, Math.min(96, score));

  let label = "Promising";
  let summary = "This idea is specific, quick to try, and easy to describe.";

  if (finalScore < 60) {
    label = "Needs Sharpening";
    summary = "The idea can work, but the value is still too blurry for fast discovery.";
  } else if (finalScore >= 82) {
    label = "Launch Ready";
    summary = "This has the shape of a project people can understand, try, and share quickly.";
  }

  if (tips.length < 3) {
    tips.push(
      `Keep the positioning ${reassuringWords[finalScore % reassuringWords.length]} and outcome-driven.`,
      "Lead your README with a short screenshot, not a wall of text."
    );
  }

  return { finalScore, label, summary, tips: tips.slice(0, 4) };
}

function buildReadme(data, names, tagline, description, features, issues) {
  const repoName = names[0]?.name || "readme-launch";
  const issueList = issues
    .map((issue) => `- ${issue.title}: ${issue.body}`)
    .join("\n");
  const featureList = features.map((item) => `- ${item}`).join("\n");

  return `# ${repoName}

${tagline}

## What it does

${description}

## Who it is for

${data.audience || "People shipping small open source projects."}

## Why it is useful

${data.hook || "It removes the blank-page friction before launch."}

## Features

${featureList}

## Getting started

1. Clone the repo.
2. Run the local preview.
3. Generate or edit the output.

## First issues

${issueList}

## Tech

Built with ${data.tech}.

## License

MIT`;
}

function renderNames(names) {
  const container = document.getElementById("name-ideas");
  container.innerHTML = "";

  names.forEach((entry) => {
    const card = document.createElement("div");
    card.className = "name-card";
    card.innerHTML = `<strong>${entry.name}</strong><span>${entry.note}</span>`;
    container.appendChild(card);
  });
}

function renderList(id, items) {
  const list = document.getElementById(id);
  list.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

function renderIssues(issues) {
  const container = document.getElementById("issue-list");
  container.innerHTML = "";

  issues.forEach((issue) => {
    const card = document.createElement("article");
    card.className = "issue-card";
    card.innerHTML = `<h3>${issue.title}</h3><p>${issue.body}</p>`;
    container.appendChild(card);
  });
}

function setText(id, value) {
  document.getElementById(id).textContent = value;
}

function renderScore(scoreData) {
  setText("score-value", String(scoreData.finalScore));
  setText("score-label", scoreData.label);
  setText("score-summary", scoreData.summary);
  renderList("score-tips", scoreData.tips);

  const ring = document.querySelector(".score-ring");
  ring.style.background = `radial-gradient(circle, rgba(255, 250, 241, 0.95) 48%, transparent 49%), conic-gradient(var(--olive) 0 ${scoreData.finalScore}%, rgba(95, 107, 59, 0.18) ${scoreData.finalScore}% 100%)`;
}

function generate() {
  const data = getData();
  if (!data.idea) {
    fields.idea.focus();
    return;
  }

  const names = buildNames(data);
  const tagline = buildTagline(data);
  const description = buildDescription(data);
  const shareHook = buildShareHook(data);
  const features = buildFeatures(data);
  const issues = buildIssues(data);
  const checklist = buildChecklist(data);
  const readme = buildReadme(data, names, tagline, description, features, issues);
  const score = scoreIdea(data, names);

  renderNames(names);
  setText("tagline", tagline);
  setText("description", description);
  setText("share-hook", shareHook);
  renderList("feature-list", features);
  renderIssues(issues);
  renderList("launch-list", checklist);
  setText("readme", readme);
  renderScore(score);
}

function loadSample() {
  Object.entries(sampleIdea).forEach(([key, value]) => {
    fields[key].value = value;
  });
  generate();
}

async function copyText(targetId, button) {
  const value = document.getElementById(targetId).textContent;
  if (!value) {
    return;
  }

  try {
    await navigator.clipboard.writeText(value);
    const previous = button.textContent;
    button.textContent = "Copied";
    window.setTimeout(() => {
      button.textContent = previous;
    }, 1200);
  } catch (error) {
    button.textContent = "Copy failed";
    window.setTimeout(() => {
      button.textContent = "Copy";
    }, 1200);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  generate();
});

loadSampleButton.addEventListener("click", loadSample);
generateTopButton.addEventListener("click", generate);

document.querySelectorAll(".copy-button").forEach((button) => {
  button.addEventListener("click", () => {
    copyText(button.dataset.copyTarget, button);
  });
});

loadSample();
