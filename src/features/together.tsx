let total = Object.values(authors).reduce(
  (sum, author) => sum + author.total_word_count,
  0,
)
let millions = Math.floor(total / 10_000) / 100
let wordsPerTweet = 50

export function Together() {
  return (
    <AnimatedHeading>
      Together we wrote
      <span className="block text-[15cqw] text-green-400">{millions} million</span>
      words this year.
      <span className="mt-[8cqw] block text-[6cqw]">
        That's around <AnimatedNumber value={Math.round(total / wordsPerTweet)} />{" "}
        tweets.
      </span>
    </AnimatedHeading>
  )
}

import {authors} from "../../stats/stats.json"
import {AnimatedHeading} from "../components/animated-heading"
import {AnimatedNumber} from "../components/animated-number"
