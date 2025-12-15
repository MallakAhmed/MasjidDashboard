"use client";
import { useState, useEffect } from "react";

interface Tick {
  value: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  textX: number;
  textY: number;
}

interface GaugeMeterProps {
  value: number;
  max: number;
  scaleMax?: number;
  height?: string;
  width?: string;
  strokeWidth?: string;
  unit?: string;
  showValue?: boolean;
  rotate?: number;
  tickValues?: number[];
  arcDashed?: boolean | string;
  tickFontSize?: string;
  colors?: {
    gradientStart?: string;
    gradientMiddle?: string;
    gradientEnd?: string;
    arcStroke?: string;
    tickStroke?: string;
    needleStroke?: string;
    needleCenterFill?: string;
    tickTextFill?: string;
    backgroundCircleFill?: string;
    valueTextFill?: string;
    overflowNeedleStroke?: string;
  };
}

export default function GaugeMeter({
  value,
  max,
  scaleMax,
  height = "11.2vh",
  width = "10vw",
  strokeWidth = ".8vw",
  colors = {},
  rotate = 0,
  showValue = false,
  unit = "",
  tickValues,
  arcDashed = false,
  tickFontSize = "1vi",
}: GaugeMeterProps) {
  const [animationValue, setAnimationValue] = useState(0);
  const [ticks, setTicks] = useState<Tick[]>([]);

  const {
    gradientStart = "#26c9fc",
    gradientMiddle = "#486cd7",
    gradientEnd = "#00008b",
    arcStroke = "#ccc",
    tickStroke = "#fff",
    needleStroke = "#8A9394",
    needleCenterFill = "#000",
    tickTextFill = "#fff",
    backgroundCircleFill = "#333",
    valueTextFill = "#00ffcc",
    overflowNeedleStroke = "#ff3333",
  } = colors;

  const effectiveMax = scaleMax ?? (tickValues ? Math.max(...tickValues) : max);
  const isOverflow = animationValue > effectiveMax;

  const cappedValue = Math.min(animationValue, effectiveMax);
  const angle = (cappedValue / effectiveMax) * 180 - 180;
  const needleX = 150 + 85 * Math.cos((angle * Math.PI) / 180);
  const needleY = 150 + 85 * Math.sin((angle * Math.PI) / 180);

  useEffect(() => {
    const values = tickValues ?? [0, max / 4, max / 2, (3 * max) / 4, max];
    const angleStep = 180 / (values.length - 1);
    const newTicks: Tick[] = values.map((val, index) => {
      const a = index * angleStep - 180;
      // Add more space for 7500 (index 3) and 10000 (last index)
      let textDistance = 145;
      if (index === 3) {
        textDistance = 160; // 7500 - more space
      } else if (index === values.length - 1) {
        textDistance = 180; // 10000 - more space
      }
      return {
        value: `${val}`,
        x1: 150 + 110 * Math.cos((a * Math.PI) / 180),
        y1: 150 + 110 * Math.sin((a * Math.PI) / 180),
        x2: 150 + 120 * Math.cos((a * Math.PI) / 180),
        y2: 150 + 120 * Math.sin((a * Math.PI) / 180),
        textX: 150 + textDistance * Math.cos((a * Math.PI) / 180),
        textY: 150 + textDistance * Math.sin((a * Math.PI) / 180),
      };
    });
    setTicks(newTicks);
  }, [tickValues, max]);

  useEffect(() => {
    const duration = 500;
    const frameRate = 20;
    const steps = duration / frameRate;
    const stepValue = (value - animationValue) / steps;
    let current = 0;
    const interval = setInterval(() => {
      if (current >= steps) {
        clearInterval(interval);
        setAnimationValue(value);
      } else {
        setAnimationValue((prev) => prev + stepValue);
        current++;
      }
    }, frameRate);
    return () => clearInterval(interval);
  }, [value]);

  return (
    <div className="gauge-container flex flex-col justify-center items-center">
      <svg
        width={width}
        height={height}
        viewBox="-20 -10 350 200"
        style={{ transform: `rotate(${rotate}deg)` }}
      >
        <defs>
          <linearGradient id="gaugeGradient" x1="0%" y1="100%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={gradientStart} />
            <stop offset="80%" stopColor={gradientMiddle} />
            <stop offset="100%" stopColor={gradientEnd} />
          </linearGradient>
        </defs>

        {/* Main Arc */}
        <path
          d="M30,150 A120,120 0 0,1 270,150"
          stroke="url(#gaugeGradient)"
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={
            arcDashed
              ? typeof arcDashed === "string"
                ? arcDashed
                : "4 4"
              : undefined
          }
        />
        <path
          d="M140,150 A10,10 0 0,1 160,150"
          stroke={arcStroke}
          strokeWidth="3"
          fill="none"
        />

        {/* Tick Marks */}
        {ticks.map((tick) => (
          <g key={tick.value}>
            <line
              x1={tick.x1}
              y1={tick.y1}
              x2={tick.x2}
              y2={tick.y2}
              stroke={tickStroke}
              strokeWidth="0.3vi"
            />
            <text
              x={tick.textX}
              y={tick.textY}
              dx="-22"
              dy="-.8vh"
              fill={tickTextFill}
              fontSize={tickFontSize}
              textAnchor="middle"
              dominantBaseline="middle"
              className="select-none font-medium"
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              {tick.value}
            </text>
          </g>
        ))}

        {/* Needle */}
        <circle cx="150" cy="150" r="10" fill={backgroundCircleFill} />
        <path
          d="M60,150 A90,90 0 0,1 240,150"
          stroke="#EFF9F6"
          strokeWidth=".2vi"
          fill="none"
        />
        <line
          x1="150"
          y1="150"
          x2={needleX}
          y2={needleY}
          stroke={isOverflow ? overflowNeedleStroke : needleStroke}
          strokeWidth="0.3vi"
        />
        <circle cx="150" cy="150" r="10" fill={needleCenterFill} />
      </svg>

      {showValue && (
        <div
          className="text-value text-[1.2vi] font-bold"
          style={{
            color: isOverflow ? overflowNeedleStroke : valueTextFill,
          }}
        >
          {animationValue.toFixed(2)} {unit}
        </div>
      )}
    </div>
  );
}
