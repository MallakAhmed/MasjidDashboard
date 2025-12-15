"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  value?: number;
  color_cover_1?: string;
  color_cover_2?: string;
  color_cover_3?: string;
  color_fill_1?: string;
  color_fill_2?: string;
  height?: string;
  width?: string;
  growth_top?: boolean;
  percentageDisplay?: "none" | "inline" | "above" | "inside";
  textColor?: string;
  fontSize?: string;
  borderColorClass?: string;
  borderShadowClass?: string;
}

export default function CylinderProgressBar({
  value = 75,
  color_cover_1 = "#55f",
  color_cover_2 = "#0f0",
  color_cover_3 = "#fff3",
  color_fill_1 = "#55fa",
  color_fill_2 = "#55f2",
  width = "2.5vi",
  height = "8vi",
  growth_top = false,
  percentageDisplay = "none",
  textColor = "#ffffff",
  fontSize = "0.45vi",
  borderColorClass = "border-cyan-400/20",
  borderShadowClass = "shadow-[0_0_8px_rgba(34,211,238,0.15)]",
}: Props) {
  const [animatedValue, setAnimatedValue] = useState(growth_top ? 100 : 0);
  const startTimeRef = useRef<number | null>(null);
  const duration = 11000;

  useEffect(() => {
    const animate = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);

      if (growth_top) {
        setAnimatedValue(progress * value);
      } else {
        setAnimatedValue(100 - progress * value);
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [value, growth_top]);

  const cylinderStyle: React.CSSProperties = {
    width,
    height,
    borderRadius: "100% / 8%",
    background: `
      radial-gradient(50% 4% at 50% 4%, ${color_cover_1} 99.99%, transparent 0),
      radial-gradient(50% 4% at 50% ${animatedValue}%, ${color_cover_2} 99.99%, transparent 0),
      radial-gradient(50% 4% at 50% 96%, ${color_cover_3} 99.99%, transparent 0),
      linear-gradient(${color_fill_1} ${animatedValue}%, ${color_fill_2} 0%)
    `,
    position: "relative",
    overflow: "hidden",
  };

  return (
    <div
      className={`flex ${
        percentageDisplay === "above"
          ? "flex-col items-center"
          : percentageDisplay === "inline"
          ? "flex-row items-center gap-[0.5vi]"
          : "relative"
      }`}
      style={{ height: percentageDisplay === "inside" ? height : "auto" }}
    >
      {percentageDisplay === "above" && (
        <span style={{ color: textColor, fontSize }}>{Math.round(value)}%</span>
      )}

      <div style={cylinderStyle} className={`border ${borderColorClass} ${borderShadowClass}`}>
        <div
          style={{
            position: "absolute",
            bottom: `${animatedValue}%`,
            left: 0,
            top: 18,
            width: "100%",
            height: "1vi",
            background: `url("data:image/svg+xml;utf8,
              <svg width='100%' height='100%' viewBox='0 0 120 20' xmlns='http://www.w3.org/2000/svg'>
                <path d='M0 10 Q 30 0, 60 10 T 120 10 V20 H0 Z' fill='%23ffffff33'/>
              </svg>") repeat-x`,
            backgroundSize: "200% 100%",
            animation: "fillWave 2s linear infinite",
            zIndex: 2,
            pointerEvents: "none",
          }}
        />

        {percentageDisplay === "inside" && (
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              color: textColor,
              fontSize,
              fontWeight: "bold",
              pointerEvents: "none",
            }}
          >
            {Math.round(value)}%
          </div>
        )}
      </div>

      {percentageDisplay === "inline" && (
        <span style={{ color: textColor, fontSize }}>{Math.round(value)}%</span>
      )}
    </div>
  );
}
