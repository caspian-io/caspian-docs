// Every kind of data an app integration can give Caspian, the same list on every integration page.
// A page only names what its app gives: <IntegrationData reads={["accounts", "plan"]} />
export const IntegrationData = ({ reads = [], writes = [] }) => {
  const kinds = [
    { key: "accounts", icon: "users", name: "Accounts", text: "Everyone with an account, by name and email" },
    { key: "guests", icon: "user-plus", name: "Guests", text: "People from outside your company" },
    { key: "roles", icon: "shield", name: "Roles", text: "Who is an admin and who is a member" },
    { key: "licenses", icon: "ticket", name: "Licenses", text: "The seat each account uses" },
    { key: "groups", icon: "layer-group", name: "Groups", text: "Teams and who is in them" },
    { key: "resources", icon: "folder", name: "Resources", text: "Projects, repos or pages, and who can open them" },
    { key: "last-used", icon: "clock", name: "Last used", text: "When each account was last active" },
    { key: "plan", icon: "credit-card", name: "Plan", text: "The plan your company is on" },
    { key: "workspace", icon: "building", name: "Workspace", text: "The workspace that is connected" },
  ]
  return (
    <div className="not-prose grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 my-6">
      {kinds.map((kind) => {
        const actions = [reads.includes(kind.key) && "READ", writes.includes(kind.key) && "WRITE"].filter(Boolean)
        const on = actions.length > 0
        return (
          <div
            key={kind.key}
            className={
              on
                ? "flex flex-col gap-2 rounded-xl border border-gray-200 dark:border-gray-700 p-4"
                : "flex flex-col gap-2 rounded-xl border border-dashed border-gray-200 dark:border-gray-800 p-4"
            }
          >
            <div className="flex items-center justify-between h-5">
              <span className={on ? "" : "opacity-40"}><Icon icon={kind.icon} size={18} /></span>
              {on ? (
                <span className="flex gap-1">
                  {actions.map((action) => (
                    <span key={action} className="rounded-md bg-gray-100 dark:bg-gray-800 px-2 py-0.5 text-xs font-medium text-gray-900 dark:text-gray-100">{action}</span>
                  ))}
                </span>
              ) : (
                <span className="text-xs text-gray-500 dark:text-gray-400">Not available</span>
              )}
            </div>
            <div className={on ? "text-sm font-semibold text-gray-900 dark:text-gray-100" : "text-sm font-semibold text-gray-500 dark:text-gray-400"}>{kind.name}</div>
            <div className={on ? "text-sm text-gray-600 dark:text-gray-400" : "text-sm text-gray-500 dark:text-gray-400"}>{kind.text}</div>
          </div>
        )
      })}
    </div>
  )
}
