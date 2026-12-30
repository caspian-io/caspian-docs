// The search field of the Integrations overview. The list under it is plain page content (snippets/integration-list.mdx), so
// search engines and readers without JavaScript have it; this field only hides what does not match, with CSS.
export const IntegrationSearch = () => {
  const [query, setQuery] = useState("")
  const words = query.toLowerCase().split(/\s+/).map((word) => word.replace(/[^\p{L}\p{N}]+/gu, "")).filter(Boolean)
  const match = `[data-app]${words.map((word) => `:is([data-app*="${word}"], [data-key^="${word}"], [data-also~="${word}"] *)`).join("")}`
  const found = words.length === 0 || document.querySelector(match) !== null
  return (
    <>
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={(event) => { if (event.key === "Enter" && words.length) document.querySelector(`a${match}`)?.click() }}
        placeholder="Search integrations"
        aria-label="Search integrations"
        autoComplete="off"
        spellCheck={false}
        className="app-search"
      />
      {words.length > 0 && (
        <style>{`
          [data-app]:not(${match}), .app-category:not(:has(${match})) { display: none; }
          #table-of-contents { visibility: hidden; }
        `}</style>
      )}
      <div role="status">
        {!found && (
          <p>No integration found. To ask for one, open <strong>Integrations</strong> in Caspian and choose <strong>Request an Integration</strong> at the end of the list.</p>
        )}
      </div>
    </>
  )
}
