import { profile } from "@/data/profile";
import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import ThemeToggle from "@/components/ThemeToggle";

// wireframe.png 구조: 원형 프로필 사진 → 이름 → 한 줄 소개 → 링크 카드 세로 목록
export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-[26rem] flex-col items-center px-7 pb-16 pt-20 sm:pt-24">
      <ThemeToggle />

      {/* 상단: 원형 프로필 사진 + 이름 + 한 줄 소개 */}
      <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />

      {/* 하단: 링크 카드 목록 (세로 배치) */}
      <nav aria-label="링크 목록" className="mt-12 w-full">
        {/* 클릭 수는 페이지가 열린 뒤 브라우저에서 한 번에 받아와 갱신 */}
        <LinkList links={profile.links} />
      </nav>
    </main>
  );
}
