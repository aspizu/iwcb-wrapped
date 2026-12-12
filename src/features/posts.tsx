export function Posts({count}: {count: number}) {
  return (
    <AnimatedHeading>
      You syndicated
      <span className="block text-[25cqw] text-blue-500">
        <AnimatedNumber value={count} />
      </span>
      {count === 1 ? "post this year." : "posts this year."}
    </AnimatedHeading>
  )
}

import {AnimatedHeading} from "../components/animated-heading"
import {AnimatedNumber} from "../components/animated-number"
