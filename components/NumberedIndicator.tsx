"use client";

import React from "react";

interface NumberedIndicatorProps {
  number: number[];
  boxColor?: string;
  textColor?: string;
  boxWidth?: string;
  boxHeight?: string;
  fontSize?: string;
}

export default function NumberedIndicator({
  number,
  boxColor = "#400a0aff",
  textColor = "#00eaff",
  boxWidth = "1.2vi",
  boxHeight = "1.8vi",
  fontSize = ".4vi",
}: NumberedIndicatorProps) {
  return (
    <div style={{ display: "flex", gap: "0.4vi" }}>
      {number.map((num, index) => (
        <div
          key={index}
          style={{
            backgroundColor: boxColor,
            color: textColor,
            width: boxWidth,
            height: boxHeight,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: ".6vi",
            fontWeight: "bold",
            borderRadius: "0.15vi",
            position: "relative",
            top: "0vh",
          }}
        >
          {num}
        </div>
      ))}
    </div>
  );
}
