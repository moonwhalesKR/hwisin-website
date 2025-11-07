import { Metadata } from 'next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { COMPANY_INFO } from '@/lib/constants';
import { ContactForm } from '@/components/contact/ContactForm';
import { Phone, Mail, MapPin, Map, Train, Bus, Car } from 'lucide-react';

export const metadata: Metadata = {
  title: '연락처 | 휘신',
  description: '휘신에 문의하시거나 방문하실 때 필요한 연락처 정보를 확인하세요.',
  keywords: ['휘신', '연락처', '문의', '위치'],
  openGraph: {
    title: '연락처 | 휘신',
    description: '휘신에 문의하시거나 방문하실 때 필요한 연락처 정보를 확인하세요.',
    url: 'https://hwisin.com/contact',
    siteName: '휘신',
    locale: 'ko_KR',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: '연락처 | 휘신',
    description: '휘신에 문의하시거나 방문하실 때 필요한 연락처 정보를 확인하세요.',
  },
};

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      {/* 페이지 제목 */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">연락처</h1>
        <p className="text-lg text-gray-600">
          궁금하신 사항이 있으시면 언제든지 연락 주시기 바랍니다.
        </p>
      </div>

      {/* 메인 콘텐츠: 2열 레이아웃 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* 왼쪽: 연락처 정보 */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">연락처 정보</h2>

          {/* 전화 */}
          <Card className="border-gray-200 hover:border-gray-300 transition-colors">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gray-400" />
                <div>
                  <CardTitle className="text-lg font-semibold text-gray-900">전화</CardTitle>
                  <CardDescription className="text-sm">평일 09:00 - 18:00</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="text-gray-900 hover:text-gray-600 font-medium text-lg transition-colors"
              >
                {COMPANY_INFO.phone}
              </a>
            </CardContent>
          </Card>

          {/* 이메일 */}
          <Card className="border-gray-200 hover:border-gray-300 transition-colors">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-400" />
                <div>
                  <CardTitle className="text-lg font-semibold text-gray-900">이메일</CardTitle>
                  <CardDescription className="text-sm">24시간 문의 가능</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="text-gray-900 hover:text-gray-600 font-medium text-lg break-all transition-colors"
              >
                {COMPANY_INFO.email}
              </a>
            </CardContent>
          </Card>

          {/* 주소 */}
          <Card className="border-gray-200 hover:border-gray-300 transition-colors">
            <CardHeader>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-gray-400" />
                <div>
                  <CardTitle className="text-lg font-semibold text-gray-900">주소</CardTitle>
                  <CardDescription className="text-sm">방문 전 사전 연락 부탁드립니다</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">
                {COMPANY_INFO.address}
              </p>
            </CardContent>
          </Card>

          {/* 사업자 정보 */}
          <Card className="bg-gray-50">
            <CardHeader>
              <CardTitle className="text-lg">사업자 정보</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">상호</span>
                <span className="font-medium">{COMPANY_INFO.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">대표</span>
                <span className="font-medium">{COMPANY_INFO.ceo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">사업자등록번호</span>
                <span className="font-medium">{COMPANY_INFO.businessNumber}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 오른쪽: 구글 지도 placeholder */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">오시는 길</h2>

          {/* 지도 placeholder */}
          <Card className="border-gray-200">
            <CardContent className="p-0">
              <div className="w-full h-[400px] bg-gray-100 flex items-center justify-center rounded-lg">
                <div className="text-center p-6">
                  <Map className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 font-medium">
                    구글 지도가 여기에 표시됩니다
                  </p>
                  <p className="text-sm text-gray-400 mt-2">
                    [Google Maps iframe을 추가하세요]
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 찾아오시는 방법 */}
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900">대중교통 이용 안내</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-3">
                <Train className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900 mb-1">지하철</p>
                  <p className="text-sm text-gray-600">[지하철 이용 방법을 입력하세요]</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Bus className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900 mb-1">버스</p>
                  <p className="text-sm text-gray-600">[버스 이용 방법을 입력하세요]</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Car className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900 mb-1">자가용</p>
                  <p className="text-sm text-gray-600">[자가용 이용 방법 및 주차 안내를 입력하세요]</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* 문의 폼 */}
      <ContactForm />

      {/* 안내 메시지 */}
      <Card className="bg-gray-50 border-gray-200">
        <CardContent className="pt-6">
          <p className="text-gray-600 leading-relaxed text-center">
            <span className="font-semibold text-gray-900">영업시간:</span> 평일 09:00 - 18:00 (주말 및 공휴일 휴무)
            <br />
            빠른 답변을 원하시면 이메일로 문의해 주세요.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
