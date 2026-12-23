// The apps of one category on the integrations overview: logo, name, and the app's page when it has one.
// An app that does not work in Caspian yet has `soon: true`: it shows as Coming soon and links nowhere.
// <AppGrid apps={[{ name: "Zoom", logo: "zoom/logo.png", page: "zoom" }, { name: "Box", logo: "box/logo.png", soon: true }]} />
export const AppGrid = ({ apps = [] }) => (
  <div className="not-prose grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 my-4">
    {apps.map((app) => {
      const linked = app.page && !app.soon
      const Tile = linked ? "a" : "div"
      return (
        <Tile
          key={app.name}
          {...(linked ? { href: `/integrations/${app.page}` } : {})}
          className={`flex items-center gap-3 rounded-xl border border-gray-200 dark:border-gray-700 px-3 py-2 min-h-14 no-underline ${linked ? "hover:border-gray-400 dark:hover:border-gray-500" : ""}`}
        >
          <span className="flex h-7 w-7 flex-none items-center justify-center overflow-hidden rounded-md bg-white">
            <img src={`/images/${app.logo}`} alt="" loading="lazy" className="h-full w-full object-contain m-0" />
          </span>
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block text-sm font-medium text-gray-900 dark:text-gray-100">{app.name}</span>
            {app.soon && <span className="block text-xs text-gray-500 dark:text-gray-400">Coming soon</span>}
          </span>
        </Tile>
      )
    })}
  </div>
)
