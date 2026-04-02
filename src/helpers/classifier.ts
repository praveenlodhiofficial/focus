import { DISTRACTED_SITES, PRODUCTIVE_SITES } from "@/constants/sites";

export type ClassificationType = "work" | "study" | "entertainment";

export interface ClassificationResult {
  type: ClassificationType;
  confidence: number; // 0–100
  tags?: string[]; // optional: "devops", "frontend", "backend", "infra", etc.
}

interface Scores {
  work: number;
  study: number;
  entertainment: number;
}

type SignalStrength = "definitive" | "strong" | "medium" | "weak";

const WEIGHTS: Record<SignalStrength, number> = {
  definitive: 10,
  strong: 4,
  medium: 2,
  weak: 1,
};

function addSignal(
  scores: Scores,
  category: ClassificationType,
  strength: SignalStrength
) {
  scores[category] += WEIGHTS[strength];
}

// ── Domain lookup tables ──────────────────────────────────────────────────────

const WORK_DEFINITIVE_DOMAINS = [
  "linear.app",
  "asana.com",
  "clickup.com",
  "monday.com",
  "basecamp.com",
  "shortcut.com",          // formerly Clubhouse
  "height.app",
  "planetscale.com",       // DB management
  "supabase.com/dashboard",
  "railway.app",
  "render.com/dashboard",
  "fly.io/dashboard",
  "app.datadoghq.com",
  "app.newrelic.com",
  "grafana.com",
  "sentry.io",
  "rollbar.com",
  "bugsnag.com",
  "pagerduty.com",
  "opsgenie.com",
];

const WORK_STRONG_DOMAINS = [
  "github.com",
  "gitlab.com",
  "bitbucket.org",
  "gitea.com",
  "sourcegraph.com",
  "notion.so",
  "figma.com",
  "zeplin.io",
  "invisionapp.com",
  "storybook.js.org",
  "chromatic.com",
  "docs.google.com",
  "sheets.google.com",
  "slides.google.com",
  "slack.com",
  "teams.microsoft.com",
  "confluence",
  "trello.com",
  "airtable.com",
  "jira",
  "vercel.com",
  "netlify.com",
  "heroku.com",
  "aws.amazon.com",         // AWS console
  "console.cloud.google.com",
  "portal.azure.com",
  "console.firebase.google.com",
  "app.circleci.com",
  "app.travis-ci.com",
  "jenkins",                // self-hosted
  "argocd",                 // self-hosted
  "rancher",                // self-hosted
  "vault.hashicorp.com",
  "terraform.io",
  "codesandbox.io",
  "stackblitz.com",
  "replit.com",
  "codepen.io",             // can be work/study - path refines it
  "jsfiddle.net",
  "postman.com",
  "insomnia.rest",
  "hoppscotch.io",
  "swagger.io",
  "readme.com",
  "retool.com",
  "datadog.com",
  "kibana",                 // self-hosted
  "grafana",                // self-hosted
  "prometheus",             // self-hosted
];

const STUDY_STRONG_DOMAINS = [
  "leetcode.com",
  "codewars.com",
  "hackerrank.com",
  "exercism.org",
  "adventofcode.com",
  "codeforces.com",
  "projecteuler.net",
  "coursera.org",
  "udemy.com",
  "edx.org",
  "khanacademy.org",
  "skillshare.com",
  "pluralsight.com",
  "linkedin.com/learning",
  "egghead.io",
  "frontendmasters.com",
  "laracasts.com",
  "testdriven.io",
  "roadmap.sh",
  "stackoverflow.com",
  "serverfault.com",
  "superuser.com",
  "askubuntu.com",
  "developer.mozilla.org",
  "web.dev",
  "css-tricks.com",
  "smashingmagazine.com",
  "jakearchibald.com",
  "overreacted.io",
  "martinfowler.com",
  "kentcdodds.com",
  "freecodecamp.org",
  "theodinproject.com",
  "fullstackopen.com",
  "javascript.info",
  "typescript-training.com",
];

const STUDY_MEDIUM_DOMAINS = [
  "wikipedia.org",
  "medium.com",
  "dev.to",
  "hashnode.com",
  "news.ycombinator.com",
  "lobste.rs",
  "tldr.tech",
  "bytes.dev",
  "javascriptweekly.com",
  "react.statuscode.com",
  "pycoders.com",
  "changelog.com",
  "thoughtworks.com/radar",
  "infoq.com",
  "dzone.com",
];

