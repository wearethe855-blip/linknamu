// 크기 최적화와 지연 로딩을 해 주는 Next.js 이미지 컴포넌트
import Image from "next/image";

// 부모에게서 받는 값: 이름, 한 줄 소개, 사진 경로
type Props = { name: string; bio: string; image: string };

// 원형 프로필 사진 + 이름 + 소개를 그리는 컴포넌트
export default function ProfileHeader({ name, bio, image }: Props) {
  // 프로필 영역을 그려서 돌려줌
  return (
    // 세로로 쌓고 가운데 정렬
    <header className="flex flex-col items-center text-center">
      {/* 흰 테두리 + 부드러운 그림자로 살짝 떠 있는 입체감 */}
      <div className="rounded-full bg-gradient-to-br from-white to-orange-100/80 p-1.5 shadow-[0_18px_40px_-14px_rgba(170,90,50,0.45)] dark:from-stone-600 dark:to-stone-800 dark:shadow-[0_18px_40px_-14px_rgba(0,0,0,0.7)]">
        {/* 원형 틀: 모바일 112px, 큰 화면 128px, 틀 밖으로 나간 부분은 잘라냄 */}
        <div className="h-28 w-28 overflow-hidden rounded-full sm:h-32 sm:w-32">
          {/* 프로필 사진 */}
          <Image
            // 사진 경로
            src={image}
            // 사진을 볼 수 없을 때 대신 읽어 줄 설명
            alt={`${name} 프로필 사진`}
            // 기준 너비(px)
            width={128}
            // 기준 높이(px)
            height={128}
            // 첫 화면에 바로 보이므로 우선 로딩
            priority
            // 원본 이미지의 바깥 여백을 잘라내도록 1.25배 확대해 원을 꽉 채움
            className="h-full w-full scale-[1.25] object-cover"
          />
        </div>
      </div>
      {/* 이름: 크고 굵게 */}
      <h1 className="mt-6 text-2xl font-bold tracking-tight">{name}</h1>
      {/* 한 줄 소개: 조금 작고 연한 색 */}
      <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-stone-500 dark:text-stone-400">
        {/* 소개 문구 */}
        {bio}
      </p>
    </header>
  );
}
