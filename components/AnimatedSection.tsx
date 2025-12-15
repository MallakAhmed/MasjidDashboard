import React from "react";
import { useAnimationOnMount } from "@/hooks/useAnimationOnMount"

interface AnimatedSectionProps {
  children: React.ReactNode;
  animation?: string;
  delay?: number;
  className?: string;
}

export function AnimatedSection({ children, animation = "fade-in-up", delay = 0, className = "" }: AnimatedSectionProps) {
  const isVisible = useAnimationOnMount(delay)

  const animationClass = isVisible ? `animate-${animation}` : "animate-on-mount"

  return <div className={`${animationClass} ${className}`}>{children}</div>
}
