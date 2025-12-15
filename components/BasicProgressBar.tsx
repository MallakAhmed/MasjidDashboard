import React, { useEffect, useRef, useState } from "react"

interface ProgressBarProps {
  value: number
  width?: string
  height?: string
  fill_color?: string
  gradient_middle_color?: string
  gradient_end_color?: string
  gradient_angle?: string
  empty_color?: string
  border_radius?: string
  max_value?: number
  duration?: number
  showArrow?: boolean
  showPercentage?: boolean
}

export const AnimatedProgressBar: React.FC<ProgressBarProps> = ({
  value,
  width = "8vi",
  height = "1vi",
  fill_color = "#4ade80",
  gradient_middle_color = "#06b6d4",
  gradient_end_color = "#4169e1",
  gradient_angle = "90deg",
  empty_color = "#001536ff",
  border_radius = ".2vi",
  max_value = 100,
  duration = 3000,
  showArrow = false,
  showPercentage = true,
}) => {
  const [animatedValue, setAnimatedValue] = useState(0)
  const startTime = useRef<number | null>(null)

  const fillValue = (animatedValue / max_value) * 100

  const animate = (timestamp: number) => {
    if (!startTime.current) startTime.current = timestamp
    const elapsed = timestamp - startTime.current
    const progress = Math.min(elapsed / duration, 1)
    setAnimatedValue(progress * value)

    if (progress < 1) {
      requestAnimationFrame(animate)
    }
  }

  useEffect(() => {
    startTime.current = null
    requestAnimationFrame(animate)
  }, [value])

  return (
    <div
      className="relative border border-cyan-400/60 shadow-[0_0_8px_rgba(34,211,238,0.15)]"
      style={{
        width,
        height,
        backgroundColor: empty_color,
        borderRadius: border_radius,
      }}
    >
      {/* Progress Fill */}
      <div
        className="h-full transition-all"
        style={{
          width: `${fillValue}%`,
          background: `linear-gradient(${gradient_angle}, ${fill_color}, ${gradient_middle_color}, ${gradient_end_color})`,
          borderRadius: border_radius,
        }}
      />

      {/* Arrow Indicator */}
      {showArrow && (
        <>
          <div
            className="absolute arrow"
            style={{
              left: `${fillValue}%`,
              bottom: "-.8vh",
              transform: "translateX(-50%)",
            }}
          />
          {showPercentage && (
            <div
              className="absolute text-[.35vi]"
              style={{
                left: `calc(${(fillValue / max_value) * 100}% + 0.3vi)`,
                bottom: "-1.3vh",
                transform: "translateX(0)",
                color: "#a1a1a1",
              }}
            >
              {Math.round((fillValue / max_value) * 100)}%
            </div>
          )}
        </>
      )}
    </div>
  )
}
