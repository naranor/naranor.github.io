const GITHUB_USER = "naranor";
const GITHUB_REPOS_URL =
  "https://api.github.com/users/" + GITHUB_USER + "/repos?per_page=100&sort=updated";
const THEME_STORAGE_KEY = "naranor-theme";
const FEATURED_REPOS = [
  "agent-coderag",
  "ai-revolver",
  "wamp-proxy",
  "openvino-gpu-llm-server",
  "code-intelligence-skill",
  "openchamber-kanban-flow",
  "openchamber-superspec",
];

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatStars(count) {
  return count === 1 ? "1 star" : String(count) + " stars";
}

function formatUpdated(isoDate) {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return null;
  }
  return (
    "Updated " +
    date.getUTCDate() +
    " " +
    MONTHS[date.getUTCMonth()] +
    " " +
    date.getUTCFullYear()
  );
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (err) {}
}

function currentTheme() {
  return document.documentElement.getAttribute("data-theme") === "light"
    ? "light"
    : "dark";
}

function bindThemeToggle() {
  const button = document.getElementById("theme-toggle");
  if (!button) {
    return;
  }
  button.addEventListener("click", function () {
    applyTheme(currentTheme() === "dark" ? "light" : "dark");
  });
}

function updateCard(repo) {
  const card = document.querySelector('[data-repo="' + repo.name + '"]');
  if (!card) {
    return;
  }

  const starsEl = card.querySelector('[data-stat="stars"]');
  const updatedEl = card.querySelector('[data-stat="updated"]');
  const langEl = card.querySelector(".lang");

  if (starsEl && typeof repo.stargazers_count === "number") {
    starsEl.textContent = formatStars(repo.stargazers_count);
  }

  const stamp = repo.pushed_at || repo.updated_at;
  const updatedLabel = stamp ? formatUpdated(stamp) : null;
  if (updatedEl && updatedLabel) {
    updatedEl.textContent = updatedLabel;
  }

  if (langEl && repo.language) {
    langEl.textContent = repo.language;
  }
}

async function refreshFromGitHub() {
  try {
    const response = await fetch(GITHUB_REPOS_URL, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!response.ok) {
      return;
    }
    const repos = await response.json();
    if (!Array.isArray(repos)) {
      return;
    }
    repos.forEach(function (repo) {
      if (
        repo &&
        typeof repo.name === "string" &&
        FEATURED_REPOS.indexOf(repo.name) !== -1 &&
        repo.owner &&
        repo.owner.login === GITHUB_USER
      ) {
        updateCard(repo);
      }
    });
  } catch (err) {
    // Keep the hardcoded stars, dates, and languages.
  }
}

bindThemeToggle();
refreshFromGitHub();
