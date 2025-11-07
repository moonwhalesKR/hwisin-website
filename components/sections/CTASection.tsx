import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CTASection() {
  return (
    <section className="py-20 px-4 bg-primary-50">
      <div className="container mx-auto max-w-4xl text-center">
        {/* 제목 */}
        <h2 className="text-4xl font-bold text-gray-900 mb-6">
          프로젝트 시작을 망설이고 계신가요?
        </h2>

        {/* 설명 */}
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          휘신과 함께라면 걱정 없습니다.
          <br />
          지금 바로 문의하시고 전문가의 상담을 받아보세요.
        </p>

        {/* CTA 버튼 */}
        <Button asChild size="lg" className="text-lg px-10 bg-primary-500 hover:bg-primary-600">
          <Link href="/contact">지금 문의하기</Link>
        </Button>
      </div>
    </section>
  );
}
