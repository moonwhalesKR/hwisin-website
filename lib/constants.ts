import { CompanyInfo, NavItem } from "@/types";

// 회사 정보
export const COMPANY_INFO: CompanyInfo = {
  name: "휘신",
  businessNumber: "864-53-01049",
  ceo: "정휘",
  address: "인천광역시 서구 청라커낼로288번길 8-10, 1동 1003호",
  phone: "010-5720-3066",
  email: "hwisin2025@gmail.com",
  businessTypes: ["정보통신업", "도매 및 소매업"],
  businessItems: [
    "컴퓨터 시스템 통합 자문 및 구축 서비스업",
    "전자상거래 소매업",
    "응용 소프트웨어 개발 및 공급업",
    "시스템 소프트웨어 개발 및 공급업",
    "컴퓨터 프로그래밍 서비스업",
    "프로그래밍 강의",
  ],
} as const;

// 네비게이션 메뉴
export const NAV_ITEMS: NavItem[] = [
  { href: "/about", label: "회사소개" },
  { href: "/si", label: "SI" },
  { href: "/lecture", label: "강의" },
  { href: "/tutoring", label: "과외" },
  { href: "/portfolio", label: "포트폴리오" },
  { href: "/resume", label: "이력" },
  { href: "/contact", label: "연락처" },
] as const;

// 사이트 메타데이터
export const SITE_METADATA = {
  title: "휘신 | IT 솔루션 & 프로그래밍 교육",
  description:
    "시스템 통합부터 프로그래밍 교육까지, 혁신적인 IT 솔루션과 교육 서비스를 제공합니다.",
  keywords: [
    "SI",
    "시스템통합",
    "프로그래밍강의",
    "과외",
    "소프트웨어개발",
    "IT컨설팅",
    "휘신",
  ],
  url: "https://hwisin.com", // 배포 시 실제 도메인으로 변경
  ogImage: "/og-image.png", // 추후 이미지 추가
} as const;

// 서비스 카드 정보 (홈 페이지용)
export const SERVICE_CARDS = [
  {
    title: "SI 사업",
    description: "컴퓨터 시스템 통합 자문 및 구축 서비스",
    href: "/si",
    icon: "💼",
  },
  {
    title: "강의",
    description: "프로그래밍 강의 및 교육 프로그램",
    href: "/lecture",
    icon: "📚",
  },
  {
    title: "과외",
    description: "1:1 맞춤형 프로그래밍 과외",
    href: "/tutoring",
    icon: "👨‍🏫",
  },
  {
    title: "포트폴리오",
    description: "프로젝트 실적 및 작업 사례",
    href: "/portfolio",
    icon: "🎯",
  },
] as const;
