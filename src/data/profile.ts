// 링크 카드 하나에 들어가는 정보의 형태
export type LinkItem = {
  // 클릭 수를 DB에 저장할 때 쓰는 고유 이름 (바꾸면 기존 클릭 수와 연결이 끊김)
  id: string;
  // 카드에 보이는 링크 제목
  title: string;
  // 카드를 눌렀을 때 이동할 주소 (https:// 또는 mailto:)
  url: string;
  // 제목 앞에 표시할 이모지 (없어도 됨)
  emoji?: string;
};

// 페이지 전체에 보여줄 프로필 정보의 형태
export type Profile = {
  // 굵게 표시되는 이름
  name: string;
  // 이름 아래 한 줄 소개
  bio: string;
  // 원형 프로필 사진 경로 (public/ 폴더 기준)
  image: string;
  // 화면에 순서대로 보여줄 링크 카드 목록
  links: LinkItem[];
};

// 실제로 화면에 보여줄 내 프로필 데이터
export const profile: Profile = {
  // 이름
  name: "김개발",
  // 한 줄 소개
  bio: "풀스택 개발자 | 요즘은 AI 개발에 관심이 많아요",
  // public/profile2.png 이미지를 프로필 사진으로 사용
  image: "/profile2.png",
  // 링크 카드 목록 (위에서부터 이 순서대로 표시)
  links: [
    // 1번 카드: 깃허브 프로필
    { id: "github", title: "깃허브", url: "https://github.com/wearethe855-blip/", emoji: "🐙" },
    // 2번 카드: 블로그
    { id: "blog", title: "블로그", url: "https://section.blog.naver.com/", emoji: "✨" },
    // 3번 카드: 이메일 (mailto: 는 방문자의 메일 앱을 열어 줌)
    { id: "email", title: "이메일", url: "mailto:wearethe855@gmail.com", emoji: "✉️" },
  ],
};
