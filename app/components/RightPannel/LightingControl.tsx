"use client";
import { SectionWrapper } from "@/components/SectionWrapper";
import { AnimatedSection } from "@/components/AnimatedSection";
import { useState } from "react";
import { FaCar } from "react-icons/fa";
import { IoTimerOutline } from "react-icons/io5";
import { MdTimerOff } from "react-icons/md";

export function LightingControl() {
  const [turnOn, setTurnOn] = useState(true);
  const [brightness, setBrightness] = useState(20);
  const motionBrightness = 60;
  const turnOnTime = "17:00:00";
  const turnOffTime = "5:00:00";

  return (
    <AnimatedSection animation="fade-in-right" delay={200}>
      <div className="mt-[0.5vh]">
        <SectionWrapper
          title="Lighting Control"
          iconSrc="/square.jpg"
          iconWidth="0.6vi"
          iconHeight="0.45vh"
          iconTop="-1vh"
          titleClassName="!mt-[-.3vh]"
          headerAlign="right"
          contentAlign={true}
        >
          <div className="px-[.5vw] py-[0.3vh] flex flex-col relative" style={{ top: "2.8vh", minHeight: "fit-content" }}>
            {/* Main Container with golden border */}
            <div
              className="rounded-[0.5vw] px-[0.8vw] py-[0.8vh] flex flex-col"
              style={{
                background: "linear-gradient(to top, rgba(40,45,55,0.6) 0%, rgba(25,30,38,0.7) 40%, transparent 100%)",
                border: "1px solid rgba(80,90,100,0.2)",
                minHeight: "16vh",
              }}
            >
              {/* Top Section - Street Light Control */}
              <div className="mb-[0.8vh] flex-shrink-0">
                <div className="flex">
                  {/* Street Light */}
                  <div className="flex-1">
                    {/* Title with underline */}
                    <div className="text-[0.5vi] text-[#E9E9EA] mb-[0.6vh] pb-[0.2vh] border-b border-gray-500/50 w-fit">
                      Street Light
                    </div>
                    <div className="flex items-center gap-[0.8vw]">
                      <span className="text-[0.5vi] text-[#E9E9EA]">Turn on</span>
                      {/* Toggle Switch */}
                      <div
                        className={`w-[2.5vw] h-[1.2vh] rounded-full cursor-pointer relative transition-all duration-300`}
                        style={{
                          background: turnOn ? "#4B5563" : "#4B5563",
                        }}
                        onClick={() => setTurnOn(!turnOn)}
                      >
                        <div
                          className={`absolute top-1/2 -translate-y-1/2 w-[0.9vh] h-[0.9vh] rounded-full bg-cyan-400 shadow-md transition-all duration-300 ${
                            turnOn ? "right-[0.1vw]" : "left-[0.1vw]"
                          }`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Setpoint Lux */}
                  <div className="flex-1">
                    {/* Title with underline */}
                    <div className="text-[0.5vi] text-[#E9E9EA] mb-[0.6vh] pb-[0.2vh] border-b border-gray-500/50 w-fit">
                      Setpoint Lux
                    </div>
                    <div className="flex items-center gap-[0.8vw]">
                      <span className="text-[0.5vi] text-[#E9E9EA]">Brightness</span>
                      {/* Value with arrows */}
                      <div 
                        className="flex items-center rounded-[0.2vw] px-[0.5vw] py-[0.2vh]"
                        style={{
                          background: "rgba(55, 65, 81, 0.6)",
                          border: "1px solid rgba(100,100,90,0.3)",
                        }}
                      >
                        <span className="text-[0.5vi] text-white mr-[0.3vw]">
                          {brightness}%
                        </span>
                        <div className="flex flex-col gap-[0.05vh]">
                          <button
                            onClick={() =>
                              setBrightness(Math.min(100, brightness + 10))
                            }
                            className="text-white text-[0.35vi] hover:text-cyan-400 leading-none"
                          >
                            ▲
                          </button>
                          <button
                            onClick={() =>
                              setBrightness(Math.max(0, brightness - 10))
                            }
                            className="text-white text-[0.35vi] hover:text-cyan-400 leading-none"
                          >
                            ▼
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Horizontal Separator */}
              <div className="w-full h-[1px] bg-gray-500/50 mb-[0.8vh] flex-shrink-0"></div>

              {/* Bottom Section - Motion Sensor & Set Timer */}
              <div className="flex flex-1 min-h-0">
                {/* Motion Sensor */}
                <div className="flex-1 flex flex-col">
                  {/* Title with underline */}
                  <div className="text-[0.5vi] text-[#E9E9EA] mb-[0.5vh] pb-[0.2vh] border-b border-gray-500/50 w-fit flex-shrink-0">
                    Motion Sensor
                  </div>
                  <div className="flex flex-col items-center gap-[0.3vh] flex-1 justify-center">
                    {/* Car Icon with signal waves */}
                    <div className="mb-[0.3vh] relative">
                      <FaCar className="text-[1.8vi] text-[#E9E9EA]" />
                      {/* Signal waves - simple representation */}
                      <div className="absolute -top-[0.3vh] -right-[0.5vw] flex gap-[0.1vw]">
                        <div className="w-[0.15vw] h-[0.3vh] bg-cyan-400/60 rounded-full"></div>
                        <div className="w-[0.2vw] h-[0.4vh] bg-cyan-400/60 rounded-full"></div>
                        <div className="w-[0.15vw] h-[0.3vh] bg-cyan-400/60 rounded-full"></div>
                      </div>
                    </div>
                    <div className="flex items-center gap-[0.5vw]">
                      <span className="text-[0.5vi] text-[#9CA3AF]">
                        Brightness
                      </span>
                      <span className="text-[0.5vi] text-[#D4A84B] font-semibold">
                        {motionBrightness}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Set Timer */}
                <div className="flex-1 flex flex-col">
                  {/* Title with underline */}
                  <div className="text-[0.5vi] text-[#E9E9EA] mb-[0.5vh] pb-[0.2vh] border-b border-gray-500/50 w-fit flex-shrink-0">
                    Set Timer
                  </div>
                  <div className="flex flex-col gap-[0.5vh] flex-1 justify-center">
                    {/* Turn On Timer */}
                    <div className="flex items-center gap-[0.5vw]">
                      <IoTimerOutline className="text-[0.8vi] text-[#E9E9EA]" />
                      <span className="text-[0.5vi] text-white relative right-[.3vh]">{turnOnTime}</span>
                      <span className="text-[0.5vi] text-green-400 font-semibold">
                        Turn on
                      </span>
                    </div>
                    {/* Turn Off Timer */}
                    <div className="flex items-center gap-[0.5vw]">
                      <div className="relative">
                        <IoTimerOutline className="text-[0.8vi] text-[#E9E9EA]" />
                        <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
                          <span className="text-[0.6vi] text-red-500">×</span>
                        </div>
                      </div>
                      <span className="text-[0.5vi] text-white">{turnOffTime}</span>
                      <span className="text-[0.5vi] text-red-400 font-semibold relative right-[-.5vh]">
                        Turn Off
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SectionWrapper>
      </div>
    </AnimatedSection>
  );
}
