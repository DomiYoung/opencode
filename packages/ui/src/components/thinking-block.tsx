import { createSignal, createEffect, onCleanup, Show, ParentProps, ComponentProps } from "solid-js"
import { Collapsible } from "./collapsible"
import { Icon } from "./icon"
import { Markdown } from "./markdown"

export interface ThinkingBlockProps {
  text: string
  isThinking?: boolean
  startTime?: number
  cacheKey?: string
  class?: string
  classList?: ComponentProps<"div">["classList"]
}

/**
 * ThinkingBlock - Claude Code style thinking display
 * 
 * Features:
 * - Collapsible container
 * - "Thought for Xs" duration display
 * - Blinking indicator when thinking
 * - Italic styling for content
 */
export function ThinkingBlock(props: ThinkingBlockProps) {
  const [isOpen, setIsOpen] = createSignal(true)
  const [duration, setDuration] = createSignal(0)
  
  // Track thinking duration
  createEffect(() => {
    if (!props.isThinking) return
    
    const startTime = props.startTime ?? Date.now()
    
    const updateDuration = () => {
      const elapsed = Math.floor((Date.now() - startTime) / 1000)
      setDuration(elapsed)
    }
    
    updateDuration()
    const timer = setInterval(updateDuration, 1000)
    
    onCleanup(() => clearInterval(timer))
  })

  // When thinking completes, keep final duration
  createEffect(() => {
    if (!props.isThinking && props.startTime) {
      const elapsed = Math.floor((Date.now() - props.startTime) / 1000)
      setDuration(elapsed)
    }
  })

  const durationText = () => {
    const secs = duration()
    if (secs < 1) return ""
    if (secs === 1) return "1 sec"
    if (secs < 60) return `${secs} secs`
    const mins = Math.floor(secs / 60)
    const remainingSecs = secs % 60
    if (mins === 1) return remainingSecs > 0 ? `1 min ${remainingSecs} secs` : "1 min"
    return remainingSecs > 0 ? `${mins} mins ${remainingSecs} secs` : `${mins} mins`
  }

  const triggerText = () => {
    if (props.isThinking) {
      return duration() > 0 ? `Thinking · ${durationText()}` : "Thinking..."
    }
    return duration() > 0 ? `Thought for ${durationText()}` : "Thought"
  }

  return (
    <div
      data-component="thinking-block"
      data-thinking={props.isThinking}
      classList={{
        ...(props.classList ?? {}),
        [props.class ?? ""]: !!props.class,
      }}
    >
      <Collapsible open={isOpen()} onOpenChange={setIsOpen} variant="ghost">
        <Collapsible.Trigger>
          <div data-slot="thinking-trigger">
            <div data-slot="thinking-indicator" data-active={props.isThinking} />
            <span data-slot="thinking-label">{triggerText()}</span>
            <Collapsible.Arrow />
          </div>
        </Collapsible.Trigger>
        <Collapsible.Content>
          <div data-slot="thinking-content">
            <Show when={props.text}>
              <Markdown text={props.text} cacheKey={props.cacheKey} />
            </Show>
          </div>
        </Collapsible.Content>
      </Collapsible>
    </div>
  )
}

/**
 * Simple thinking indicator dot with animation
 */
export function ThinkingIndicator(props: { active?: boolean }) {
  return (
    <div 
      data-component="thinking-indicator-dot"
      data-active={props.active}
    />
  )
}
