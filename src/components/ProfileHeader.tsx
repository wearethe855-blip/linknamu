import Image from "next/image";

type Props = { name: string; bio: string; image: string };

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 흰 테두리 + 부드러운 그림자로 살짝 떠 있는 입체감 */}
      <div className="rounded-full bg-gradient-to-br from-white to-orange-100/80 p-1.5 shadow-[0_18px_40px_-14px_rgba(170,90,50,0.45)] dark:from-stone-600 dark:to-stone-800 dark:shadow-[0_18px_40px_-14px_rgba(0,0,0,0.7)]">
        {/* 원본 이미지의 바깥 여백을 잘라내도록 1.25배 확대해 원을 꽉 채움 */}
        <div className="h-28 w-28 overflow-hidden rounded-full sm:h-32 sm:w-32">
          <Image
            src={image}
            alt={`${name} 프로필 사진`}
            width={128}
            height={128}
            priority
            className="h-full w-full scale-[1.25] object-cover"
          />
        </div>
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-stone-500 dark:text-stone-400">
        {bio}
      </p>
    </header>
  );
}
