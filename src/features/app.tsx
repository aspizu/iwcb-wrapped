let sites = Object.entries(authors)
  .map(([feed, stats]) => ({url: new URL(feed), stats}))
  .sort((a, b) => a.url.host.localeCompare(b.url.host))
  .map(({url, stats}, i, all) => {
    let duplicate =
      url.host === all[i - 1]?.url.host || url.host === all[i + 1]?.url.host
    let label = duplicate ? url.host + url.pathname + url.search : url.host
    return {feed: url.href, label, stats}
  })

type Site = (typeof sites)[number]

function App() {
  let [site, setSite] = useState<Site>()
  let [started, setStarted] = useState(false)
  let content = (
    <SitePicker site={site} onSelect={setSite} onStart={() => setStarted(true)} />
  )

  if (started && site) {
    content = <Story stats={site.stats} onBack={() => setStarted(false)} />
  }

  return (
    <main className="grid place-items-center bg-neutral-200">
      <article className="@container relative grid aspect-9/16 w-[min(100vw,56.25dvh)] items-center bg-white text-neutral-900 shadow-2xl shadow-black/10">
        {content}
      </article>
    </main>
  )
}

function SitePicker({
  site,
  onSelect,
  onStart,
}: {
  site: Site | undefined
  onSelect: (site: Site | undefined) => void
  onStart: () => void
}) {
  return (
    <div className="grid gap-[5cqw] px-[8cqw] text-center text-[5cqw] font-bold">
      <label className="grid min-w-0 gap-2">
        Choose your website
        <span className="relative min-w-0">
          <Globe
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-neutral-500"
          />
          <select
            required
            className="w-full cursor-pointer appearance-none truncate rounded-2xl border border-neutral-200 bg-neutral-50 px-12 py-4 text-[max(1rem,4cqw)] font-medium transition-colors invalid:text-neutral-500 hover:border-neutral-400 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
            value={site?.feed ?? ""}
            onChange={(event) =>
              onSelect(sites.find(({feed}) => feed === event.target.value))
            }
          >
            <option value="" disabled>
              Select a website
            </option>
            {sites.map(({feed, label}) => (
              <option key={feed} value={feed}>
                {label}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2"
          />
        </span>
      </label>
      <button
        className="action-button justify-self-center px-8 py-3 disabled:cursor-not-allowed disabled:opacity-40"
        disabled={!site}
        onClick={onStart}
      >
        Start
      </button>
    </div>
  )
}

export {App}

import {ChevronDown, Globe} from "lucide-react"
import {useState} from "react"

import {authors} from "../../stats/stats.json"
import {Story} from "./story"
