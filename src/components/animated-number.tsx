let formatter = new Intl.NumberFormat("en-US")
let digits = "0123456789"

export function AnimatedNumber({value}: {value: number}) {
  let text = formatter.format(value)

  return (
    <>
      <span className="sr-only">{text}</span>
      <span
        key={text}
        aria-hidden="true"
        className="inline-flex align-top tabular-nums"
      >
        {Array.from(text, (char, index) => {
          if (!digits.includes(char)) {
            return char
          }

          let steps = Number(char) || 10
          return (
            <span key={text.length - index} className="h-lh overflow-hidden">
              <span
                className="flex flex-col motion-safe:animate-[roll-digit_800ms_cubic-bezier(0.2,0.7,0.3,1)_both]"
                style={{
                  animationDelay: `${index * 60}ms`,
                  transform: `translateY(-${steps}lh)`,
                }}
              >
                {Array.from((digits + "0").slice(0, steps + 1), (digit, row) => (
                  <span key={`${row}-${digit}`}>{digit}</span>
                ))}
              </span>
            </span>
          )
        })}
      </span>
    </>
  )
}
