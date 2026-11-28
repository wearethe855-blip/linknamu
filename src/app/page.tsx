// 화면에 보여줄 프로필 데이터
import { profile } from "@/data/profile";
// 원형 사진 + 이름 + 소개 영역
import ProfileHeader from "@/components/ProfileHeader";
// 링크 카드 목록 (클릭 수 포함)
import LinkList from "@/components/LinkList";
// 오른쪽 위 다크모드 전환 버튼
import ThemeToggle from "@/components/ThemeToggle";

// 메인 페이지. wireframe.png 구조: 원형 프로필 사진 → 이름 → 한 줄 소개 → 링크 카드 세로 목록
export default function Home() {
  // 페이지 화면을 그려서 돌려줌
  return (
    // 가운데 정렬된 좁은 세로 영역 (최대 폭 416px, 좌우·위아래 여백 넉넉히)
    <main className="mx-auto flex min-h-screen w-full max-w-[26rem] flex-col items-center px-7 pb-16 pt-20 sm:pt-24">
      {/* 다크모드 전환 버튼 (화면 오른쪽 위에 고정) */}
      <ThemeToggle />

      {/* 상단: 원형 프로필 사진 + 이름 + 한 줄 소개 */}
      <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />

      {/* 하단: 링크 카드 목록 (세로 배치), 화면 낭독기에는 "링크 목록"으로 안내 */}
      <nav aria-label="링크 목록" className="mt-12 w-full">
        {/* 클릭 수는 페이지가 열린 뒤 브라우저에서 한 번에 받아와 갱신 */}
        <LinkList links={profile.links} />
      </nav>
    </main>
  );
}
