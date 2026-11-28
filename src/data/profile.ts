export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  image: string;
  links: LinkItem[];
};

// TODO: 아래는 보여 주기용 더미 값입니다. 실제 내용으로 교체하세요.
export const profile: Profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  image: "/profile.svg", // 더미 이미지 (public/ 폴더에 실제 사진을 넣고 경로 변경)
  links: [
    { id: "github", title: "GitHub", url: "https://example.com/github" },
    { id: "linkedin", title: "LinkedIn", url: "https://example.com/linkedin" },
    { id: "blog", title: "Blog", url: "https://example.com/blog" },
  ],
};
