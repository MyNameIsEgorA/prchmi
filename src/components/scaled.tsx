import type { ReactNode } from "react"
import { cn } from "../lib/cn"

export function Scaled({
  scale,
  naturalWidth,
  naturalHeight,
  children,
  className,
}: {
  scale: number
  naturalWidth: number
  naturalHeight: number
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn("relative shrink-0 overflow-hidden", className)}
      style={{ width: naturalWidth * scale, height: naturalHeight * scale }}
    >
      <div
        style={{
          width: naturalWidth,
          height: naturalHeight,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        {children}
      </div>
    </div>
  )
}
