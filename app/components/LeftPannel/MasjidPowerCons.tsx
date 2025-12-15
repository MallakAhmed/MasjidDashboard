"use client";
import { SectionWrapper } from "@/components/SectionWrapper";
import { AnimatedSection } from "@/components/AnimatedSection";
import GaugeMeter from "@/components/GaugeMeter";
import NumberedIndicator from "@/components/NumberedIndicator";

export function MasjidPowerCons() {
  const totalPower = 6226;
  const musallaPower = 270;
  const hallsPower = 352;
  const powerPerDay = 2873;
  const powerPerMonth = 19872;

  const digits = Math.floor(totalPower)
    .toString()
    .padStart(5, "0")
    .split("")
    .map((c) => Number(c));

  return (
    <AnimatedSection animation="fade-in-left" delay={100}>
      <div className="mt-[5vh]">
        <SectionWrapper
          title="Power Consumption"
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
                  <div className="flex items-center mt-[5vh] ml-[.3vw]">
                    {/* Gauge Meter */}
                    <div className="flex justify-center items-center">
                      <div className="flex flex-col items-center justify-center gap-[0vh] mt-[-.8vh] relative top-2">
                        <GaugeMeter
                          value={totalPower}
                          max={10000}
                          unit="kW"
                          showValue={false}
                          height="10vh"
                          width="8vw"
                          strokeWidth="1.8vh"
                          tickFontSize="1.2vi"
                          colors={{
                            gradientStart: "#FFD700",
                            gradientMiddle: "#FFA500",
                            gradientEnd: "#FF6347",
                            arcStroke: "white",
                            tickStroke: "white",
                            needleStroke: "#8A9394",
                            needleCenterFill: "#1079ea",
                            backgroundCircleFill: "#333",
                            tickTextFill: "white",
                            valueTextFill: "#00ffcc",
                            overflowNeedleStroke: "#ff3333",
                          }}
                        />

                        {/* Digital Number Indicator */}
                        <div className="w-fit inline-flex items-center justify-center py-[0.7vh] px-[.5vw] mt-[-1vh]">
                          <NumberedIndicator
                            number={digits}
                            boxColor="#00eaff28"
                            textColor="#efefefff"
                            boxWidth="1vi"
                            boxHeight=".9vi"
                            fontSize="1.6vi"
                          />
                        </div>

                        <div className="text-[#fff] text-[0.4vi] text-center mt-[-.5vh] mr-[-7.8vw]">
                          kW
                        </div>
                      </div>
                    </div>

                    {/* Right side info boxes */}
                    <div className="flex flex-col items-center gap-[.5vh] ml-[1.5vw] relative top-[.3vw]">
                      {/* Combined Musalla & Halls Box */}
                      <div
                        className="flex flex-col rounded-[1.2vh] py-[1vh] px-[1vw]"
                        style={{
                          background: "linear-gradient(145deg, rgba(40,45,55,0.6) 0%, rgba(25,30,38,0.7) 100%)",
                          border: "1px solid rgba(80,90,100,0.2)",
                          width: "11.1vw",
                        }}
                      >
                        {/* Musalla Row */}
                        <div className="flex items-center justify-between py-[0.6vh]">
                          <div className="flex items-center gap-[0.5vw]">
                            <img
                              src="/musalla.png"
                              alt="Musalla Icon"
                              className="w-[1.4vw] h-[2.2vh] object-contain"
                            />
                            <span className="text-data text-[#E9E9EA]">Musalla</span>
                          </div>
                          <span className="text-data text-[#D4A84B]">{musallaPower} KW</span>
                        </div>

                        {/* Divider Line */}
                        <div 
                          className="w-full h-[1px] my-[0.3vh]"
                          style={{
                            background: "linear-gradient(90deg, transparent 0%, rgba(100,110,120,0.3) 20%, rgba(100,110,120,0.3) 80%, transparent 100%)",
                          }}
                        />

                        {/* Halls Row */}
                        <div className="flex items-center justify-between py-[0.6vh]">
                          <div className="flex items-center gap-[0.5vw]">
                            <img
                              src="/halls.png"
                              alt="Halls Icon"
                              className="w-[1.4vw] h-[2.2vh] object-contain"
                            />
                            <span className="text-data text-[#E9E9EA]">Halls</span>
                          </div>
                          <span className="text-data text-[#D4A84B] ">{hallsPower} KW</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              </div>

              {/* Power Per Day & Month Section */}
              <div 
                className="flex items-center justify-between rounded-[1vh] py-[1vh] px-[1.2vw] mt-[1.5vh] ml-[.8vw]"
                style={{
                  background: "linear-gradient(145deg, rgba(30,35,45,0.5) 0%, rgba(20,25,32,0.6) 100%)",
                  border: "1px solid rgba(80,90,100,0.15)",
                  width: "20.2vw",
                }}
              >
                {/* Power Per Day */}
                <div className="flex flex-col items-center justify-center text-center">
                  <div className="text-[0.5vi] text-[#E9E9EA]">Power / Day</div>
                  <div className="text-[0.5vi] text-[#5CC8C8] mt-[.3vh] ">{powerPerDay} kw</div>
                </div>

                {/* Lightning Icon */}
                <div className="flex items-center justify-center">
                  <img
                    src="/lightningmasjid.png"
                    alt="Lightning"
                    className="w-[2vw] h-[3vh] object-contain"
                  />
                </div>

                {/* Power Per Month */}
                <div className="flex flex-col items-center justify-center text-center">
                  <div className="text-[0.5vi] text-[#E9E9EA]">Power / Month</div>
                  <div className="text-[0.5vi] text-[#5CC8C8] mt-[.3vh] ">{powerPerMonth} kw</div>
                </div>
              </div>
            </div>
          </div>
        </SectionWrapper>
      </div>
    </AnimatedSection>
  );
}
