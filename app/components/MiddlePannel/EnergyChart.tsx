"use client";
import { AnimatedSection } from "@/components/AnimatedSection";

export function EnergyChart() {
  // Data points for smooth wave pattern - fewer points for smoother curve
  const dataPoints = [
    75, 70, 55, 35, 20, 15, 25, 45, 65, 80, 85, 80, 70, 55, 45, 40, 45, 55, 65, 70
  ];

  // Generate SVG path with smooth Catmull-Rom like curves
  const generatePath = () => {
    const width = 100;
    const height = 100;
    const step = width / (dataPoints.length - 1);
    
    let path = `M 0 ${height - dataPoints[0]}`;
    
    for (let i = 1; i < dataPoints.length; i++) {
      const x = i * step;
      const y = height - dataPoints[i];
      const prevX = (i - 1) * step;
      const prevY = height - dataPoints[i - 1];
      
      // Calculate smooth control points for better curves
      const dx = x - prevX;
      const dy = y - prevY;
      
      // Use smoother bezier control points
      const cpx1 = prevX + dx * 0.4;
      const cpy1 = prevY;
      const cpx2 = x - dx * 0.4;
      const cpy2 = y;
      
      path += ` C ${cpx1} ${cpy1}, ${cpx2} ${cpy2}, ${x} ${y}`;
    }
    
    return path;
  };

  // Generate area path (filled)
  const generateAreaPath = () => {
    const basePath = generatePath();
    return `${basePath} L 100 100 L 0 100 Z`;
  };

  return (
    <AnimatedSection animation="fade-in-up" delay={150}>
      <div 
        className="rounded-[0.5vw] px-[0.8vw] py-[0.8vh] w-[25vw] relative right-[12.1vw] top-[1.5vh]"
        style={{
          background: "linear-gradient(to top, rgba(55, 65, 81, 0.6) 0%, rgba(25, 30, 38, 0.8) 40%, transparent 100%)",
          border: "1px solid rgba(80,90,100,0.2)",
        }}
      >
        {/* Y-axis labels */}
        <div className="flex h-[15vh]">
          <div className="flex flex-col justify-between text-[0.4vi] text-[#E9E9EA] pr-[0.5vw]">
            <span>250</span>
            <span>0</span>
          </div>
          
          {/* Chart */}
          <div className="flex-1 relative ">
            <svg 
              viewBox="0 0 100 100" 
              preserveAspectRatio="none"
              className="w-full h-full"
            >
              {/* Gradient definition for golden-brown fill */}
              <defs>
                <linearGradient id="chartAreaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#8B6914" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#8B6914" stopOpacity="0.3" />
                </linearGradient>
              </defs>
              
              {/* Filled area - golden-brown */}
              <path
                d={generateAreaPath()}
                fill="url(#chartAreaGradient)"
              />
              
              {/* Line - golden-yellow */}
              <path
                d={generatePath()}
                fill="none"
                stroke="#D4A84B"
                strokeWidth="0.5"
              />
            </svg>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
