import { ComponentProps, ParentProps } from "solid-js"

export type TimelineStatus = "idle" | "running" | "success" | "error" | "warning"

export interface TimelineIndicatorProps {
  status?: TimelineStatus
  showLine?: boolean
  class?: string
  classList?: ComponentProps<"div">["classList"]
}

/**
 * Timeline Indicator - Claude Code style
 * 
 * Displays a status dot with optional vertical line connector.
 * Used in session messages to show progress/status.
 */
export function TimelineIndicator(props: ParentProps<TimelineIndicatorProps>) {
  const status = () => props.status ?? "idle"
  const showLine = () => props.showLine ?? true

  return (
    <div
      data-component="timeline-indicator"
      data-status={status()}
      data-show-line={showLine()}
      classList={{
        ...(props.classList ?? {}),
        [props.class ?? ""]: !!props.class,
      }}
    >
      <div data-slot="timeline-dot" />
      {showLine() && <div data-slot="timeline-line" />}
      {props.children && (
        <div data-slot="timeline-content">
          {props.children}
        </div>
      )}
    </div>
  )
}

/**
 * Timeline Container - wraps messages with timeline structure
 */
export function TimelineContainer(props: ParentProps<{
  class?: string
  classList?: ComponentProps<"div">["classList"]
}>) {
  return (
    <div
      data-component="timeline-container"
      classList={{
        ...(props.classList ?? {}),
        [props.class ?? ""]: !!props.class,
      }}
    >
      {props.children}
    </div>
  )
}
