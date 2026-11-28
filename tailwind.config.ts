// Tailwind 설정 객체의 타입
import type { Config } from "tailwindcss";

// Tailwind CSS 설정
const config: Config = {
  // <html>에 dark 클래스가 있을 때 dark: 스타일을 적용 (다크모드 버튼으로 전환)
  darkMode: "class",
  // Tailwind 클래스를 찾아볼 파일들 (여기서 쓰인 클래스만 CSS에 포함됨)
  content: [
    // pages 폴더의 파일
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    // 컴포넌트 파일
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    // app 폴더(페이지·레이아웃)의 파일
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  // 기본 디자인 값(색상, 간격 등) 설정
  theme: {
    // 기본값에 추가할 값 (지금은 없음)
    extend: {
    },
  },
  // 추가 플러그인 (지금은 없음)
  plugins: [],
};
// 설정을 내보내 Tailwind가 읽게 함
export default config;