// Official documentation domains (high-value study/reference)
const DOCS_DOMAINS = [
  // Frontend
  "react.dev",
  "vuejs.org",
  "angular.io",
  "svelte.dev",
  "nextjs.org",
  "nuxt.com",
  "astro.build",
  "remix.run",
  "solidjs.com",
  "qwik.builder.io",
  // Styling
  "tailwindcss.com",
  "styled-components.com",
  "emotion.sh",
  "sass-lang.com",
  "postcss.org",
  // State management
  "redux.js.org",
  "zustand",
  "tanstack.com",
  "mobx.js.org",
  "recoiljs.org",
  "jotai.org",
  // Backend
  "expressjs.com",
  "fastify.dev",
  "nestjs.com",
  "hapi.dev",
  "koajs.com",
  "django-rest-framework.org",
  "fastapi.tiangolo.com",
  "flask.palletsprojects.com",
  "spring.io",
  "docs.djangoproject.com",
  "laravel.com/docs",
  "rubyonrails.org",
  "golang.org/doc",
  "doc.rust-lang.org",
  "docs.python.org",
  "docs.oracle.com/java",
  // Runtime / tooling
  "nodejs.org/docs",
  "bun.sh",
  "deno.land",
  "vitejs.dev",
  "webpack.js.org",
  "esbuild.github.io",
  "rollupjs.org",
  "babeljs.io",
  "jestjs.io",
  "vitest.dev",
  "playwright.dev",
  "cypress.io",
  "testing-library.com",
  // DevOps / infra
  "docs.docker.com",
  "kubernetes.io/docs",
  "helm.sh/docs",
  "terraform.io/docs",
  "ansible.com/docs",
  "docs.aws.amazon.com",
  "cloud.google.com/docs",
  "learn.microsoft.com",     // Azure docs
  "docs.github.com",
  "docs.gitlab.com",
  "nginx.org/en/docs",
  "docs.traefik.io",
  "prometheus.io/docs",
  "grafana.com/docs",
  "docs.datadoghq.com",
  // DB
  "postgresql.org/docs",
  "dev.mysql.com/doc",
  "docs.mongodb.com",
  "redis.io/docs",
  "prisma.io/docs",
  "drizzle.team/docs",
  "typeorm.io",
  "sequelize.org",
  // Cloud-native / misc
  "graphql.org",
  "trpc.io",
  "grpc.io",
  "socket.io/docs",
  "opentelemetry.io",
  "openapi.tools",
];

