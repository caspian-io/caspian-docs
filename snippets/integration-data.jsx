// The kinds of data an app integration can give Caspian, in one order for every integration page.
// A page names what its app gives and shows only those cards: <IntegrationData reads={["accounts", "plan"]} />
// `texts` replaces a card's line where the app gives less than the usual words say: texts={{ accounts: "..." }}
export const IntegrationData = ({ reads = [], writes = [], texts = {} }) => {
  const kinds = [
    { key: "accounts", name: "Accounts", text: "Everyone with an account, by name and email" },
    { key: "guests", name: "Guests", text: "People from outside your company" },
    { key: "roles", name: "Roles", text: "Who is an admin and who is a member" },
    { key: "licenses", name: "Seats", text: "The seat each account uses" },
    { key: "groups", name: "Groups", text: "Teams and who is in them" },
    { key: "resources", name: "Resources", text: "Projects, repos or pages, and who can open them" },
    { key: "last-used", name: "Last used", text: "When each account was last active" },
    { key: "plan", name: "Plan", text: "The plan your company is on" },
    { key: "workspace", name: "Workspace", text: "The workspace that is connected" },
    { key: "service-accounts", name: "Service accounts", text: "Accounts of apps, bots and scripts, not of people" },
    { key: "api-keys", name: "API keys", text: "Each key by name, with its owner, expiry and last use where known. Caspian never sees the key itself" },
    { key: "ai-agents", name: "AI agents", text: "Every AI agent in the app, by name" },
    { key: "people", name: "People", text: "Everyone in your company, with work email and job title" },
    { key: "hires", name: "Hires", text: "Everyone you hired, and for which job" },
    { key: "departments", name: "Departments", text: "The department or team of each person" },
    { key: "managers", name: "Managers", text: "Who each person reports to" },
    { key: "hiring-managers", name: "Hiring managers", text: "Who the hire will work for" },
    { key: "start-dates", name: "Start dates", text: "The first day of each new hire" },
    { key: "last-days", name: "Last days", text: "The last day of each person who leaves" },
    { key: "devices", name: "Devices", text: "Every device with its model, system version and last check-in" },
    { key: "software", name: "Software", text: "The apps installed on each device" },
    { key: "disk-encryption", name: "Disk encryption", text: "Whether the disk of each device is encrypted" },
  ]
  const actionsOf = (kind) => [reads.includes(kind.key) && "READ", writes.includes(kind.key) && "WRITE"].filter(Boolean)
  return (
    <div className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-3 my-6">
      {kinds.filter((kind) => actionsOf(kind).length > 0).map((kind) => (
        <div key={kind.key} className="flex flex-col gap-2 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between gap-2 h-5">
            <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">{kind.name}</span>
            <span className="flex gap-1">
              {actionsOf(kind).map((action) => (
                <span key={action} className="rounded-md bg-gray-100 dark:bg-gray-800 px-2 py-0.5 text-xs font-medium text-gray-900 dark:text-gray-100">{action}</span>
              ))}
            </span>
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">{texts[kind.key] ?? kind.text}</div>
        </div>
      ))}
    </div>
  )
}
