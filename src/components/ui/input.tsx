import * as React from "react"

import { cn } from "@/lib/utils"
import { GlassInput } from "@/components/liquid-glass/glass-input"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

// Input kinds that are not a line of text keep the plain element.
const PLAIN_TYPES = new Set(["file", "checkbox", "radio", "hidden", "range", "color"])

/**
 * Text fields are the Liquid Glass kit's GlassInput (WebGL2 glass, a plain
 * field without it). Same props as before: `value`, `onChange`, `type`,
 * `placeholder` and the rest go to the native input; `className` sizes the
 * field.
 */
const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, value, defaultValue, size: _htmlSize, onChange, ...props }, ref) => {
    const inner = React.useRef<HTMLInputElement | null>(null)
    const setRef = (el: HTMLInputElement | null) => {
      inner.current = el
      if (typeof ref === "function") ref(el)
      else if (ref) ref.current = el
    }
    if (type && PLAIN_TYPES.has(type)) {
      return (
        <input
          type={type}
          className={cn(
            "flex h-10 w-full rounded-xl border border-input bg-background/60 px-3.5 py-2 text-sm file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:cursor-not-allowed disabled:opacity-50",
            className
          )}
          value={value}
          defaultValue={defaultValue}
          onChange={onChange}
          ref={ref}
          {...props}
        />
      )
    }
    return (
      <GlassInput
        ref={setRef}
        // The kit reports changes through onValueChange; hand the caller the
        // same `e.target.value` shape as a native onChange.
        onValueChange={
          onChange
            ? () => {
                const el = inner.current
                if (el) onChange({ target: el, currentTarget: el } as React.ChangeEvent<HTMLInputElement>)
              }
            : undefined
        }
        type={type}
        clearable={false}
        className={cn("w-full", className)}
        value={value === undefined ? undefined : String(value)}
        defaultValue={defaultValue === undefined ? undefined : String(defaultValue)}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
