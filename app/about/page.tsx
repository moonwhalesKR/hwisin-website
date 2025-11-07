import { Metadata } from 'next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { COMPANY_INFO } from '@/lib/constants';

export const metadata: Metadata = {
  title: '회사소개 | 휘신',
  description: '휘신은 혁신적인 IT 솔루션과 전문 프로그래밍 교육을 제공하는 기업입니다.',
  keywords: ['휘신', '회사소개', 'IT 솔루션', '프로그래밍 교육'],
  openGraph: {
    title: '회사소개 | 휘신',
    description: '휘신은 혁신적인 IT 솔루션과 전문 프로그래밍 교육을 제공하는 기업입니다.',
    url: 'https://hwisin.com/about',
    siteName: '휘신',
    locale: 'ko_KR',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: '회사소개 | 휘신',
    description: '휘신은 혁신적인 IT 솔루션과 전문 프로그래밍 교육을 제공하는 기업입니다.',
  },
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      {/* 페이지 제목 */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">회사소개</h1>
        <p className="text-lg text-gray-600">
          혁신적인 IT 솔루션과 전문 프로그래밍 교육을 제공하는 휘신입니다.
        </p>
      </div>

      {/* 회사 개요 */}
      <section className="mb-12">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">회사 개요</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">상호</p>
                <p className="font-medium">{COMPANY_INFO.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">대표</p>
                <p className="font-medium">{COMPANY_INFO.ceo}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">사업자등록번호</p>
                <p className="font-medium">{COMPANY_INFO.businessNumber}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">설립일</p>
                <p className="font-medium">2025-04-23</p>
              </div>
            </div>
            <Separator className="my-4" />
            <div>
              <p className="text-sm text-gray-500 mb-1">주소</p>
              <p className="font-medium">{COMPANY_INFO.address}</p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* 비전 & 미션 */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">비전 & 미션</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-gray-900">비전</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 leading-relaxed">
                많은 것들은 이어져 있습니다. 전체를 자세히 알지 못하면 사고의 흐름이 막힙니다. 남들과 다른 걸음으로 지나오다 보니, 다른 길을 지나왔습니다. 원론을 명확히 보는 눈을 지니는 것은 부가적인 효과입니다.
              </p>
            </CardContent>
          </Card>
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-gray-900">미션</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 leading-relaxed">
                많은 것들은 프랙탈
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 대표 인사말 */}
      <section className="mb-12">
        <Card className="bg-gray-50">
          <CardHeader>
            <CardTitle className="text-2xl">대표 인사말</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 leading-relaxed mb-4">
              반갑습니다. 조그만 저를 발견하여 기쁩니다.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              고객님께서 원하는 것을, 언제나 이룰 수 있도록 하는, 합리적인 방안을 제시하는 길을 걷겠습니다.
            </p>
            <p className="text-right text-gray-600 mt-6">
              대표이사 <span className="font-bold">{COMPANY_INFO.ceo}</span>
            </p>
          </CardContent>
        </Card>
      </section>

      {/* 사업 영역 */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">사업 영역</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COMPANY_INFO.businessTypes.map((type, index) => {
            const descriptions: Record<string, string> = {
              '정보통신업': 'SI(시스템 통합), 프로그래밍 교육, 소프트웨어 개발 및 컨설팅 서비스를 제공합니다.',
              '도매 및 소매업': '정보통신 관련 제품 및 솔루션의 유통, 판매 사업을 진행합니다.',
            };

            return (
              <Card key={index} className="border-gray-200 hover:border-gray-300 transition-colors">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-gray-900">{type}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    {descriptions[type] || '[사업 영역에 대한 상세 설명을 입력하세요.]'}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
