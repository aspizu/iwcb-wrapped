export function Words({count}: {count: number}) {
  return (
    <AnimatedHeading>
      You wrote
      <span className="block text-[22cqw] text-green-400">
        <AnimatedNumber value={count} />
      </span>
      words this year. ✍️
    </AnimatedHeading>
  )
}

import {AnimatedHeading} from "../components/animated-heading"
import {AnimatedNumber} from "../components/animated-number"
