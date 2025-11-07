import { Metadata } from 'next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export const metadata: Metadata = {
  title: 'SI 사업 | 휘신',
  description: '휘신의 시스템 통합(SI) 사업은 고객의 비즈니스 요구사항을 분석하고 최적의 IT 솔루션을 제공합니다.',
  keywords: ['SI', '시스템 통합', 'IT 솔루션', '휘신'],
  openGraph: {
    title: 'SI 사업 | 휘신',
    description: '휘신의 시스템 통합(SI) 사업은 고객의 비즈니스 요구사항을 분석하고 최적의 IT 솔루션을 제공합니다.',
    url: 'https://hwisin.com/si',
    siteName: '휘신',
    locale: 'ko_KR',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'SI 사업 | 휘신',
    description: '휘신의 시스템 통합(SI) 사업은 고객의 비즈니스 요구사항을 분석하고 최적의 IT 솔루션을 제공합니다.',
  },
};

const services = [
  {
    title: '시스템 분석 및 설계',
    description: '비즈니스 요구사항을 철저히 분석하고 최적의 시스템 아키텍처를 설계합니다.',
    tags: ['분석', '설계', '아키텍처'],
  },
  {
    title: '맞춤형 개발',
    description: '고객의 니즈에 맞는 맞춤형 소프트웨어 솔루션을 개발합니다.',
    tags: ['개발', '맞춤형', '솔루션'],
  },
  {
    title: '시스템 통합',
    description: '기존 시스템과 신규 시스템을 효율적으로 통합하여 업무 효율성을 극대화합니다.',
    tags: ['통합', '효율성', '연동'],
  },
  {
    title: '유지보수 및 운영',
    description: '안정적인 시스템 운영을 위한 지속적인 유지보수 서비스를 제공합니다.',
    tags: ['유지보수', '운영', '지원'],
  },
];

const processSteps = [
  { step: 1, title: '요구사항 분석', description: '[프로세스 설명을 입력하세요]' },
  { step: 2, title: '설계 및 기획', description: '[프로세스 설명을 입력하세요]' },
  { step: 3, title: '개발 및 구현', description: '[프로세스 설명을 입력하세요]' },
  { step: 4, title: '테스트 및 검증', description: '[프로세스 설명을 입력하세요]' },
  { step: 5, title: '배포 및 운영', description: '[프로세스 설명을 입력하세요]' },
];

export default function SIPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      {/* 페이지 제목 */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">SI 사업</h1>
        <p className="text-lg text-gray-600">
          시스템 통합(System Integration) 전문 기업으로서 고객의 비즈니스 가치를 극대화하는 IT 솔루션을 제공합니다.
        </p>
      </div>

      {/* SI 소개 */}
      <section className="mb-12">
        <Card className="bg-gray-50 border-gray-200">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-gray-900">SI 사업 소개</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 leading-relaxed mb-4">
              휘신의 SI 사업은 고객의 비즈니스 요구사항을 정확히 분석하고, 최신 기술을 활용하여 최적의 IT 솔루션을 설계·개발·구축하는 종합적인 서비스입니다.
            </p>
            <p className="text-gray-700 leading-relaxed">
              [SI 사업에 대한 추가 설명을 입력하세요. 예: 다년간의 프로젝트 경험과 전문 인력을 바탕으로 안정적이고 효율적인 시스템 구축을 보장합니다.]
            </p>
          </CardContent>
        </Card>
      </section>

      {/* 주요 서비스 */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">주요 서비스</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="border-gray-200 hover:border-gray-300 transition-colors">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-gray-900">{service.title}</CardTitle>
                <CardDescription className="text-gray-600">{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag, tagIndex) => (
                    <Badge key={tagIndex} variant="outline" className="text-gray-600 border-gray-300">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* 프로세스 */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">개발 프로세스</h2>
        <div className="space-y-4">
          {processSteps.map((process, index) => (
            <Card key={index} className="border-gray-200">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 text-gray-900 font-bold text-lg">
                    {process.step}
                  </div>
                  <div>
                    <CardTitle className="text-xl font-semibold text-gray-900">{process.title}</CardTitle>
                    <CardDescription className="mt-1 text-gray-600">{process.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* 기술 스택 */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">주요 기술 스택</h2>
        <Card className="border-gray-200">
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div>
                <p className="text-sm font-semibold text-gray-900 mb-2">Frontend</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="text-gray-600 border-gray-300">React</Badge>
                  <Badge variant="outline" className="text-gray-600 border-gray-300">Next.js</Badge>
                  <Badge variant="outline" className="text-gray-600 border-gray-300">TypeScript</Badge>
                  <Badge variant="outline" className="text-gray-600 border-gray-300">Tailwind CSS</Badge>
                  <Badge variant="outline" className="text-gray-400 border-gray-200">[기술을 추가하세요]</Badge>
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900 mb-2">Backend</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="text-gray-600 border-gray-300">Node.js</Badge>
                  <Badge variant="outline" className="text-gray-600 border-gray-300">Python</Badge>
                  <Badge variant="outline" className="text-gray-600 border-gray-300">Java</Badge>
                  <Badge variant="outline" className="text-gray-400 border-gray-200">[기술을 추가하세요]</Badge>
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900 mb-2">Database</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="text-gray-600 border-gray-300">PostgreSQL</Badge>
                  <Badge variant="outline" className="text-gray-600 border-gray-300">MySQL</Badge>
                  <Badge variant="outline" className="text-gray-600 border-gray-300">MongoDB</Badge>
                  <Badge variant="outline" className="text-gray-400 border-gray-200">[기술을 추가하세요]</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
