import { ComponentProps, Match, Switch } from "solid-js"

export type SpinnerVariant = "claude" | "grid"

export interface SpinnerProps {
  class?: string
  classList?: ComponentProps<"div">["classList"]
  variant?: SpinnerVariant
  size?: "small" | "medium" | "large"
}

// Claude Code style - circular border spinner
function ClaudeSpinner(props: SpinnerProps) {
  const sizeClass = () => {
    switch (props.size) {
      case "small":
        return "spinner-small"
      case "large":
        return "spinner-large"
      default:
        return "spinner-medium"
    }
  }

  return (
    <div
      data-component="spinner"
      data-variant="claude"
      classList={{
        ...(props.classList ?? {}),
        [props.class ?? ""]: !!props.class,
        [sizeClass()]: true,
      }}
    >
      <div data-slot="spinner-circle" />
    </div>
  )
}

// Original OpenCode style - grid pulse spinner
function GridSpinner(props: SpinnerProps) {
  const outerIndices = new Set([0, 1, 2, 3, 4, 7, 8, 11, 12, 13, 14, 15])
  const squares = Array.from({ length: 16 }, (_, i) => ({
    id: i,
    x: (i % 4) * 4,
    y: Math.floor(i / 4) * 4,
    delay: Math.random() * 1.5,
    duration: 1 + Math.random() * 1,
    outer: outerIndices.has(i),
  }))

  return (
    <svg
      viewBox="0 0 15 15"
      data-component="spinner"
      data-variant="grid"
      classList={{
        ...(props.classList ?? {}),
        [props.class ?? ""]: !!props.class,
      }}
      fill="currentColor"
    >
      {squares.map((square) => (
        <rect
          x={square.x}
          y={square.y}
          width="3"
          height="3"
          rx="1"
          style={{
            animation: `${square.outer ? "pulse-opacity-dim" : "pulse-opacity"} ${square.duration}s ease-in-out infinite`,
            "animation-delay": `${square.delay}s`,
          }}
        />
      ))}
    </svg>
  )
}

export function Spinner(props: SpinnerProps) {
  // Default to claude variant for Claude Code style
  const variant = () => props.variant ?? "claude"

  return (
    <Switch>
      <Match when={variant() === "claude"}>
        <ClaudeSpinner {...props} />
      </Match>
      <Match when={variant() === "grid"}>
        <GridSpinner {...props} />
      </Match>
    </Switch>
  )
}
