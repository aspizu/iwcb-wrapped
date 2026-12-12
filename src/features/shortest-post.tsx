export function ShortestPost({title}: {title: string}) {
  return (
    <AnimatedHeading>
      Your shortest post was
      <span className="block px-[4cqw] text-[8cqw] wrap-anywhere text-pink-500">{`“${title}”`}</span>
    </AnimatedHeading>
  )
}

import {AnimatedHeading} from "../components/animated-heading"
