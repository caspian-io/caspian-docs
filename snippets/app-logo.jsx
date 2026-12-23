// The app's logo before the page title. Mintlify draws the title from the frontmatter, so the logo is added to it with
// CSS; the rule goes when the reader leaves the page. Put it last on the page: on top it adds space under the title. Use the logo the Integrations screen shows:
// <AppLogo src="/images/notion/logo.png" />
export const AppLogo = ({ src }) => (
  <style>{`
    #page-title { display: flex; align-items: center; gap: 0.75rem; }
    #page-title::before { content: ""; flex: none; width: 2.25rem; height: 2.25rem; background: url("${src}") center / contain no-repeat; border-radius: 0.5rem; }
  `}</style>
)
