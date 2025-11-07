import { Metadata } from 'next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export const metadata: Metadata = {
  title: '강의 | 휘신',
  description: '프로그래밍 전문 강의를 제공하는 휘신입니다. 실무 중심의 체계적인 커리큘럼으로 여러분의 성장을 돕습니다.',
  keywords: ['프로그래밍 강의', '코딩 교육', '휘신', 'IT 교육'],
  openGraph: {
    title: '강의 | 휘신',
    description: '프로그래밍 전문 강의를 제공하는 휘신입니다. 실무 중심의 체계적인 커리큘럼으로 여러분의 성장을 돕습니다.',
    url: 'https://hwisin.com/lecture',
    siteName: '휘신',
    locale: 'ko_KR',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: '강의 | 휘신',
    description: '프로그래밍 전문 강의를 제공하는 휘신입니다. 실무 중심의 체계적인 커리큘럼으로 여러분의 성장을 돕습니다.',
  },
};

const courses = [
  {
    title: '웹 개발 기초',
    level: '초급',
    description: '[과목 설명을 입력하세요]',
    topics: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    title: '프론트엔드 심화',
    level: '중급',
    description: '[과목 설명을 입력하세요]',
    topics: ['React', 'Next.js', 'TypeScript'],
  },
  {
    title: '백엔드 개발',
    level: '중급',
    description: '[과목 설명을 입력하세요]',
    topics: ['Node.js', 'Database', 'API'],
  },
  {
    title: '풀스택 마스터',
    level: '고급',
    description: '[과목 설명을 입력하세요]',
    topics: ['Full Stack', 'DevOps', 'Cloud'],
  },
];

const features = [
  {
    title: '실무 중심 교육',
    description: '실제 프로젝트 경험을 바탕으로 한 실무 중심의 커리큘럼',
  },
  {
    title: '1:1 멘토링',
    description: '개인별 학습 수준에 맞춘 맞춤형 지도',
  },
  {
    title: '프로젝트 실습',
    description: '이론과 실습을 병행한 포트폴리오 제작',
  },
  {
    title: '취업 지원',
    description: '이력서 작성부터 면접 준비까지 체계적인 취업 지원',
  },
];

export default function LecturePage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      {/* 페이지 제목 */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">강의</h1>
        <p className="text-lg text-gray-600">
          실무 경험이 풍부한 전문 강사진의 체계적인 프로그래밍 교육 프로그램
        </p>
      </div>

      {/* 강의 소개 */}
      <section className="mb-12">
        <Card className="bg-gray-50 border-gray-200">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-gray-900">강의 소개</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 leading-relaxed mb-4">
              휘신의 프로그래밍 강의는 단순히 문법을 배우는 것이 아닌, 실제 현업에서 사용되는 기술과 개발 프로세스를 경험할 수 있도록 설계되었습니다.
            </p>
            <p className="text-gray-700 leading-relaxed">
              [강의에 대한 추가 설명을 입력하세요. 예: 소규모 클래스로 진행되어 개별 학생에게 충분한 관심과 지도를 제공합니다.]
            </p>
          </CardContent>
        </Card>
      </section>

      {/* 강의 특징 */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">강의 특징</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-gray-200 hover:border-gray-300 transition-colors">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-gray-900">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* 과목 목록 */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">과목 목록</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {courses.map((course, index) => (
            <Card key={index} className="border-gray-200 hover:border-gray-300 transition-colors">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-xl font-semibold text-gray-900">{course.title}</CardTitle>
                  <Badge variant="outline" className="text-gray-600 border-gray-300">
                    {course.level}
                  </Badge>
                </div>
                <CardDescription className="text-gray-600">{course.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm font-semibold text-gray-900 mb-2">주요 학습 주제</p>
                <div className="flex flex-wrap gap-2">
                  {course.topics.map((topic, topicIndex) => (
                    <Badge key={topicIndex} variant="outline" className="text-gray-600 border-gray-300">
                      {topic}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* 커리큘럼 */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">커리큘럼 예시</h2>
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-gray-900">웹 개발 기초 과정 (예시)</CardTitle>
            <CardDescription className="text-gray-600">총 12주 과정</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="border-l-4 border-gray-300 pl-4">
                <p className="font-semibold text-gray-900">Week 1-3: HTML & CSS 기초</p>
                <p className="text-sm text-gray-600">[세부 내용을 입력하세요]</p>
              </div>
              <div className="border-l-4 border-gray-300 pl-4">
                <p className="font-semibold text-gray-900">Week 4-6: JavaScript 기초</p>
                <p className="text-sm text-gray-600">[세부 내용을 입력하세요]</p>
              </div>
              <div className="border-l-4 border-gray-300 pl-4">
                <p className="font-semibold text-gray-900">Week 7-9: JavaScript 심화</p>
                <p className="text-sm text-gray-600">[세부 내용을 입력하세요]</p>
              </div>
              <div className="border-l-4 border-gray-300 pl-4">
                <p className="font-semibold text-gray-900">Week 10-12: 프로젝트 실습</p>
                <p className="text-sm text-gray-600">[세부 내용을 입력하세요]</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* 수강 안내 */}
      <section className="mb-12">
        <Card className="bg-gray-50">
          <CardHeader>
            <CardTitle className="text-2xl">수강 안내</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="font-medium text-gray-900 mb-2">수강 대상</p>
              <p className="text-gray-600">[수강 대상을 입력하세요. 예: 프로그래밍을 처음 접하는 입문자부터 실력 향상을 원하는 개발자까지]</p>
            </div>
            <div>
              <p className="font-medium text-gray-900 mb-2">수강 기간</p>
              <p className="text-gray-600">[수강 기간을 입력하세요. 예: 과정별 8주~16주]</p>
            </div>
            <div>
              <p className="font-medium text-gray-900 mb-2">강의 시간</p>
              <p className="text-gray-600">[강의 시간을 입력하세요. 예: 평일 저녁 또는 주말 오전/오후]</p>
            </div>
            <div>
              <p className="font-medium text-gray-900 mb-2">수강료</p>
              <p className="text-gray-600">[수강료를 입력하세요. 예: 과정별 상이, 문의 주시면 자세히 안내드립니다.]</p>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
