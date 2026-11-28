import { profile } from "@/data/profile";
import { getClickCounts, isDbConfigured } from "@/lib/mongodb";
import ProfileHeader from "@/components/ProfileHeader";
import LinkCard from "@/components/LinkCard";
import ThemeToggle from "@/components/ThemeToggle";

// 클릭 수를 매 요청마다 최신으로 보여주기 위해 동적 렌더링
export const dynamic = "force-dynamic";

// wireframe.png 구조: 원형 프로필 사진 → 이름 → 한 줄 소개 → 링크 카드 세로 목록
export default async function Home() {
  const counts = await getClickCounts();

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-[26rem] flex-col items-center px-7 pb-16 pt-20 sm:pt-24">
      <ThemeToggle />

      {/* 상단: 원형 프로필 사진 + 이름 + 한 줄 소개 */}
      <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />

      {/* 하단: 링크 카드 목록 (세로 배치) */}
      <nav aria-label="링크 목록" className="mt-12 w-full">
        <ul className="flex flex-col gap-4">
          {profile.links.map((link) => (
            <li key={link.id}>
              <LinkCard
                link={link}
                initialCount={isDbConfigured ? counts[link.id] ?? 0 : undefined}
              />
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
