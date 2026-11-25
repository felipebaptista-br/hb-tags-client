"use client"

import React, { useEffect, useRef, useState } from "react"
import { cn } from "cn"

export default function Reveal({
  children,
  className,
  delayClassName,
  once = true,
}: {
  children: React.ReactNode
  className?: string
  delayClassName?: string
  once?: boolean
}): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduceMotion(media.matches)
    const onChange = (): void => setReduceMotion(media.matches)
    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
  }, [])

  useEffect(() => {
    if (reduceMotion) {
      setVisible(true)
      return
    }
    const node = ref.current
    if (!node) {
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true)
          if (once) {
            observer.disconnect()
          }
        } else if (!once) {
          setVisible(false)
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [once, reduceMotion])

  return (
    <div
      ref={ref}
      className={cn(
        !reduceMotion && !visible && "opacity-0",
        !reduceMotion &&
          visible &&
          "animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-700",
        delayClassName,
        className,
      )}
    >
      {children}
    </div>
  )
}
