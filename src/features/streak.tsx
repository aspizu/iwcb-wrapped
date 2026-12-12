export function Streak({count}: {count: number}) {
  return (
    <AnimatedHeading>
      Your longest streak was
      <span className="block text-[32cqw] leading-none text-orange-500">
        <AnimatedNumber value={count} />
      </span>
      {count === 1 ? "post. 🔥" : "consecutive posts. 🔥"}
    </AnimatedHeading>
  )
}

import {AnimatedHeading} from "../components/animated-heading"
import {AnimatedNumber} from "../components/animated-number"
