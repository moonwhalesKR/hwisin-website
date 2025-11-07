import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { SERVICE_CARDS } from "@/lib/constants";

export default function ServicesSection() {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        {/* 섹션 제목 */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            우리의 서비스
          </h2>
          <p className="text-lg text-gray-600">
            전문성과 경험을 바탕으로 최고의 서비스를 제공합니다
          </p>
        </div>

        {/* 서비스 카드 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICE_CARDS.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="block transition-transform hover:scale-105"
            >
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  {/* 아이콘 */}
                  <div className="text-5xl mb-4">{service.icon}</div>

                  {/* 제목 */}
                  <CardTitle className="text-xl mb-2">
                    {service.title}
                  </CardTitle>

                  {/* 설명 */}
                  <CardDescription className="text-gray-600">
                    {service.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
