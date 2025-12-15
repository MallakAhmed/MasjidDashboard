"use client";
import { SectionWrapper } from "@/components/SectionWrapper";
import { AnimatedSection } from "@/components/AnimatedSection";
import { BsDoorOpen } from "react-icons/bs";
import { GiGate } from "react-icons/gi";
import { FaLightbulb } from "react-icons/fa";
import { MdOutlineCameraOutdoor } from "react-icons/md";

export function SecuritySystem() {
  const doorCount = 9;
  const gatesCount = 3;
  const publicLightCount = 12;
  const cctvCount = 10;

  return (
    <AnimatedSection animation="fade-in-right" delay={300}>
      <div className=" relative top-[5vh]">
        <SectionWrapper
          title="Security System"
          iconSrc="/square.jpg"
          iconWidth="0.6vi"
          iconHeight="0.45vh"
          iconTop="-1vh"
          titleClassName="!mt-[-.3vh]"
          headerAlign="right"
          contentAlign={true}
        >
          <div className="px-[.5vw] py-[0.3vh]">
            {/* Icons Row */}
            <div className="flex justify-between items-center mb-[0.8vh] relative right-[1.5vw]">
              {/* Door */}
              <div className="flex flex-col items-center gap-[0.2vh] relative right-[-2vw]">
                <BsDoorOpen className="text-[1.5vi] text-[#E9E9EA]" />
                <div className="flex items-center gap-[0.3vw]">
                  <span className="text-[0.5vi] text-[#E9E9EA]">Door</span>
                  <span className="text-[0.5vi] text-[#D4A84B] font-semibold">{doorCount}</span>
                </div>
              </div>

              {/* Gates */}
              <div className="flex flex-col items-center gap-[0.2vh] relative right-[-2vw]">
                <GiGate className="text-[1.5vi] text-[#E9E9EA]" />
                <div className="flex items-center gap-[0.3vw]">
                  <span className="text-[0.5vi] text-[#E9E9EA]">Gates</span>
                  <span className="text-[0.5vi] text-[#D4A84B] font-semibold">{gatesCount}</span>
                </div>
              </div>

              {/* Public Light */}
              <div className="flex flex-col items-center gap-[0.2vh] relative right-[-2vw]">
                <FaLightbulb className="text-[1.5vi] text-[#D4A84B]" />
                <div className="flex items-center gap-[0.3vw]">
                  <span className="text-[0.5vi] text-[#E9E9EA]">Public light</span>
                  <span className="text-[0.5vi] text-[#D4A84B] font-semibold">{publicLightCount}</span>
                </div>
              </div>

              {/* CCTV */}
              <div 
                className="flex flex-col items-center gap-[0.2vh] px-[0.6vw] py-[0.3vh] rounded-[0.3vw] relative right-[-1vw]"
                
              >
                <MdOutlineCameraOutdoor className="text-[1.5vi] text-[#E9E9EA]" />
                <div className="flex items-center gap-[0.3vw]">
                  <span className="text-[0.5vi] text-[#E9E9EA]">CCTV</span>
                  <span className="text-[0.5vi] text-[#D4A84B] font-semibold">{cctvCount}</span>
                </div>
              </div>
            </div>

            {/* CCTV Videos Row */}
            <div className="flex gap-[0.5vw] justify-center">
              {/* Musalla */}
              <div>
                <div className="flex items-center gap-[0.2vw] mb-[0.2vh] relative right-[.5vw]">
                  <div className="w-[0.25vw] h-[0.25vw] bg-[#D4A84B]"></div>
                  <span className="text-[0.5vi] text-[#E9E9EA]">Musalla</span>
                </div>
                <div 
                  className="rounded-[0.2vw] overflow-hidden w-[8vw] h-[5vw] relative right-[.5vw]"
                  style={{
                    border: "1px solid rgba(80,90,100,0.3)",
                  }}
                >
                  <video
                    src="/musalla.mp4"
                    className="w-full h-full object-cover "
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                </div>
              </div>

              {/* Halls */}
              <div>
                <div className="flex items-center gap-[0.2vw] mb-[0.2vh] relative right-[-.5vw]">
                  <div className="w-[0.25vw] h-[0.25vw] bg-[#D4A84B]"></div>
                  <span className="text-[0.5vi] text-[#E9E9EA]">Halls</span>
                </div>
                <div 
                  className="rounded-[0.2vw] overflow-hidden w-[8vw] h-[5vw] relative right-[-.5vw]"
                  style={{
                    border: "1px solid rgba(80,90,100,0.3)",
                  }}
                >
                  <video
                    src="/halls.mp4"
                    className="w-full h-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                </div>
              </div>
            </div>
          </div>
        </SectionWrapper>
      </div>
    </AnimatedSection>
  );
}