// ── GitHub path classifier ───────────────────────────────────────────────────
function classifyGithubPath(path: string, scores: Scores) {
  // Active work signals
  if (path.match(/\/pull\/\d+/))          addSignal(scores, "work", "definitive");
  if (path.match(/\/issues\/\d+/))        addSignal(scores, "work", "strong");
  if (path.match(/\/compare\//))          addSignal(scores, "work", "strong");
  if (path.match(/\/actions\/runs\//))    addSignal(scores, "work", "strong");
  if (path.includes("/commit/"))          addSignal(scores, "work", "strong");
  if (path.includes("/releases/"))        addSignal(scores, "work", "medium");
  if (path.includes("/settings"))         addSignal(scores, "work", "medium");
  if (path.includes("/deployments"))      addSignal(scores, "work", "medium");
  // Study / browsing signals
  if (path === "/" || path === "")        addSignal(scores, "study", "weak");
  if (path.includes("/explore"))          addSignal(scores, "study", "medium");
  if (path.includes("/trending"))         addSignal(scores, "study", "medium");
  if (path.includes("/wiki/"))            addSignal(scores, "study", "medium");
  if (path.includes("/blob/") || path.includes("/tree/"))
    addSignal(scores, "study", "weak"); // reading code = study lean
}

// ── YouTube path/title context ───────────────────────────────────────────────
function classifyYouTube(path: string, title: string, scores: Scores) {
  if (!path.startsWith("/watch")) return;
  const isTech = title.match(
    /\b(tutorial|course|lecture|explained|crash course|deep dive|how to|build|setup|configure|deploy|devops|frontend|backend|fullstack|api|docker|kubernetes|aws|react|vue|angular|typescript|python|rust|golang|ci\/cd|testing|refactor)\b/i
  );
  const isEntertainment = title.match(
    /\b(official music video|lyrics|ft\.|feat\.|funny|meme|prank|reaction|vlog|challenge|short film|trailer|season \d|episode \d)\b/i
  );
  if (isTech) addSignal(scores, "study", "strong");
  if (isEntertainment) addSignal(scores, "entertainment", "strong");
  // No title match → stays as entertainment (default for youtube)
}

// ── Main classifier ──────────────────────────────────────────────────────────

export function smartClassifier(url: string, title: string): ClassificationResult {
  const u = url.toLowerCase();
  const t = title.toLowerCase();
  const tags: string[] = [];

  let path = "";
  let hostname = "";
  try {
    const parsed = new URL(u);
    path = parsed.pathname.toLowerCase();
    hostname = parsed.hostname.toLowerCase();
  } catch {
    path = u;
    hostname = u;
  }

  const scores: Scores = { work: 0, study: 0, entertainment: 0 };

  // ── Domain lookups ──────────────────────────────────────────────────────

  for (const d of WORK_DEFINITIVE_DOMAINS) {
    if (hostname.includes(d) || u.includes(d)) { addSignal(scores, "work", "definitive"); break; }
  }
  for (const d of WORK_STRONG_DOMAINS) {
    if (hostname.includes(d) || u.includes(d)) { addSignal(scores, "work", "strong"); break; }
  }
  for (const d of STUDY_STRONG_DOMAINS) {
    if (hostname.includes(d) || u.includes(d)) { addSignal(scores, "study", "strong"); break; }
  }
  for (const d of STUDY_MEDIUM_DOMAINS) {
    if (hostname.includes(d) || u.includes(d)) { addSignal(scores, "study", "medium"); break; }
  }
  for (const d of DOCS_DOMAINS) {
    if (hostname.includes(d) || u.includes(d)) {
      addSignal(scores, "study", "strong");
      tags.push("docs");
      break;
    }
  }

  // ── Entertainment domains ───────────────────────────────────────────────

  if (hostname.includes("netflix.com"))   addSignal(scores, "entertainment", "definitive");
  if (hostname.includes("tiktok.com"))    addSignal(scores, "entertainment", "definitive");
  if (hostname.includes("twitch.tv"))     addSignal(scores, "entertainment", "definitive");
  if (hostname.includes("spotify.com"))   addSignal(scores, "entertainment", "strong");
  if (hostname.includes("reddit.com"))    addSignal(scores, "entertainment", "strong");
  if (hostname.includes("instagram.com")) addSignal(scores, "entertainment", "strong");
  if (hostname.match(/twitter\.com|x\.com/)) addSignal(scores, "entertainment", "strong");
  if (hostname.includes("facebook.com")) addSignal(scores, "entertainment", "strong");
  if (hostname.match(/primevideo|hbomax|hulu|disneyplus/)) addSignal(scores, "entertainment", "definitive");
  if (hostname.includes("youtube.com"))   addSignal(scores, "entertainment", "strong"); // refined by path below

  // ── Special per-domain path logic ──────────────────────────────────────

  if (hostname.includes("github.com") || hostname.includes("gitlab.com")) {
    classifyGithubPath(path, scores);
    tags.push("git");
  }

  if (hostname.includes("youtube.com")) {
    classifyYouTube(path, t, scores);
  }

  // Discord: default to work (most IT teams use it for comms)
  if (hostname.includes("discord.com") || hostname.includes("discord.gg")) {
    addSignal(scores, "work", "medium");
    tags.push("comms");
  }

  // localhost / internal tools — definitive work
  if (hostname === "localhost" || hostname.match(/^127\.\d+\.\d+\.\d+$/) || hostname.match(/^192\.168\./)) {
    addSignal(scores, "work", "definitive");
    tags.push("local");
  }

  // Generic doc/reference paths
  if (path.match(/\/(docs?|documentation|reference|api|guide|manual|spec|wiki)\b/)) {
    addSignal(scores, "study", "medium");
    tags.push("docs");
  }

  // CI/CD paths
  if (path.match(/\/(pipeline|build|run|workflow|action|deploy)\b/)) {
    addSignal(scores, "work", "medium");
    tags.push("devops");
  }

  // ── Title signals ───────────────────────────────────────────────────────

  // Work — PR / issue / sprint workflow
  if (t.match(/\b(pull request|pr #?\d+|merge request)\b/))
    addSignal(scores, "work", "strong");
  if (t.match(/\b(sprint|standup|stand-up|retrospective|backlog|grooming|planning)\b/))
    addSignal(scores, "work", "strong");
  if (t.match(/\b(hotfix|deploy(ment)?|release|incident|post-?mortem|rollback|on-?call)\b/))
    addSignal(scores, "work", "medium");
  if (t.match(/\b(bug|ticket|epic|milestone|roadmap)\b/))
    addSignal(scores, "work", "medium");
  if (t.match(/\b(code review|diff|patch|rebase|cherry-?pick)\b/))
    addSignal(scores, "work", "strong");

  // Work — IT/DevOps operations
  if (t.match(/\b(pipeline|build|ci\/cd|workflow|container|pod|node|cluster|namespace|helm chart)\b/)) {
    addSignal(scores, "work", "medium");
    tags.push("devops");
  }
  if (t.match(/\b(production|staging|env|environment|infra(structure)?|vpc|subnet|firewall)\b/)) {
    addSignal(scores, "work", "medium");
    tags.push("infra");
  }
  if (t.match(/\b(alert|alarm|monitor|metric|trace|log|uptime|latency|throughput)\b/)) {
    addSignal(scores, "work", "medium");
    tags.push("observability");
  }

  // Study — tutorials and learning
  if (t.match(/\b(tutorial|how.?to|getting started|crash course|step.by.step)\b/))
    addSignal(scores, "study", "strong");
  if (t.match(/\b(course|lesson|lecture|module|chapter|workshop|bootcamp)\b/))
    addSignal(scores, "study", "strong");
  if (t.match(/\b(guide|explained?|deep.?dive|introduction to|learn(ing)?|overview|walkthrough)\b/))
    addSignal(scores, "study", "medium");
  if (t.match(/\b(interview|algo(rithm)?|data structure|leet|problem|solution|exercise)\b/))
    addSignal(scores, "study", "medium");
  if (t.match(/\b(cheat.?sheet|reference|docs?|api|documentation|man page)\b/))
    addSignal(scores, "study", "medium");

  // Study — tech topics (often appear in blog/video titles)
  if (t.match(/\b(typescript|javascript|python|rust|golang|java|kotlin|swift|php|ruby|scala|elixir|haskell|c\+\+|c#)\b/))
    addSignal(scores, "study", "weak");
  if (t.match(/\b(react|vue|angular|svelte|nextjs|nuxt|remix|astro|solid)\b/))
    addSignal(scores, "study", "weak");
  if (t.match(/\b(docker|kubernetes|k8s|terraform|ansible|helm|grafana|prometheus|nginx|redis|postgres|mongo)\b/))
    addSignal(scores, "study", "weak");
  if (t.match(/\b(graphql|rest|grpc|websocket|http|api design|microservice|monorepo|serverless|edge function)\b/))
    addSignal(scores, "study", "weak");

  // Entertainment
  if (t.match(/\b(s\d{1,2}e\d{1,2}|season \d|episode \d)\b/))
    addSignal(scores, "entertainment", "strong");
  if (t.match(/\b(official (music )?video|lyrics|ft\.|feat\.)\b/))
    addSignal(scores, "entertainment", "strong");
  if (t.match(/\b(funny|meme|prank|reaction|roast|compilation|vlog|challenge)\b/))
    addSignal(scores, "entertainment", "medium");
  if (t.match(/\b(live stream|gameplay|playthrough|let'?s play|gaming)\b/))
    addSignal(scores, "entertainment", "medium");
  if (t.match(/\b(movie|film|trailer|anime|manga|podcast)\b/))
    addSignal(scores, "entertainment", "medium");

  // ── Reddit sub-classification ───────────────────────────────────────────
  // Tech subreddits lean study, general ones stay entertainment
  if (hostname.includes("reddit.com")) {
    const techSub = path.match(/\/r\/(programming|webdev|devops|kubernetes|docker|aws|node|reactjs|vuejs|angular|python|rust|golang|typescript|frontend|backend|fullstack|cscareerquestions|learnprogramming|sysadmin|netsec|homelab|selfhosted|machinlearning|datascience)/i);
    if (techSub) {
      addSignal(scores, "study", "strong");
      // cancel out the entertainment signal already added
      scores.entertainment = Math.max(0, scores.entertainment - WEIGHTS.strong);
      tags.push("community");
    }
  }

  // ── Winner selection ────────────────────────────────────────────────────

  const maxScore = Math.max(scores.work, scores.study, scores.entertainment);
  let type: ClassificationType = "work"; // default when no signals

  if (maxScore > 0) {
    if (maxScore === scores.work) type = "work";
    else if (maxScore === scores.study) type = "study";
    else type = "entertainment";
  }

  // ── Confidence: margin-based ────────────────────────────────────────────
  const sorted = [scores.work, scores.study, scores.entertainment].sort((a, b) => b - a);
  const margin = sorted[0] - sorted[1];
  const total = sorted[0] + sorted[1] + sorted[2];

  let confidence = 0;
  if (total > 0) {
    const dominance = sorted[0] > 0 ? margin / sorted[0] : 0;
    const strength = Math.min(1, sorted[0] / WEIGHTS.definitive);
    confidence = Math.round(((dominance * 0.6) + (strength * 0.4)) * 100);
  }

  return { type, confidence, tags: tags.length ? tags : undefined };
}

// ── Helpers ──────────────────────────────────────────────────────────────────

export function isProductive(domain: string): boolean {
  if (PRODUCTIVE_SITES.some((s) => domain.includes(s))) return true;
  const result = smartClassifier(`https://${domain}`, "");
  return result.type !== "entertainment";
}

export function isDistracted(domain: string): boolean {
  if (DISTRACTED_SITES.some((s) => domain.includes(s))) return true;
  const result = smartClassifier(`https://${domain}`, "");
  return result.type === "entertainment";
}