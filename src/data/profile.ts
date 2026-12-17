export type LinkItem = {
  /** 클릭 수 집계에 쓰이는 고유 ID (변경하면 집계가 초기화됩니다) */
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 기준 경로 또는 next.config.ts에 허용된 외부 URL */
  image: string;
  links: LinkItem[];
};

export const profile: Profile = {
  name: "민상기",
  bio: "클로드 배우기 중",
  image: "/profile.svg",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com" },
    { id: "blog", title: "블로그", url: "https://velog.io" },
    { id: "instagram", title: "Instagram", url: "https://instagram.com" },
    { id: "youtube", title: "YouTube", url: "https://youtube.com" },
  ],
};

export const linkIds = new Set(profile.links.map((link) => link.id));
