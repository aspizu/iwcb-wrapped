export function LongestPost({title}: {title: string}) {
  return (
    <AnimatedHeading>
      Your longest post was
      <span className="block px-[4cqw] text-[8cqw] wrap-anywhere text-yellow-500">{`“${title}”`}</span>
    </AnimatedHeading>
  )
}

import {AnimatedHeading} from "../components/animated-heading"
