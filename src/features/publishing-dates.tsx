let date = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  timeZone: "UTC",
})

export function PublishingDates({first}: {first: string}) {
  let start = date.format(new Date(first))

  return (
    <AnimatedHeading>
      You first published on
      <span className="block text-[12cqw] text-violet-600">{start}</span>
      this year.
    </AnimatedHeading>
  )
}

import {AnimatedHeading} from "../components/animated-heading"
