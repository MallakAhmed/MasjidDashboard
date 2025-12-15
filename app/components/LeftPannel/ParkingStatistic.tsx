"use client";
import { SectionWrapper } from "@/components/SectionWrapper";
import { AnimatedSection } from "@/components/AnimatedSection";
import { FaCar } from "react-icons/fa";
import { BsEvStation } from "react-icons/bs";

export function ParkingStatistic() {
  const vehicleSlotFree = 50;
  const vehicleSlotOccupied = 94;
  const electricalSlotFree = 34;
  const electricalSlotOccupied = 14;

  return (
    <AnimatedSection animation="fade-in-left" delay={100}>
      <SectionWrapper
        title="Parking Statistic"
        iconSrc="/square.jpg"
        iconWidth="0.6vi"
        iconHeight="0.45vh"
        iconTop="-1vh"
        titleClassName="!mt-[-.3vh]"
      >
        <div 
          className="px-[0.5vw] py-[0.1vh] relative w-[20.7vw] relative right-[-.5vw]"
          style={{
            background: "linear-gradient(145deg, rgba(40,45,55,0.6) 0%, rgba(25,30,38,0.7) 100%)",
            border: "1px solid rgba(80,90,100,0.2)",
          }}
        >
          {/* 2x2 Grid Layout */}
          <div className="grid grid-cols-2 gap-[1.5vw] py-[1vh]">
            {/* Vehicle Slot Free */}
            <div className="flex flex-col items-start gap-[0.5vh]">
              <div className="flex items-center gap-[0.5vw]">
                <FaCar className="text-[1.8vi] text-[#E9E9EA]" />
                <span className="text-[#E9E9EA] text-[0.5vi]">Vehicle Slot Free</span>
              </div>
              <div className="w-full flex justify-center">
                <span className="text-[#D4A84B] text-[0.5vi] font-semibold">
                  {vehicleSlotFree}
                </span>
              </div>
            </div>

            {/* Vehicle Slot Occupied */}
            <div className="flex flex-col items-start gap-[0.5vh]">
              <div className="flex items-center gap-[0.5vw]">
                <FaCar className="text-[1.8vi] text-[#E9E9EA]" />
                <span className="text-[#E9E9EA] text-[0.5vi]">Vehicle Slot Occupied</span>
              </div>
              <div className="w-full flex justify-center">
                <span className="text-[#D4A84B] text-[0.5vi] font-semibold">
                  {vehicleSlotOccupied}
                </span>
              </div>
            </div>

            {/* Electrical Slot Free */}
            <div className="flex flex-col items-start gap-[0.5vh]">
              <div className="flex items-center gap-[0.5vw]">
                <BsEvStation className="text-[1.8vi] text-[#E9E9EA]" />
                <span className="text-[#E9E9EA] text-[0.5vi]">Electrical Slot free</span>
              </div>
              <div className="w-full flex justify-center">
                <span className="text-[#D4A84B] text-[0.5vi] font-semibold">
                  {electricalSlotFree}
                </span>
              </div>
            </div>

            {/* Electrical Slot Occupied */}
            <div className="flex flex-col items-start gap-[0.5vh]">
              <div className="flex items-center gap-[0.5vw]">
                <BsEvStation className="text-[1.8vi] text-[#E9E9EA]" />
                <span className="text-[#E9E9EA] text-[0.5vi]">Electrical Slot Occupied</span>
              </div>
              <div className="w-full flex justify-center">
                <span className="text-[#D4A84B] text-[0.5vi] font-semibold">
                  {electricalSlotOccupied}
                </span>
              </div>
            </div>
          </div>

          {/* Horizontal Divider Line (glow.png) */}
          <div className="absolute left-[-1vw] right-0 top-1/2 -translate-y-1/2">
            <img
              src="/glow.png"
              alt="Divider"
              className="w-[20vw] h-[1.5vh]"
            />
          </div>
        </div>
      </SectionWrapper>
    </AnimatedSection>
  );
}
