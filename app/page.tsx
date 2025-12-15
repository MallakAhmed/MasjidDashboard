"use client";
import { MasjidPowerCons } from "./components/LeftPannel/MasjidPowerCons";
import { WaterFire } from "./components/LeftPannel/WaterFire";
import { Temperature } from "./components/LeftPannel/Temperature";
import { ParkingStatistic } from "./components/LeftPannel/ParkingStatistic";
import { HVACsystems } from "./components/RightPannel/HVACsystems";
import { LightingControl } from "./components/RightPannel/LightingControl";
import { SecuritySystem } from "./components/RightPannel/SecuritySystem";
import { RealTimeSystems } from "./components/RightPannel/RealTimeSystems";
import { PowerInvoice } from "./components/MiddlePannel/PowerInvoice";
import { EnergyChart } from "./components/MiddlePannel/EnergyChart";
import { CarbonFootPrint } from "./components/MiddlePannel/CarbonFootPrint";

export default function MasjidPage() {
  return (
    <div className="flex w-full h-screen relative overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="/Sequence 14.mp4" type="video/mp4" />
      </video>
      
      {/* Decorative border overlay at top center */}
      <img
        src="/yellow.png"
        alt=""
        className="absolute top-2 left-1/2 -translate-x-1/2 pointer-events-none z-10"
        style={{ width: "60%", height: "auto" }}
      />
      
      {/* Left panel with gradient overlay - slides in from left */}
      <div className="flex-1 overflow-y-auto no-scrollbar relative animate-slide-in-left">
        {/* Black to transparent gradient overlay */}
        <div 
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            background: "linear-gradient(to right, rgba(10,10,15,0.97) 0%, rgba(10,10,15,0.8) 60%, transparent 100%)",
          }}
        />
        <div className="relative z-10">
          <MasjidPowerCons />
          <WaterFire />
          <Temperature />
          <ParkingStatistic />
        </div>
      </div>
      {/* Middle panel - slides in from bottom */}
      <div className="flex-1 relative animate-slide-in-bottom">
        {/* Middle panel - Bottom row with PowerInvoice, Chart, and CarbonFootPrint */}
        <div className="absolute bottom-[2vh] left-0 right-0 flex items-end gap-[1vw] px-[1vw]">
          {/* Power Invoice - Left */}
          <div className="flex-shrink-0">
            <PowerInvoice />
          </div>
          
          {/* Energy Chart - Center */}
          <div className="flex-1">
            <EnergyChart />
          </div>
          
          {/* Carbon Foot Print - Right */}
          <div className="flex-shrink-0">
            <CarbonFootPrint />
          </div>
        </div>
      </div>
      {/* Right panel with gradient overlay - slides in from right */}
      <div className="flex-1 overflow-y-auto no-scrollbar relative animate-slide-in-right">
        {/* Black to transparent gradient overlay */}
        <div 
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            background: "linear-gradient(to left, rgba(10,10,15,0.97) 0%, rgba(10,10,15,0.8) 60%, transparent 100%)",
          }}
        />
        <div className="relative z-10">
          <HVACsystems />
          <LightingControl />
          <SecuritySystem />
          <RealTimeSystems />
        </div>
      </div>
    </div>
  );
}
