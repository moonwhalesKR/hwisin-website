import { COMPANY_INFO } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-3 text-sm text-gray-600">
          {/* 회사명 및 대표 */}
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <span className="font-semibold text-gray-900">
              {COMPANY_INFO.name}
            </span>
            <span>대표: {COMPANY_INFO.ceo}</span>
            <span>사업자등록번호: {COMPANY_INFO.businessNumber}</span>
          </div>

          {/* 주소 */}
          <div>
            <span className="text-gray-500">주소: </span>
            {COMPANY_INFO.address}
          </div>

          {/* 연락처 */}
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className="hover:text-primary-500 transition-colors"
            >
              전화: {COMPANY_INFO.phone}
            </a>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="hover:text-primary-500 transition-colors"
            >
              이메일: {COMPANY_INFO.email}
            </a>
          </div>

          {/* 업종 */}
          <div className="pt-2 text-xs text-gray-500">
            <div>업종: {COMPANY_INFO.businessTypes.join(", ")}</div>
          </div>

          {/* Copyright */}
          <div className="pt-4 text-xs text-gray-400 border-t border-gray-200">
            © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights
            reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
