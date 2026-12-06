import { useEffect, useRef, useState } from "react"

export function useFitScale(naturalWidth: number, naturalHeight: number, padding = 48) {
  const ref = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.72)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const update = () => {
      const rect = node.getBoundingClientRect()
      const availableWidth = Math.max(rect.width - padding, 240)
      const availableHeight = Math.max(rect.height - padding, 240)
      setScale(Math.min(availableWidth / naturalWidth, availableHeight / naturalHeight, 1.15))
    }

    update()
    const observer = new ResizeObserver(update)
    observer.observe(node)
    window.addEventListener("resize", update)
    return () => {
      observer.disconnect()
      window.removeEventListener("resize", update)
    }
  }, [naturalWidth, naturalHeight, padding])

  return { ref, scale }
}
