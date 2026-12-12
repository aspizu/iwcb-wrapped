export function BusiestMonth({month}: {month: string}) {
  return (
    <AnimatedHeading>
      You published the most in
      <span className="block text-[15cqw] text-violet-600">
        {month.charAt(0).toUpperCase() + month.slice(1)}
      </span>
    </AnimatedHeading>
  )
}

import {AnimatedHeading} from "../components/animated-heading"
