import { Metadata } from 'next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, Clock, MessageCircle, FileText } from 'lucide-react';

export const metadata: Metadata = {
  title: '과외 | 휘신',
  description: '1:1 맞춤형 프로그래밍 과외를 제공합니다. 개인의 수준과 목표에 맞춘 체계적인 학습 프로그램.',
  keywords: ['프로그래밍 과외', '코딩 과외', '휘신', '1:1 과외'],
  openGraph: {
    title: '과외 | 휘신',
    description: '1:1 맞춤형 프로그래밍 과외를 제공합니다. 개인의 수준과 목표에 맞춘 체계적인 학습 프로그램.',
    url: 'https://hwisin.com/tutoring',
    siteName: '휘신',
    locale: 'ko_KR',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: '과외 | 휘신',
    description: '1:1 맞춤형 프로그래밍 과외를 제공합니다. 개인의 수준과 목표에 맞춘 체계적인 학습 프로그램.',
  },
};

const subjects = [
  {
    category: '프로그래밍 기초',
    topics: ['Python', 'Java', 'C/C++', 'JavaScript'],
  },
  {
    category: '웹 개발',
    topics: ['HTML/CSS', 'React', 'Node.js', 'Database'],
  },
  {
    category: '앱 개발',
    topics: ['Flutter', 'React Native', 'Swift', 'Kotlin'],
  },
  {
    category: '자료구조 & 알고리즘',
    topics: ['코딩테스트', '알고리즘 문제풀이', '자료구조'],
  },
];

const features = [
  {
    title: '1:1 맞춤 교육',
    description: '학생의 수준과 목표에 맞춘 개인별 커리큘럼',
  },
  {
    title: '유연한 시간',
    description: '학생의 스케줄에 맞춰 조정 가능한 수업 시간',
  },
  {
    title: '실시간 피드백',
    description: '즉각적인 코드 리뷰와 개선 방향 제시',
  },
  {
    title: '과제 관리',
    description: '체계적인 과제 제출 및 피드백 시스템',
  },
];

const featureIcons = [User, Clock, MessageCircle, FileText];

const targetStudents = [
  {
    title: '프로그래밍 입문자',
    description: '처음 코딩을 시작하는 분들을 위한 기초부터 탄탄한 교육',
  },
  {
    title: '취업 준비생',
    description: '코딩테스트 대비 및 실무 프로젝트 경험',
  },
  {
    title: '전공자/비전공자',
    description: '전공자는 심화 학습, 비전공자는 기초부터 체계적 학습',
  },
  {
    title: '직장인',
    description: '커리어 전환 또는 실무 능력 향상을 원하는 분',
  },
];

export default function TutoringPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      {/* 페이지 제목 */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">과외</h1>
        <p className="text-lg text-gray-600">
          개인의 수준과 목표에 맞춘 1:1 맞춤형 프로그래밍 과외
        </p>
      </div>

      {/* 과외 소개 */}
      <section className="mb-12">
        <Card className="bg-gray-50 border-gray-200">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-gray-900">과외 소개</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 leading-relaxed mb-4">
              휘신의 프로그래밍 과외는 학생 개개인의 학습 속도와 이해도에 맞춘 완전 맞춤형 교육입니다.
              실무 경험이 풍부한 전문 강사가 1:1로 지도하여 효율적인 학습이 가능합니다.
            </p>
            <p className="text-gray-700 leading-relaxed">
              [과외에 대한 추가 설명을 입력하세요. 예: 온라인/오프라인 모두 가능하며, 학생의 편의에 따라 진행 방식을 선택할 수 있습니다.]
            </p>
          </CardContent>
        </Card>
      </section>

      {/* 과외 특징 */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">과외 특징</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => {
            const Icon = featureIcons[index];
            return (
              <Card key={index} className="border-gray-200 hover:border-gray-300 transition-colors">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-gray-400" />
                    <CardTitle className="text-xl font-semibold text-gray-900">{feature.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* 대상 */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">수강 대상</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {targetStudents.map((target, index) => (
            <Card key={index} className="border-gray-200 hover:border-gray-300 transition-colors">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-gray-900">{target.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{target.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* 과목 */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">과외 과목</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {subjects.map((subject, index) => (
            <Card key={index} className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-gray-900">{subject.category}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {subject.topics.map((topic, topicIndex) => (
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

      {/* 진행 방식 */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">진행 방식</h2>
        <Card className="border-gray-200">
          <CardContent className="pt-6">
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-100 text-gray-900 flex items-center justify-center font-bold">
                  1
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-1">상담 및 목표 설정</p>
                  <p className="text-sm text-gray-600">[세부 내용을 입력하세요. 예: 학생의 현재 수준과 목표를 파악하여 맞춤형 커리큘럼 설계]</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-100 text-gray-900 flex items-center justify-center font-bold">
                  2
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-1">기초 개념 학습</p>
                  <p className="text-sm text-gray-600">[세부 내용을 입력하세요. 예: 이론 설명과 함께 실습을 통한 개념 이해]</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-100 text-gray-900 flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-1">실전 문제 풀이</p>
                  <p className="text-sm text-gray-600">[세부 내용을 입력하세요. 예: 다양한 난이도의 문제를 풀며 실력 향상]</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-100 text-gray-900 flex items-center justify-center font-bold">
                  4
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-1">프로젝트 실습</p>
                  <p className="text-sm text-gray-600">[세부 내용을 입력하세요. 예: 실제 프로젝트를 진행하며 포트폴리오 완성]</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* 수업 안내 */}
      <section className="mb-12">
        <Card className="bg-gray-50">
          <CardHeader>
            <CardTitle className="text-2xl">수업 안내</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="font-medium text-gray-900 mb-2">수업 형태</p>
              <p className="text-gray-600">[수업 형태를 입력하세요. 예: 온라인(Zoom, Google Meet) 또는 오프라인(협의 가능)]</p>
            </div>
            <div>
              <p className="font-medium text-gray-900 mb-2">수업 시간</p>
              <p className="text-gray-600">[수업 시간을 입력하세요. 예: 1회 2시간, 주 2-3회]</p>
            </div>
            <div>
              <p className="font-medium text-gray-900 mb-2">수업 기간</p>
              <p className="text-gray-600">[수업 기간을 입력하세요. 예: 최소 1개월~, 학생과 협의하여 조정]</p>
            </div>
            <div>
              <p className="font-medium text-gray-900 mb-2">과외비</p>
              <p className="text-gray-600">[과외비를 입력하세요. 예: 과목 및 수준에 따라 상이, 문의 주시면 자세히 안내드립니다.]</p>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
