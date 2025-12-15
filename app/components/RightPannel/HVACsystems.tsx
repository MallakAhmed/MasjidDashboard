"use client";
import { SectionWrapper } from "@/components/SectionWrapper";
import { AnimatedSection } from "@/components/AnimatedSection";

export function HVACsystems() {
  const setPoint = 24;
  const fahuStatus = "ON";
  const fireAlarmStatus = "Normal";
  const supplyTemp = 10;
  const returnTemp = 12;

  return (
    <AnimatedSection animation="fade-in-right" delay={100}>
      <div className="mt-[5vh]">
        <SectionWrapper
          title="HVAC System"
          iconSrc="/square.jpg"
          iconWidth="0.6vi"
          iconHeight="0.45vh"
          iconTop="-1vh"
          titleClassName="!mt-[-.3vh]"
          headerAlign="right"
          contentAlign={true}
        >
          <div className="flex px-[.5vw] py-[0.5vh]">
            {/* Left Side - Set Point & Hologram */}
            <div className="flex flex-col items-center w-[40%]">
              {/* Set Point Label with underline */}
              <div className="text-[0.6vi] text-[#E9E9EA] border-b border-[#E9E9EA]/50 pb-[0.2vh] mb-[0.5vh]">
                Set Point
              </div>

              {/* Temperature Display */}
              <div className="flex items-start">
                <span className="text-[1.5vi] font-bold text-[#D4A84B]">
                  {setPoint}
                </span>
                <span className="text-[0.6vi] text-[#D4A84B] mt-[0.3vh]">°c</span>
              </div>

              {/* Holographic Image */}
              <div className="mt-[0.5vh]">
                <img
                  src="/holo.png"
                  alt="HVAC Hologram"
                  className="w-[7vw] h-[10vh] object-contain"
                />
              </div>
            </div>

            {/* Vertical Divider between left and right */}
            <div className="w-[1px] bg-gray-500/50 mx-[0.5vw]" />

            {/* Right Side - Status & Operations */}
            <div className="flex flex-col w-[55%]">
              {/* FAHU and Fire Alarm Container */}
              <div className="py-[0.5vh]">
                {/* Top horizontal line */}
                <div className="w-full h-[1px] bg-gray-500/50 mb-[1.2vh]" />
                
                <div className="flex items-start justify-between">
                  {/* FAHU */}
                  <div className="flex flex-col items-center gap-[0.6vh] flex-1">
                    <div className="text-[0.6vi] text-[#E9E9EA]">FAHU</div>
                    <div 
                      className="px-[0.7vw] py-[0.2vh] text-[0.4vi] text-white rounded-[0.3vw] text-center"
                      style={{
                        background: "rgba(55, 65, 81, 0.8)",
                        border: "1px solid rgba(209, 213, 219, 0.3)",
                        boxShadow: "0 1px 3px rgba(209, 213, 219, 0.15), inset 0 -1px 0 rgba(209, 213, 219, 0.2)",
                      }}
                    >
                      {fahuStatus}
                    </div>
                  </div>

                  {/* Vertical Divider */}
                  <div className="w-[1px] h-[4vh] bg-gray-500/50 mt-[0.5vh]" />

                  {/* Fire Alarm */}
                  <div className="flex flex-col items-center gap-[0.6vh] flex-1">
                    <div className="text-[0.6vi] text-[#E9E9EA]">Fire Alarm</div>
                    <div 
                      className="px-[0.9vw] py-[0.2vh] text-[0.4vi] text-white rounded-[0.3vw] text-center"
                      style={{
                        background: "rgba(55, 65, 81, 0.8)",
                        border: "1px solid rgba(209, 213, 219, 0.3)",
                        boxShadow: "0 1px 3px rgba(209, 213, 219, 0.15), inset 0 -1px 0 rgba(209, 213, 219, 0.2)",
                      }}
                    >
                      {fireAlarmStatus}
                    </div>
                  </div>
                </div>
              </div>
{/* Horizontal line above Last Operation */}
<div className="w-full h-[1px] bg-gray-500/50 mb-[0.8vh]" />
              {/* Last Operation Section */}
              <div className="mt-[0.5vh] relative top-[1vh]">
                
                
                <div className="text-[0.6vi] text-[#E9E9EA] mb-[1vh] relative right-[-6vh]">
                  Last Operation
                </div>

                {/* Supply Temp */}
                <div className="flex items-center gap-[0.5vw] mb-[0.8vh]">
                  <span className="text-[0.5vi] text-[#E9E9EA] w-[4vw]">
                    Supply Temp
                  </span>
                  <div className="flex-1 h-[0.5vh] bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${(supplyTemp / 30) * 100}%`,
                        background: "linear-gradient(to right, #06b6d4, #22c55e)",
                      }}
                    />
                  </div>
                  <span className="text-[0.5vi] text-[#D4A84B] w-[2vw] text-right relative right-[1vh]">
                    {supplyTemp}<span className="text-[0.4vi]">°c</span>
                  </span>
                </div>

                {/* Return Temp */}
                <div className="flex items-center gap-[0.5vw]">
                  <span className="text-[0.5vi] text-[#E9E9EA] w-[4vw]">
                    Return Temp
                  </span>
                  <div className="flex-1 h-[0.5vh] bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${(returnTemp / 30) * 100}%`,
                        background: "linear-gradient(to right, #22c55e, #06b6d4)",
                      }}
                    />
                  </div>
                  <span className="text-[0.5vi] text-[#D4A84B] w-[2vw] text-right relative right-[1vh]">
                    {returnTemp}<span className="text-[0.4vi]">°c</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </SectionWrapper>
      </div>
    </AnimatedSection>
  );
}
