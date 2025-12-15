"use client";
import { AnimatedSection } from "@/components/AnimatedSection";

export function CarbonFootPrint() {
  const totalValue = 39;
  const data = [
    { name: "Musalla", kg: "9 kg", percentage: "25%", dotColor: "#D4A84B" },
    { name: "Halls", kg: "14kg", percentage: "35%", dotColor: "#9CA3AF" },
    { name: "Parking", kg: "16kg", percentage: "40%", dotColor: "#FCD34D" },
  ];

  // Calculate segment positions
  const circumference = 2 * Math.PI * 44;
  const musallaPercent = 25;
  const hallsPercent = 35;
  const parkingPercent = 40;
  
  const musallaDash = (musallaPercent / 100) * circumference;
  const hallsDash = (hallsPercent / 100) * circumference;
  const parkingDash = (parkingPercent / 100) * circumference;
  const totalDash = circumference;

  return (
    <AnimatedSection animation="fade-in-up" delay={200}>
      <div 
        className=" rounded-[0.5vw] px-[0.5vw] py-[0.2vh] w-[17.3vw] relative right-[12vw] top-[1.2vh]"
        style={{
          background: "linear-gradient(to top, rgba(40,45,55,0.6) 0%, rgba(25,30,38,0.7) 40%, transparent 100%)",
          border: "1px solid rgba(80,90,100,0.2)",
          height: "16.5vh",
        }}
      >
        {/* Header with underline */}
        <div className="mb-[0.3vh]">
          <h2 className="text-[0.63vi] font-[400] tracking-[.04vi] text-[#E9E9EA] mb-[0.2vh]">Carbon Foot Print</h2>
          <div 
            className="h-[2px] w-[50%]"
           
          />
        </div>

        {/* Content Container */}
        <div className="flex items-center gap-[1vw] h-[calc(100%-2.5vh)]">
          {/* Donut Chart */}
          <div className="relative w-[7vw] h-[6vw] flex-shrink-0">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {/* Outer ring background (gray track) */}
              <circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                stroke="rgba(80,80,80,0.3)"
                strokeWidth="6"
              />
              
              {/* Musalla segment (orange) - top, 25% */}
              <circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                stroke="#D4A84B"
                strokeWidth="6"
                strokeDasharray={`${musallaDash} ${totalDash}`}
                strokeDashoffset="0"
                transform="rotate(-90 50 50)"
                strokeLinecap="round"
              />
              
              {/* Halls segment (light grey/silver) - right side, 35% */}
              <circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                stroke="#9CA3AF"
                strokeWidth="6"
                strokeDasharray={`${hallsDash} ${totalDash}`}
                strokeDashoffset={-musallaDash}
                transform="rotate(-90 50 50)"
                strokeLinecap="round"
              />
              
              {/* Parking segment (yellow/light gold) - bottom, 40% */}
              <circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                stroke="#FCD34D"
                strokeWidth="6"
                strokeDasharray={`${parkingDash} ${totalDash}`}
                strokeDashoffset={-(musallaDash + hallsDash)}
                transform="rotate(-90 50 50)"
                strokeLinecap="round"
              />
              
              {/* Inner circle with subtle blue glow */}
              <circle
                cx="50"
                cy="50"
                r="32"
                fill="rgba(30, 58, 95, 0.3)"
              />
              
              {/* Center dark circle */}
              <circle
                cx="50"
                cy="50"
                r="28"
                fill="rgba(13, 13, 26, 0.8)"
              />
            </svg>
            
            {/* Center value */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[1vi] font-semibold text-white">{totalValue}</span>
            </div>
          </div>

          {/* Legend */}
          <div className="flex flex-col gap-[0.4vh] flex-1">
            {data.map((item, index) => (
              <div key={index}>
                <div className="flex items-center gap-[0.5vw]">
                  <div 
                    className="w-[0.4vw] h-[0.4vw] rounded-full flex-shrink-0"
                    style={{ background: item.dotColor }}
                  />
                  <span className="text-[0.5vi] text-[#E9E9EA]">{item.name}</span>
                  <span className="text-[0.5vi] text-[#D4A84B] ml-auto">{item.kg}</span>
                  <span className="text-[0.5vi] text-[#E9E9EA]">{item.percentage}</span>
                </div>
                {index < data.length - 1 && (
                  <div 
                    className="h-[1px] w-full my-[0.3vh]"
                    style={{
                      background: "rgba(80,90,100,0.2)",
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
