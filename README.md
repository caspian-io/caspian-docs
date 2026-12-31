# Caspian help center

Source of https://docs.getcaspian.io, built with [Mintlify](https://mintlify.com). Every push to `main` deploys through Mintlify's GitHub app.

Preview locally: `npx mint dev`. Check links: `npx mint broken-links`.

Write only what is true in the product today. Screenshots use demo data only.

## Integration pages

`integrations/<key>.mdx` is one page per app. They are not in the left menu: readers find them with the search field on the Integrations overview, the docs search and search engines. To add one:

1. Write the page. Its frontmatter needs `sidebarTitle` (the name of the app) and `category` (a heading of the overview). Add `comingSoon: true` while customers cannot connect the app, and say so on the page. A page that is not ready to be found also gets `hidden: true`.
2. Run `node scripts/integrations.mjs`. It writes the list on the overview (`snippets/integration-list.mdx`), the hidden Integrations group in `docs.json` and the number of live integrations. Never edit those by hand.

The pull request check **Integrations** (`--check`) fails when step 2 was forgotten. The hidden group must keep `"searchable": true`: without it no integration page is in the docs search, the sitemap or the search of the Caspian chat. The link back above each title is the breadcrumb to the group's `root`.

An app page ends with `<AppLogo src="/images/<app>/logo.png" />`. Never delete or rename an image that is online: a page somebody still has open, or that a cache still serves, keeps asking for it and shows an empty space. Add the new file next to it.
