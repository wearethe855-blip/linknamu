// PostCSS 설정: CSS를 빌드할 때 거치는 플러그인 목록
// 바로 아래 @type 줄은 이 객체가 PostCSS 설정임을 편집기에 알려 자동완성을 받기 위한 타입 표시
/** @type {import('postcss-load-config').Config} */
const config = {
  // 사용할 플러그인
  plugins: {
    // Tailwind 클래스를 실제 CSS로 바꿔 주는 플러그인
    tailwindcss: {},
  },
};

// 설정을 내보내 Next.js 빌드가 읽게 함
export default config;
