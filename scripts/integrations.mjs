#!/usr/bin/env node
// Every integration page (integrations/<key>.mdx) shows by itself: in the list of the Integrations overview, in the hidden
// menu group that keeps it in the docs search, sitemap and llms.txt, and in the number of live integrations.
//
//   node scripts/integrations.mjs           writes; a rerun changes nothing
//   node scripts/integrations.mjs --check   exits 1 when somebody forgot to run it (the pull request check)
//
// All it reads is the page itself: `sidebarTitle` (the name), `category` (one of CATEGORIES), <AppLogo src> (the logo) and
// `comingSoon: true` (customers cannot connect it yet: in the list without a link, not counted). A page with Mintlify's own
// `hidden: true` stays out of every search; use it only for a coming-soon app.
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..")

/** The headings of the list, in order, with the words for the count. */
const CATEGORIES = {
  "AI": "AI",
  "Work and collaboration": "work and collaboration",
  "Sales, support and finance": "sales, support and finance",
  "Developer tools": "developer tools",
  "Data and monitoring": "data and monitoring",
  "Security": "security",
  "HR": "HR",
  "Identity providers": "identity providers",
  "Devices": "device management",
}

/** Apps we are building that have no page yet. Give one a page and its line here goes. */
const WITHOUT_PAGE = [
  { name: "Amplitude", category: "Data and monitoring", logo: "/images/amplitude/logo.png" },
  { name: "Fireflies", category: "AI", logo: "/images/fireflies/logo.png" },
  { name: "Gong", category: "Sales, support and finance", logo: "/images/gong/logo.png" },
].map((app) => ({ ...app, comingSoon: true }))

/** A line under a heading. */
const NOTES = { "Identity providers": "One of these gives Caspian your people. See [Connect your identity provider](/getting-started/connect-identity-provider)." }

const read = (file) => readFileSync(path.join(ROOT, file), "utf8")
const problems = []

const apps = readdirSync(path.join(ROOT, "integrations")).filter((file) => file.endsWith(".mdx") && file !== "overview.mdx").map((file) => {
  const key = file.slice(0, -".mdx".length)
  const source = read(`integrations/${file}`)
  const head = /^---\n([\s\S]*?)\n---\n/.exec(source)?.[1] ?? ""
  const field = (name) => new RegExp(`^${name}:\\s*"?(.*?)"?\\s*$`, "m").exec(head)?.[1]
  return {
    key, name: field("sidebarTitle"), category: field("category"), logo: /<AppLogo src="([^"]+)"/.exec(source)?.[1],
    comingSoon: field("comingSoon") === "true", hidden: field("hidden") === "true",
  }
})
for (const app of apps) {
  const page = `integrations/${app.key}.mdx`
  if (!app.name) problems.push(`${page}: no sidebarTitle, the name of the app`)
  if (!(app.category in CATEGORIES)) problems.push(`${page}: category must be one of ${Object.keys(CATEGORIES).join(" | ")}`)
  if (!app.logo) problems.push(`${page}: no <AppLogo src="/images/${app.key}/logo.png" /> at the end`)
  else if (!existsSync(path.join(ROOT, app.logo))) problems.push(`${page}: ${app.logo} does not exist`)
  if (app.hidden && !app.comingSoon) problems.push(`${page}: hidden: true keeps a page customers need out of the search; remove it`)
}
for (const { name } of WITHOUT_PAGE) if (apps.some((app) => app.name === name)) problems.push(`${name} has a page now: remove it from WITHOUT_PAGE in scripts/integrations.mjs`)
if (problems.length) fail(problems)

const order = new Intl.Collator("en", { sensitivity: "base", numeric: true }).compare
const listed = [...apps, ...WITHOUT_PAGE].sort((a, b) => order(a.name, b.name))
const live = listed.filter((app) => !app.comingSoon)
const inCategory = (list, category) => list.filter((app) => app.category === category)

/** What the search field matches (snippets/integration-search.jsx): a part of the name, the start of the key ("Claude" also
 * answers to "anthropic"), or a word for everything under a heading. */
const plain = (text) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "")
const words = ({ name, key = "" }) => `data-app="${plain(name)}"${key && plain(key) !== plain(name) ? ` data-key="${plain(key)}"` : ""}`
const ALSO = { "AI": "ai", "HR": "hr hris", "Identity providers": "idp sso directory", "Devices": "mdm devices" }
const tile = (app) => {
  const inside = `<img src="${app.logo}" alt="" loading="lazy" noZoom /><span>${app.name}${app.comingSoon ? "<small>Coming soon</small>" : ""}</span>`
  return app.comingSoon ? `<div ${words(app)}>${inside}</div>` : `<a ${words(app)} href="/integrations/${app.key}">${inside}</a>`
}
const line = (app) => app.comingSoon ? `- ${app.name} (coming soon)` : `- [${app.name}](/integrations/${app.key})`

const counts = Object.entries(CATEGORIES).map(([category, noun]) => `${inCategory(live, category).length} ${noun}`)
const list = `<Visibility for="agents">

Caspian has ${live.length} live integrations: ${counts.slice(0, -1).join(", ")} and ${counts.at(-1)}. Apps marked coming soon are not counted.

</Visibility>

${Object.keys(CATEGORIES).map((category) => `<div className="app-category"${ALSO[category] ? ` data-also="${ALSO[category]}"` : ""}>

## ${category}
${NOTES[category] ? `\n${NOTES[category]}\n` : ""}
<Visibility for="humans">

<div className="app-list not-prose">
${inCategory(listed, category).map((app) => `  ${tile(app)}`).join("\n")}
</div>

</Visibility>

<Visibility for="agents">

${inCategory(listed, category).map(line).join("\n")}

</Visibility>

</div>`).join("\n\n")}
`

const PAGES = /("hidden": true,\s*"searchable": true,\s*"pages": \[)[^\]]*(\])/
const count = (text) => text.replace(/\b\d+ live integrations/g, `${live.length} live integrations`)
const config = read("docs.json")
if (!PAGES.test(config)) fail(['docs.json: the Integrations group with "hidden": true and "searchable": true is gone; without it no integration page is in the docs search'])
const pages = [...apps].sort((a, b) => (a.key < b.key ? -1 : 1)).map((app) => `          "integrations/${app.key}"`).join(",\n")
const wanted = {
  "snippets/integration-list.mdx": list,
  "docs.json": count(config.replace(PAGES, (_, before, after) => `${before}\n${pages}\n        ${after}`)),
  "integrations/overview.mdx": count(read("integrations/overview.mdx")),
}
const stale = Object.keys(wanted).filter((file) => !existsSync(path.join(ROOT, file)) || read(file) !== wanted[file])
if (process.argv.includes("--check")) {
  if (stale.length) fail([`${stale.join(", ")}: not up to date. Run: node scripts/integrations.mjs`])
} else {
  for (const file of stale) writeFileSync(path.join(ROOT, file), wanted[file])
}
console.log(`${live.length} live, ${listed.length - live.length} coming soon; ${process.argv.includes("--check") ? "all up to date" : `wrote ${stale.join(", ") || "nothing"}`}`)

function fail(lines) {
  console.error(lines.join("\n"))
  process.exit(1)
}
