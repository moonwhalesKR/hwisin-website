import { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "휘신 | IT 솔루션 & 프로그래밍 교육",
  description: "시스템 통합부터 프로그래밍 교육까지, 혁신적인 IT 솔루션과 교육 서비스를 제공합니다.",
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <CTASection />
    </>
  );
}
