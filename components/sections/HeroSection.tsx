import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="py-20 px-4 text-center">
      <div className="container mx-auto max-w-4xl">
        {/* 대제목 */}
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          혁신적인 IT 솔루션과
          <br />
          <span className="text-primary-500">전문 프로그래밍 교육</span>
        </h1>

        {/* 부제목 */}
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
          시스템 통합부터 프로그래밍 교육까지,
          <br />
          휘신은 여러분의 성공을 위한 최고의 파트너입니다.
        </p>

        {/* CTA 버튼 */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="text-lg px-8">
            <Link href="/contact">문의하기</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="text-lg px-8">
            <Link href="/about">회사 소개</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
