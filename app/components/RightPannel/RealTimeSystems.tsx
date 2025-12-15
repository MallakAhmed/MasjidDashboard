"use client";
import { SectionWrapper } from "@/components/SectionWrapper";
import { AnimatedSection } from "@/components/AnimatedSection";
import { MdLocalFireDepartment } from "react-icons/md";
import { GiWaterTank } from "react-icons/gi";
import { FaFan } from "react-icons/fa";

interface SystemData {
  icon: React.ReactNode;
  name: string;
  status: "On" | "Off";
  systemRun: string;
  lastMaintenance: string;
}

export function RealTimeSystems() {
  const systems: SystemData[] = [
    {
      icon: <MdLocalFireDepartment className="text-[0.8vi] text-[#D4A84B]" />,
      name: "Fire Fighting",
      status: "On",
      systemRun: "12h",
      lastMaintenance: "1 day",
    },
    {
      icon: <GiWaterTank className="text-[0.8vi] text-[#D4A84B]" />,
      name: "Water Pump",
      status: "On",
      systemRun: "16h",
      lastMaintenance: "12 days",
    },
    {
      icon: <FaFan className="text-[0.8vi] text-[#D4A84B]" />,
      name: "Extract Fan",
      status: "Off",
      systemRun: "17h",
      lastMaintenance: "4 days",
    },
  ];

  return (
    <AnimatedSection animation="fade-in-right" delay={400}>
      <div className="mt-[0.5vh] relative top-[4vh]">
        <SectionWrapper
          title="Real Time Systems"
          iconSrc="/square.jpg"
          iconWidth="0.6vi"
          iconHeight="0.45vh"
          iconTop="-1vh"
          titleClassName="!mt-[-.3vh]"
          headerAlign="right"
          contentAlign={true}
        >
          <div className="px-[.5vw] py-[0.3vh]">
            {/* Table Header */}
            <div 
              className="flex items-center py-[0.4vh] px-[0.3vw] mb-[0.3vh] "
              style={{
                background: "rgba(30,35,45,0.5)",
                borderBottom: "1px solid rgba(80,90,100,0.3)",
              }}
            >
              <div className="w-[30%] text-[0.5vi] text-[#E9E9EA]">System</div>
              <div className="w-[20%] text-[0.5vi] text-[#E9E9EA] text-center">Status</div>
              <div className="w-[25%] text-[0.5vi] text-[#E9E9EA] text-center">System Run</div>
              <div className="w-[25%] text-[0.5vi] text-[#E9E9EA] text-center">Last maintenance</div>
            </div>

            {/* Table Rows */}
            <div className="flex flex-col gap-[0.3vh]">
              {systems.map((system, index) => (
                <div
                  key={index}
                  className="flex items-center py-[0.4vh] px-[0.3vw] rounded-[0.2vw]"
                  style={{
                    background: "rgba(30,35,45,0.5)",
                    border: system.status === "Off" 
                      ? "1px solid #795A11" 
                      : "1px solid rgba(80,90,100,0.3)",
                  }}
                >
                  {/* System Name with Icon */}
                  <div className="w-[30%] flex items-center gap-[0.3vw]">
                    {system.icon}
                    <span className="text-[0.5vi] text-[#E9E9EA]">{system.name}</span>
                  </div>

                  {/* Status */}
                  <div className="w-[20%] text-center">
                    <span className={`text-[0.5vi] ${system.status === "On" ? "text-[#E9E9EA]" : "text-[#E9E9EA]"}`}>
                      {system.status}
                    </span>
                  </div>

                  {/* System Run */}
                  <div className="w-[25%] text-center">
                    <span className="text-[0.5vi] text-[#E9E9EA]">{system.systemRun}</span>
                  </div>

                  {/* Last Maintenance */}
                  <div className="w-[25%] text-center">
                    <span className="text-[0.5vi] text-[#5CC8C8]">{system.lastMaintenance}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SectionWrapper>
      </div>
    </AnimatedSection>
  );
}
