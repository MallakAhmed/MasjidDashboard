"use client";
import { SectionWrapper } from "@/components/SectionWrapper";
import { AnimatedSection } from "@/components/AnimatedSection";
import CylinderProgressBar from "@/components/CylinderProgressBar";

export function WaterFire() {
  const waterTankLevel = 75;
  const fireTankLevel = 54;
  const waterTankHeight = 5.2;
  const fireTankHeight = 3.4;
  const waterPressure = 2.1;
  const waterFlow = 215;
  const pumpRunning = 5;
  const pumpStopping = 12;

  return (
    <AnimatedSection animation="fade-in-left" delay={100}>
      <SectionWrapper
        title="Water and Fire Tank Levels"
        iconSrc="/square.jpg"
        iconWidth="0.6vi"
        iconHeight="0.45vh"
        iconTop="-1vh"
        titleClassName="!mt-[-.3vh]"
      >
        <div className="space-y-[.5vh]">
          <div className="flex flex-col">
            <div className="flex items-center mt-[-5vh]">
              <AnimatedSection animation="fade-in-scale" delay={300}>
                <div className="flex items-start mt-[5vh] ml-[.3vw] gap-[1vw]">
                  {/* Left: Water and Fire Tanks Container */}
                  <div 
                    className="flex gap-[1.5vw] rounded-[0.5vw] px-[1vw] py-[2vh] mt-[1.3vh]"
                    style={{
                      background: "transparent",
                      border: "1px solid #795A11",
                    }}
                  >
                    {/* Water Tank */}
                    <div className="flex flex-col items-center gap-[0.5vh]">
                      <div className="text-[#E9E9EA] text-data font-semibold">
                        Water Tank
                      </div>

                      <div className="relative">
                        <CylinderProgressBar
                          value={waterTankLevel}
                          percentageDisplay="inside"
                          textColor="#ffffff"
                          fontSize="0.6vi"
                          width="2.5vw"
                          height="12vh"
                          color_cover_1="#5CC8C826"
                          color_cover_2="#5CC8C8"
                          color_cover_3="#5CC8C826"
                          color_fill_1="#5CC8C81A"
                          color_fill_2="#22D3EE"
                          borderColorClass="border-cyan-400/20"
                        />
                      </div>

                      <div className="text-[#E9E9EA] text-data">
                        {waterTankHeight} m
                      </div>
                    </div>

                    {/* Fire Tank */}
                    <div className="flex flex-col items-center gap-[0.5vh]">
                      <div className="text-[#E9E9EA] text-data font-semibold">
                        Fire Tank
                      </div>

                      <div className="relative">
                        <CylinderProgressBar
                          value={fireTankLevel}
                          percentageDisplay="inside"
                          textColor="#ffffff"
                          fontSize="0.6vi"
                          width="2.5vw"
                          height="12vh"
                          color_cover_1="#69A5FA26"
                          color_cover_2="#69A5FA"
                          color_cover_3="#69A5FA26"
                          color_fill_1="#69A5FA1A"
                          color_fill_2="#4A9DFB"
                          borderColorClass="border-cyan-400/20"
                        />
                      </div>

                      <div className="text-[#E9E9EA] text-data">
                        {fireTankHeight}m
                      </div>
                    </div>
                  </div>

                  {/* Right: Info Boxes */}
                  <div className="flex flex-col gap-[0.8vh]">
                    {/* Water Pressure & Flow Container */}
                    <div 
                      className="flex flex-col gap-[0.5vh] rounded-[0.4vw] px-[0.5vw] py-[0.5vh] w-[11vw] mt-[4vh] relative top-[-2.5vh]"
                      style={{
                        background: "transparent",
                        border: "1px solid #795A11",
                      }}
                    >
                      {/* Water Pressure */}
                      <div className="flex flex-col gap-[0.3vh] ">
                        <div className="flex items-center gap-[0.5vw]">
                          <img
                            src="/pressure.png"
                            alt="Water Pressure"
                            className="w-[1vw] h-[1vw] object-contain flex-shrink-0"
                          />
                          <span className="text-[#E9E9EA] text-data font-medium whitespace-nowrap">
                            Water Pressure
                          </span>
                        </div>
                        <div className="flex justify-end">
                          <span
                            className="text-[0.5vi] text-[#D4A84B] rounded-full px-[0.7vw] py-[0.1vh] whitespace-nowrap flex-shrink-0 relative top-[-.5vh]"
                            style={{background: "rgba(120,120,130,0.10)"}}
                          >
                            {waterPressure} bar
                          </span>
                        </div>
                      </div>

                      {/* Water Flow */}
                      <div className="flex flex-col gap-[0.3vh] ">
                        <div className="flex items-center gap-[0.5vw]">
                          <img
                            src="/flow.png"
                            alt="Water Flow"
                            className="w-[1vw] h-[1vw] object-contain flex-shrink-0"
                          />
                          <span className="text-[#E9E9EA] text-data font-medium whitespace-nowrap">
                            Water Flow
                          </span>
                        </div>
                        <div className="flex justify-end">
                          <span
                            className="text-[0.5vi] text-[#D4A84B] rounded-full px-[0.7vw] py-[0.1vh] whitespace-nowrap flex-shrink-0 relative top-[-.5vh]"
                            style={{background: "rgba(120,120,130,0.10)"}}
                          >
                            {waterFlow} l/m
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Pump Running & Stopping */}
                    <div 
                      className="flex items-center justify-between gap-[0.7vw] rounded-[0.4vw] px-[0.5vw] py-[0.5vh] w-[11vw] relative top-[-.8vh] "
                      style={{
                        background: "transparent",
                        border: "1px solid #795A11",
                      }}
                    >
                      {/* Pump Running */}
                      <div className="flex flex-col items-center gap-[0.5vh]">
                        <span className="text-[#E9E9EA] text-data font-bold">
                          Pump Running
                        </span>
                        <div 
                          className="w-[2.2vw] h-[2.2vw] rounded-full flex items-center justify-center"
                          style={{
                            background: `conic-gradient(#5CC8C8 ${(pumpRunning / 20) * 360}deg, rgba(120,125,135,0.5) 0deg)`,
                            padding: "3px",
                          }}
                        >
                          <div 
                            className="w-full h-full rounded-full flex items-center justify-center"
                            style={{
                              background: "radial-gradient(circle at center, #1a3a5c 0%, #0d1f33 100%)",
                            }}
                          >
                            <span className="text-[#D4A853] text-[0.8vi] font-bold">
                              {pumpRunning}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Pump Stopping */}
                      <div className="flex flex-col items-center gap-[0.5vh]">
                        <span className="text-[#E9E9EA] text-data font-bold">
                          Pump Stopping
                        </span>
                        <div 
                          className="w-[2.2vw] h-[2.2vw] rounded-full flex items-center justify-center"
                          style={{
                            background: `conic-gradient(#4ADE80 ${(pumpStopping / 20) * 360}deg, rgba(120,125,135,0.5) 0deg)`,
                            padding: "3px",
                          }}
                        >
                          <div 
                            className="w-full h-full rounded-full flex items-center justify-center"
                            style={{
                              background: "radial-gradient(circle at center, #1a3a5c 0%, #0d1f33 100%)",
                            }}
                          >
                            <span className="text-[#D4A853] text-[0.8vi] font-bold">
                              {pumpStopping}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </AnimatedSection>
  );
}
