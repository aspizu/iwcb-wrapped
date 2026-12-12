export function Story({
  stats,
  onBack,
}: {
  stats: (typeof authors)[keyof typeof authors]
  onBack: () => void
}) {
  let [index, setIndex] = useState(0)
  let busiest = Object.entries(stats.months).sort(
    (a, b) => b[1].post_count - a[1].post_count,
  )[0]
  let pages = [
    <Cover key="cover" />,
    <Posts key="posts" count={stats.total_post_count} />,
    <Words key="words" count={stats.total_word_count} />,
    <LongestPost key="longest" title={stats.longest_post.title} />,
    <ShortestPost key="shortest" title={stats.shortest_post.title} />,
    <BusiestMonth key="month" month={busiest?.[0] ?? ""} />,
    <Streak key="streak" count={stats.longest_streak} />,
  ]
  let last = index === pages.length - 1
  let Forward = last ? RotateCcw : ArrowRight
  let button =
    "action-button pointer-events-auto grid size-12 place-items-center shadow-lg"

  return (
    <>
      <nav
        aria-label="Jump to page"
        className="absolute inset-x-2 top-0 flex gap-[1.5cqw]"
      >
        {pages.map((Page, i) => (
          <button
            key={Page.key}
            aria-label={`Page ${i + 1} of ${pages.length}`}
            aria-current={i === index ? "page" : undefined}
            className="flex h-5 flex-1 cursor-pointer items-center text-neutral-100 hover:text-neutral-200"
            onClick={() => setIndex(i)}
          >
            <span className="h-[1.2cqw] w-full overflow-hidden rounded-full bg-current">
              <span
                data-filled={i <= index}
                className="block h-full -translate-x-full rounded-full bg-neutral-400 data-[filled=true]:translate-x-0 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:starting:data-[filled=true]:-translate-x-full"
              />
            </span>
          </button>
        ))}
      </nav>
      <div
        aria-live="polite"
        className="text-center text-[9cqw] leading-tight font-bold"
      >
        {pages[index]}
      </div>
      <nav
        aria-label="Pages"
        className="pointer-events-none absolute inset-x-4 bottom-4 flex justify-between"
      >
        <button
          aria-label="Previous page"
          className={button}
          onClick={index === 0 ? onBack : () => setIndex(index - 1)}
        >
          <ArrowLeft aria-hidden="true" />
        </button>
        <button
          aria-label={last ? "Restart" : "Next page"}
          className={button}
          onClick={() => setIndex(last ? 0 : index + 1)}
        >
          <Forward aria-hidden="true" />
        </button>
      </nav>
    </>
  )
}

import {ArrowLeft, ArrowRight, RotateCcw} from "lucide-react"
import {useState} from "react"

import type {authors} from "../../stats/stats.json"
import {BusiestMonth} from "./busiest-month"
import {Cover} from "./cover"
import {LongestPost} from "./longest-post"
import {Posts} from "./posts"
import {ShortestPost} from "./shortest-post"
import {Streak} from "./streak"
import {Words} from "./words"
