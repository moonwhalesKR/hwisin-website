// 네비게이션 아이템 타입
export interface NavItem {
  href: string;
  label: string;
}

// 회사 정보 타입
export interface CompanyInfo {
  name: string;
  businessNumber: string;
  ceo: string;
  address: string;
  phone: string;
  email: string;
  businessTypes: string[];
  businessItems: string[];
}

// 섹션 Props 타입
export interface SectionProps {
  title?: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
}

// 서비스 카드 타입
export interface ServiceCard {
  title: string;
  description: string;
  href: string;
  icon?: string;
}

// 포트폴리오 프로젝트 타입
export interface Project {
  id: string;
  title: string;
  description: string;
  image?: string;
  techStack: string[];
  link?: string;
}
