export type LinkItem = {
  id: string;
  title: string;
  url: string;
  emoji?: string; // 제목 앞에 표시할 이모지
};

export type Profile = {
  name: string;
  bio: string;
  image: string;
  links: LinkItem[];
};

export const profile: Profile = {
  name: "김개발",
  bio: "풀스택 개발자 | 요즘은 AI 개발에 관심이 많아요",
  image: "/profile2.png",
  links: [
    { id: "github", title: "깃허브", url: "https://github.com/wearethe855-blip/", emoji: "🐙" },
    { id: "blog", title: "블로그", url: "https://section.blog.naver.com/", emoji: "✨" },
    { id: "email", title: "이메일", url: "mailto:wearethe855@gmail.com", emoji: "✉️" },
  ],
};
