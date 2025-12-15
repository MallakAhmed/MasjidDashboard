import React from "react";

export function SectionWrapper({ title, children, className = "", icon, headerWidth, iconSrc, iconWidth, iconHeight , iconTop, iconGap, titleClassName = "", style, headerAlign = "left", contentAlign = false }: { title: string; children: any; className?: string; icon?: any; headerWidth?: string; iconSrc?: string; iconWidth?: string; iconHeight?: string; iconTop?: string; iconGap?: string; titleClassName?: string; style?: React.CSSProperties; headerAlign?: "left" | "right"; contentAlign?: boolean }) {
  const width = headerWidth || "19vw";
  
  return (
    <div className={`py-[.5vh] h-full flex flex-col ${headerAlign === "right" ? "items-end" : ""} ${className}`} style={{ ...style, overflow: "visible" }}>
      {/* Header with image background */}
      <div
        className={`flex items-center py-[0.3vh] mb-[.3vh]`}
        style={{
          backgroundImage: "url('/bg-masjidheader.png')",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          width: width,
          height: "3.3vh",
          marginLeft: headerAlign === "right" ? "auto" : "-.3vw",
          marginRight: headerAlign === "right" ? "-.3vw" : undefined,
        }}
      >
        {/* Optional icon circle like in your image */}
        <div className="ml-[.7vw] mr-[.3vw]" style={{ width: iconWidth || ".8vw", height: iconHeight || ".6vh" , marginTop: iconTop || "0.7vh" }} >
          {icon ?? (
            <img
              src={iconSrc || "/header-icon2.png"}
              alt=""
            />
          )}
        </div>

        <div className={`  text-[0.63vi] font-[400] tracking-[.04vi] text-[#E9E9EA] mt-[0vh] ${titleClassName}`} style={{ marginLeft: iconGap || ".3vw" }}>
          {title}
        </div>
      </div>

      {/* Children content */}
      <div 
        className="flex-1"
        style={contentAlign ? { 
          width: width,
          marginLeft: headerAlign === "right" ? "auto" : undefined,
          marginRight: headerAlign === "right" ? "-.3vw" : undefined,
          overflow: "visible",
        } : { overflow: "visible" }}
      >
        {children}
      </div>
    </div>
  );
}
