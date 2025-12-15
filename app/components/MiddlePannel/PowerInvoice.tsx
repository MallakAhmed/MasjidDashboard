"use client";
import { AnimatedSection } from "@/components/AnimatedSection";

export function PowerInvoice() {
  const invoiceDay = 34668;
  const invoiceMonth = 153901;
  const dayTrend = "down"; // "up" or "down"
  const monthTrend = "up"; // "up" or "down"

  return (
    <AnimatedSection animation="fade-in-up" delay={100}>
      <div 
        className="rounded-[0.5vw] px-[0.5vw] py-[0.2vh] w-[14vw] relative right-[25vh] relative top-[1.5vh]"
        style={{
          background: "linear-gradient(to top, rgba(40,45,55,0.6) 0%, rgba(25,30,38,0.7) 40%, transparent 100%)",
          border: "1px solid rgba(80,90,100,0.2)",
          height: "17vh",
        }}
      >
        {/* Header */}
        <div className="mb-[0.3vh]">
          <h2 className="text-[0.63vi]  font-[400] tracking-[.04vi] text-[#E9E9EA] mb-[0.2vh]">Power Invoice</h2>
          <div 
            className="h-[2px] w-[60%]"
            
          />
        </div>

        {/* Content Container - Fixed Height */}
        <div className="flex flex-col gap-[0.3vh] h-[calc(100%-2.5vh)]">
          {/* Invoice Day Row */}
          <div 
            className="flex items-center gap-[0.5vw] py-[0.2vh] flex-1 min-h-0"
            style={{
              borderBottom: "1px solid rgba(80,90,100,0.2)",
            }}
          >
            {/* Coin Icon */}
            <div className="w-[2.5vw] flex justify-center flex-shrink-0">
              <img 
                src="/invoicemasjid.png" 
                alt="Invoice" 
                className="w-[2vw] h-auto object-contain"
              />
            </div>

            {/* Amount and Label */}
            <div className="flex flex-col flex-1 min-w-0">
              <div className="flex items-center gap-[0.2vw]">
                <span className="text-[0.7vi] font-semibold text-[#D4A84B]">
                  {invoiceDay.toLocaleString()}
                </span>
                <span className="text-[0.5vi] text-[#9CA3AF]">AED</span>
                {dayTrend === "down" ? (
                  <span className="text-[0.5vi] text-red-500">↓</span>
                ) : (
                  <span className="text-[0.5vi] text-green-500">↑</span>
                )}
              </div>
              <span className="text-[0.5vi] text-[#E9E9EA]">Invoice/ Day</span>
            </div>
          </div>

          {/* Invoice Month Row */}
          <div 
            className="flex items-center gap-[0.5vw] py-[0.2vh] px-[0.3vw] flex-1 min-h-0"
           
          >
            {/* Coin Icon */}
            <div className="w-[2.5vw] flex justify-center flex-shrink-0">
              <img 
                src="/invoicemasjid.png" 
                alt="Invoice" 
                className="w-[2vw] h-auto object-contain"
              />
            </div>

            {/* Amount and Label */}
            <div className="flex flex-col flex-1 min-w-0">
              <div className="flex items-center gap-[0.2vw]">
                <span className="text-[0.7vi] font-semibold text-[#D4A84B]">
                  {invoiceMonth.toLocaleString()}
                </span>
                <span className="text-[0.5vi] text-[#9CA3AF]">AED</span>
                {monthTrend === "down" ? (
                  <span className="text-[0.5vi] text-red-500">↓</span>
                ) : (
                  <span className="text-[0.5vi] text-green-500">↑</span>
                )}
              </div>
              <span className="text-[0.5vi] text-[#E9E9EA]">Invoice/ Month</span>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
