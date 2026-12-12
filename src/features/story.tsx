export function Story({
  stats,
  onBack,
}: {
  stats: (typeof authors)[keyof typeof authors]
  onBack: () => void
}) {
  let [index, setIndex] = useState(0)
  let [run, setRun] = useState(0)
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
    <PublishingDates key="dates" first={stats.first_post_at} />,
    <Together key="together" />,
  ]
  let last = index === pages.length - 1
  let progress = index / (pages.length - 1)
  let Forward = last ? RotateCcw : ArrowRight

  function _advance() {
    if (last) {
      setRun(run + 1)
    }
    setIndex(last ? 0 : index + 1)
  }

  let button =
    "action-button pointer-events-auto grid size-12 place-items-center shadow-lg"

  return (
    <>
      <div
        role="progressbar"
        aria-label="Story progress"
        aria-valuenow={progress * 100}
        aria-valuetext={`Page ${index + 1} of ${pages.length}`}
        className="pointer-events-none absolute inset-x-0 top-0 h-[0.6cqw] overflow-hidden bg-neutral-300"
      >
        <div
          key={run}
          className="h-full origin-left bg-neutral-900 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out"
          style={{transform: `scaleX(${progress})`}}
        />
      </div>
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
          onClick={_advance}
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
import {PublishingDates} from "./publishing-dates"
import {ShortestPost} from "./shortest-post"
import {Streak} from "./streak"
import {Together} from "./together"
import {Words} from "./words"
