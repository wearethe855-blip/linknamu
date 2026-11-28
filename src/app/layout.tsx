// 페이지 메타데이터(제목·설명)와 뷰포트 설정에 쓰는 타입
import type { Metadata, Viewport } from "next";
// 브라우저 탭 제목과 설명에 쓸 프로필 정보
import { profile } from "@/data/profile";
// 전체 페이지에 적용되는 전역 스타일(Tailwind, 배경, 폰트)
import "./globals.css";

// 브라우저 탭 제목과 검색·공유용 설명
export const metadata: Metadata = {
  // 탭 제목 예: "김개발 | 링크나무"
  title: `${profile.name} | 링크나무`,
  // 설명은 한 줄 소개를 그대로 사용
  description: profile.bio,
};

// 모바일에서 화면 폭에 맞게 보이도록 하는 설정
export const viewport: Viewport = {
  // 기기 화면 폭을 페이지 폭으로 사용
  width: "device-width",
  // 처음 열 때 확대 없이 1배로 표시
  initialScale: 1,
};

// 첫 화면이 그려지기 전에 테마를 적용해 깜빡임을 막는 스크립트 (저장된 값 > 시스템 설정 순으로 결정)
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

// 모든 페이지를 감싸는 최상위 레이아웃
export default function RootLayout({
  // 각 페이지의 내용이 children 으로 들어옴
  children,
}: Readonly<{
  // children 은 React 요소
  children: React.ReactNode;
}>) {
  // html 뼈대를 그려서 돌려줌
  return (
    // 문서 언어는 한국어, 테마 스크립트가 class를 바꿔도 경고가 나지 않게 함
    <html lang="ko" suppressHydrationWarning>
      {/* 문서 머리: 스크립트와 폰트를 불러옴 */}
      <head>
        {/* 위의 테마 스크립트를 가장 먼저 실행 */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* 폰트 서버(jsDelivr)에 미리 연결해 폰트를 더 빨리 받음 */}
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        {/* Pretendard: 한글용 둥근 산세리프. 쓰인 글자만 내려받는 dynamic-subset 버전 */}
        <link
          // 스타일시트로 불러옴
          rel="stylesheet"
          // Pretendard 가변 폰트 CSS 주소
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      {/* 본문: 글자 가장자리를 부드럽게 하고 페이지 내용을 넣음 */}
      <body className="antialiased">{children}</body>
    </html>
  );
}
