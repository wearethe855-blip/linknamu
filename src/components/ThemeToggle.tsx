// 브라우저에서 실행되는 컴포넌트 (클릭과 localStorage를 쓰기 때문)
"use client";

// 상태 저장(useState)과 화면 표시 후 작업(useEffect)용 React 훅
import { useEffect, useState } from "react";

// 라이트/다크 모드를 전환하는 버튼
export default function ThemeToggle() {
  // 지금 다크 모드인지 (null = 아직 확인 전)
  const [dark, setDark] = useState<boolean | null>(null);

  // 화면이 뜬 뒤, 현재 적용된 테마를 읽어 버튼 상태를 맞춤
  useEffect(() => {
    // <html>에 dark 클래스가 있으면 다크 모드
    setDark(document.documentElement.classList.contains("dark"));
    // 처음 한 번만 실행
  }, []);

  // 버튼을 누르면 테마를 반대로 바꾸는 함수
  const toggle = () => {
    // 바뀔 테마 (다크 ↔ 라이트)
    const next = !dark;
    // 버튼 아이콘을 갱신
    setDark(next);
    // <html>의 dark 클래스를 켜거나 꺼서 실제 화면 색을 바꿈
    document.documentElement.classList.toggle("dark", next);
    // 다음 방문 때도 유지되도록 브라우저에 저장
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  // 버튼을 그려서 돌려줌
  return (
    // 다크모드 전환 버튼
    <button
      // 폼 제출용이 아닌 일반 버튼
      type="button"
      // 누르면 테마 전환
      onClick={toggle}
      // 화면 낭독기에 읽어 줄 버튼 설명
      aria-label={dark ? "라이트 모드로 전환" : "다크 모드로 전환"}
      // 오른쪽 위에 고정된 40px 원형 글래스 버튼
      className="fixed right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-white/45 text-base shadow-[0_6px_20px_-10px_rgba(120,70,40,0.35)] backdrop-blur-xl transition duration-300 hover:bg-white/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300/70 dark:border-white/10 dark:bg-white/[0.06] dark:hover:bg-white/[0.1]"
    >
      {/* 아이콘: 확인 전 ◐, 다크 모드면 해(라이트로 가기), 라이트 모드면 달(다크로 가기) */}
      <span aria-hidden>{dark === null ? "◐" : dark ? "☀️" : "🌙"}</span>
    </button>
  );
}
