export function AnimatedHeading({children, className}: ComponentProps<"h1">) {
  let index = 0

  function _animate(content: ReactNode) {
    let words = typeof content === "string" ? content.split(" ") : [content]
    return words.map((word, i) => {
      let order = index++
      return (
        <Fragment key={order}>
          {i > 0 && " "}
          <span
            className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:fill-mode-both inline-block motion-safe:duration-500 motion-safe:ease-out"
            style={{animationDelay: `${order * 80}ms`}}
          >
            {word}
          </span>
        </Fragment>
      )
    })
  }

  return (
    <h1 className={className}>
      {Children.map(children, (child) =>
        isValidElement<ComponentProps<"span">>(child) && child.type === "span"
          ? cloneElement(child, {}, _animate(child.props.children))
          : _animate(child),
      )}
    </h1>
  )
}

import {Children, cloneElement, Fragment, isValidElement} from "react"
import type {ComponentProps, ReactNode} from "react"
