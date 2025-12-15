"use client";
import { SectionWrapper } from "@/components/SectionWrapper";
import { AnimatedSection } from "@/components/AnimatedSection";
import { AnimatedProgressBar } from "@/components/BasicProgressBar";
import { FaThermometerHalf, FaWind } from "react-icons/fa";
import { WiHumidity, WiSunrise, WiSunset } from "react-icons/wi";
import { IoSunnyOutline } from "react-icons/io5";

export function Temperature() {
  const temperature = 35;
  const humidity = 68;
  const wind = 10;
  const sunriseTime = "05:59:46";
  const sunsetTime = "18:54:06";
  const sunriseProgress = 60;
  const sunsetProgress = 30;

  return (
    <AnimatedSection animation="fade-in-left" delay={100}>
      <SectionWrapper
        title="Temperature Information"
        iconSrc="/square.jpg"
        iconWidth="0.6vi"
        iconHeight="0.45vh"
        iconTop="-1vh"
        titleClassName="!mt-[-.3vh]"
      >
        <div className="space-y-[0.5vh] px-[0.5vw] py-[0.4vh] relative top-[.3vh]">
          {/* Top Row: Temperature, Humidity, Wind */}
          <div 
            className="flex items-center gap-[1.5vw] px-[0.8vw] py-[0.6vh] w-fit"
            style={{
              background: "linear-gradient(145deg, rgba(40,45,55,0.6) 0%, rgba(25,30,38,0.7) 100%)",
              border: "1px solid rgba(80,90,100,0.2)",
            }}
          >
            {/* Temperature */}
            <div className="flex items-center gap-[0.5vw]">
              <FaThermometerHalf className="text-[1.5vi] text-[#E9E9EA]" />
              <div className="flex flex-col">
                <span className="text-[#E9E9EA] text-[0.5vi]">Temperature</span>
                <span className="text-[#E9E9EA] text-[0.5vi]">
                  {temperature} C
                </span>
              </div>
            </div>

            {/* Divider */}
            <div className="w-[1px] h-[4vh]" style={{ backgroundColor: "rgba(96, 165, 250, 0.7)" }}></div>

            {/* Humidity */}
            <div className="flex items-center gap-[0.5vw]">
              <WiHumidity className="text-[1.8vi] text-[#E9E9EA]" />
              <div className="flex flex-col">
                <span className="text-[#E9E9EA] text-[0.5vi]">Humidity</span>
                <span className="text-[#E9E9EA] text-[0.5vi]">
                  {humidity}%
                </span>
              </div>
            </div>

            {/* Divider */}
            <div className="w-[1px] h-[4vh]" style={{ backgroundColor: "rgba(96, 165, 250, 0.7)" }}></div>

            {/* Wind */}
            <div className="flex items-center gap-[0.5vw]">
              <FaWind className="text-[1.3vi] text-[#E9E9EA]" />
              <div className="flex flex-col">
                <span className="text-[#E9E9EA] text-[0.5vi]">Wind</span>
                <span className="text-[#E9E9EA] text-[0.5vi]">
                  {wind} Km/h
                </span>
              </div>
            </div>
          </div>

          {/* Sunrise Time */}
          <div 
            className="flex items-center gap-[0.6vw] px-[0.3vw] py-[0.5vh] w-fit"
            style={{
              background: "linear-gradient(145deg, rgba(40,45,55,0.6) 0%, rgba(25,30,38,0.7) 100%)",
              border: "1px solid rgba(80,90,100,0.2)",
            }}
          >
            <WiSunrise className="text-[2vi] text-[#E9E9EA]" />
            <div className="flex flex-col min-w-[5vw]">
              <span className="text-[#E9E9EA] text-[0.5vi]">Sunrise Time</span>
            </div>
            <span className="text-[#E9E9EA] text-[0.5vi] whitespace-nowrap">
              {sunriseTime}
            </span>
            <div className="relative flex items-center gap-[0.3vw]">
              <div className="relative" style={{ width: "8vw", height: "0.5vi" }}>
                <div
                  className="absolute w-full h-full rounded-full"
                  style={{
                    backgroundColor: "#D1D5DB",
                  }}
                />
                <div
                  className="absolute h-full flex items-center justify-center rounded-full"
                  style={{
                    width: `${sunriseProgress}%`,
                    backgroundColor: "#FF8C00",
                  }}
                >
                  <span className="text-white text-[0.5vi]">
                    {sunriseProgress}%
                  </span>
                </div>
              </div>
              <IoSunnyOutline className="text-[1vi] text-white" />
            </div>
          </div>

          {/* Sunset Time */}
          <div 
            className="flex items-center gap-[0.6vw] px-[0.3vw] py-[0.5vh] w-fit"
            style={{
              background: "linear-gradient(145deg, rgba(40,45,55,0.6) 0%, rgba(25,30,38,0.7) 100%)",
              border: "1px solid rgba(80,90,100,0.2)",
            }}
          >
            <WiSunset className="text-[2vi] text-[#E9E9EA]" />
            <div className="flex flex-col min-w-[5vw]">
              <span className="text-[#E9E9EA] text-[0.5vi]">Sunset Time</span>
            </div>
            <span className="text-[#E9E9EA] text-[0.5vi] whitespace-nowrap">
              {sunsetTime}
            </span>
            <div className="relative flex items-center gap-[0.3vw]">
              <div className="relative" style={{ width: "8vw", height: "0.5vi" }}>
                <div
                  className="absolute w-full h-full rounded-full"
                  style={{
                    backgroundColor: "#D1D5DB",
                  }}
                />
                <div
                  className="absolute h-full flex items-center justify-center rounded-full"
                  style={{
                    width: `${sunsetProgress}%`,
                    backgroundColor: "#FF8C00",
                  }}
                >
                  <span className="text-white text-[0.5vi]">
                    {sunsetProgress}%
                  </span>
                </div>
              </div>
              <IoSunnyOutline className="text-[1vi] text-white" />
            </div>
          </div>
        </div>
      </SectionWrapper>
    </AnimatedSection>
  );
}
