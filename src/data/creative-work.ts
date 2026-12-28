export type BrandProject = {
  title: string;
  era: string;
  image: string;
  alt: string;
  links: { label: string; url: string }[];
};

export type WallItem = { title: string; url: string; image: string; alt: string };

export const brandProjects: BrandProject[] = [
  {
    title: "Meta Quest, Ray-Ban Meta & Horizon",
    era: "2023 – 2026 · META",
    image: "https://i.ytimg.com/vi/WBfAcp5AWbE/hqdefault.jpg",
    alt: "Meta campaign video 1",
    links: [
      {
        label: "Video 1",
        url: "https://www.youtube.com/watch?v=WBfAcp5AWbE",
      },
      {
        label: "Video 2",
        url: "https://www.youtube.com/watch?v=GgGKUOqufM8",
      },
      {
        label: "Post 1",
        url: "https://www.instagram.com/metaquest/",
      },
      {
        label: "Post 2",
        url: "https://www.instagram.com/meta/",
      },
    ],
  },
  {
    title: "DraftKings · 500K+ Community",
    era: "2025 – 2026 · DRAFTKINGS",
    image: "https://i.ytimg.com/vi/3liw8zxtH5U/hqdefault.jpg",
    alt: "DraftKings video 1",
    links: [
      {
        label: "Video 1",
        url: "https://www.youtube.com/watch?v=3liw8zxtH5U",
      },
      {
        label: "Video 2",
        url: "https://www.youtube.com/watch?v=DFTYGRdLrgM",
      },
      {
        label: "Post 1",
        url: "https://x.com/DraftKings",
      },
      {
        label: "Post 2",
        url: "https://www.instagram.com/draftkings/",
      },
    ],
  },
  {
    title: "REVENGE · 450K+ Players",
    era: "2023 – 2025 · EVERREACH LABS",
    image: "https://i.ytimg.com/vi/ZNQokeNG2FM/hqdefault.jpg",
    alt: "REVENGE teaser thumbnail",
    links: [
      {
        label: "Video 1",
        url: "https://www.youtube.com/watch?v=ZNQokeNG2FM",
      },
      {
        label: "Post 1",
        url: "https://x.com/EverreachLabs",
      },
    ],
  },
  {
    title: "Upland · 600K+ Users",
    era: "2021 – 2022 · UPLAND.ME",
    image: "https://i.ytimg.com/vi/92SVPOCEGf0/hqdefault.jpg",
    alt: "Upland 2022 video 1",
    links: [
      {
        label: "Video 1",
        url: "https://www.youtube.com/watch?v=92SVPOCEGf0",
      },
      {
        label: "Video 2",
        url: "https://www.youtube.com/watch?v=PrsfSg19dSQ",
      },
      {
        label: "Post 1",
        url: "https://x.com/UplandMe",
      },
      {
        label: "Post 2",
        url: "https://www.instagram.com/upland.me/",
      },
    ],
  },
  {
    title: "Forza · Community & Content",
    era: "2018 – 2019 · MICROSOFT",
    image: "https://i.ytimg.com/vi/CKSVmuiG0uE/hqdefault.jpg",
    alt: "Forza 2018 video 1",
    links: [
      {
        label: "Video 1",
        url: "https://www.youtube.com/watch?v=CKSVmuiG0uE",
      },
      {
        label: "Video 2",
        url: "https://www.youtube.com/watch?v=6gAXaI2AGOA",
      },
      {
        label: "Post 1",
        url: "https://x.com/ForzaMotorsport",
      },
      {
        label: "Post 2",
        url: "https://www.instagram.com/forzamotorsport/",
      },
    ],
  },
];

/** Tiles in the scrolling wall, dealt left to right across four columns. */
export const wallItems: WallItem[] = [
  {
    title: "Plan B One-Step",
    url: "https://www.instagram.com/planbonestep/p/DeiCRnylTY6/",
    image: "/images/creative-instagram/post-1.jpg",
    alt: "Plan B One-Step Instagram post",
  },
  {
    title: "Plan B One-Step",
    url: "https://www.instagram.com/planbonestep/p/DefUTPSlHWF/",
    image: "/images/creative-instagram/post-2.jpg",
    alt: "Plan B One-Step Instagram post",
  },
  {
    title: "Plan B One-Step",
    url: "https://www.instagram.com/planbonestep/p/DbJP2ADFc6O/",
    image: "/images/creative-instagram/post-3.jpg",
    alt: "Plan B One-Step Instagram post",
  },
  {
    title: "Plan B One-Step",
    url: "https://www.instagram.com/planbonestep/reel/DhTZuABs298/",
    image: "/images/creative-instagram/post-4.jpg",
    alt: "Plan B One-Step Instagram post",
  },
  {
    title: "Plan B One-Step",
    url: "https://www.instagram.com/planbonestep/p/DhQXsm1FhaQ/",
    image: "/images/creative-instagram/post-5.jpg",
    alt: "Plan B One-Step Instagram post",
  },
  {
    title: "DFW Airport",
    url: "https://www.instagram.com/dfwairport/reel/DhOExceNvXh/",
    image: "/images/creative-instagram/post-6.jpg",
    alt: "DFW Airport Instagram post",
  },
  {
    title: "DFW Airport",
    url: "https://www.instagram.com/dfwairport/reel/DhfuIf_B5a7/",
    image: "/images/creative-instagram/post-7.jpg",
    alt: "DFW Airport Instagram post",
  },
  {
    title: "DFW Airport",
    url: "https://www.instagram.com/dfwairport/p/DhfuIPiD3Jr/",
    image: "/images/creative-instagram/post-8.jpg",
    alt: "DFW Airport Instagram post",
  },
  {
    title: "DFW Airport",
    url: "https://www.instagram.com/dfwairport/p/DhdM4GWDRlG/",
    image: "/images/creative-instagram/post-9.jpg",
    alt: "DFW Airport Instagram post",
  },
  {
    title: "Nyan Heroes",
    url: "https://www.instagram.com/nyanheroes/p/C-Pm6UYBzH0/",
    image: "/images/creative-instagram/post-10.jpg",
    alt: "Nyan Heroes Instagram post",
  },
  {
    title: "Nyan Heroes",
    url: "https://www.instagram.com/nyanheroes/reel/C2za84Qs2CC/",
    image: "/images/creative-instagram/post-11.jpg",
    alt: "Nyan Heroes Instagram post",
  },
  {
    title: "Nyan Heroes",
    url: "https://www.instagram.com/nyanheroes/reel/DI1FqsJuqKe/",
    image: "/images/creative-instagram/post-12.jpg",
    alt: "Nyan Heroes Instagram post",
  },
  {
    title: "Nyan Heroes",
    url: "https://www.instagram.com/nyanheroes/reel/DIMhN8vT8jw/",
    image: "/images/creative-instagram/post-13.jpg",
    alt: "Nyan Heroes Instagram post",
  },
  {
    title: "Everreach Labs",
    url: "https://www.instagram.com/everreachlabs/p/DQUYOEkDe6b/",
    image: "/images/creative-instagram/post-14.jpg",
    alt: "Everreach Labs Instagram post",
  },
  {
    title: "Forza",
    url: "https://www.instagram.com/forzamotorsport/reel/DJUWzpVuT7p/",
    image: "/images/creative-instagram/post-15.jpg",
    alt: "Forza Instagram post",
  },
  {
    title: "Forza",
    url: "https://www.instagram.com/forzamotorsport/reel/DJRyPo_tl7N/",
    image: "/images/creative-instagram/post-16.jpg",
    alt: "Forza Instagram post",
  },
  {
    title: "Forza",
    url: "https://www.instagram.com/forzamotorsport/p/DJRxiFosbj7/",
    image: "/images/creative-instagram/post-17.jpg",
    alt: "Forza Instagram post",
  },
  {
    title: "Forza",
    url: "https://www.instagram.com/forzamotorsport/p/DUJOVGqlOPc/",
    image: "/images/creative-instagram/post-18.jpg",
    alt: "Forza Instagram post",
  },
  {
    title: "Upland",
    url: "https://www.instagram.com/upland.me/reel/DhbKvnWRznp/",
    image: "/images/creative-instagram/post-19.jpg",
    alt: "Upland Instagram post",
  },
  {
    title: "Upland",
    url: "https://www.instagram.com/upland.me/reel/DhYQ8EhyqyG/",
    image: "/images/creative-instagram/post-20.jpg",
    alt: "Upland Instagram post",
  },
  {
    title: "Upland",
    url: "https://www.instagram.com/upland.me/reel/DhWBChnt-Hq/",
    image: "/images/creative-instagram/post-21.jpg",
    alt: "Upland Instagram post",
  },
  {
    title: "Upland",
    url: "https://www.instagram.com/upland.me/p/DhV4AijjVU6/",
    image: "/images/creative-instagram/post-22.jpg",
    alt: "Upland Instagram post",
  },
  {
    title: "Nyan Heroes",
    url: "https://www.youtube.com/watch?v=hlMUkf7Qn18",
    image: "https://i.ytimg.com/vi/hlMUkf7Qn18/hqdefault.jpg",
    alt: "Nyan Heroes video thumbnail",
  },
  {
    title: "Plan B One-Step",
    url: "https://www.youtube.com/watch?v=mFIYZUKSj0o",
    image: "https://i.ytimg.com/vi/mFIYZUKSj0o/hqdefault.jpg",
    alt: "Plan B One-Step video thumbnail",
  },
  {
    title: "DFW Airport",
    url: "https://www.youtube.com/watch?v=9Z6LuER1i0c",
    image: "https://i.ytimg.com/vi/9Z6LuER1i0c/hqdefault.jpg",
    alt: "DFW Airport video thumbnail",
  },
  {
    title: "REVENGE",
    url: "https://www.youtube.com/watch?v=ZNQokeNG2FM",
    image: "https://i.ytimg.com/vi/ZNQokeNG2FM/hqdefault.jpg",
    alt: "REVENGE video thumbnail",
  },
  {
    title: "Meta Quest",
    url: "https://www.youtube.com/watch?v=WBfAcp5AWbE",
    image: "https://i.ytimg.com/vi/WBfAcp5AWbE/hqdefault.jpg",
    alt: "Meta Quest video thumbnail",
  },
  {
    title: "DraftKings",
    url: "https://www.youtube.com/watch?v=3liw8zxtH5U",
    image: "https://i.ytimg.com/vi/3liw8zxtH5U/hqdefault.jpg",
    alt: "DraftKings video thumbnail",
  },
  {
    title: "Upland",
    url: "https://www.youtube.com/watch?v=92SVPOCEGf0",
    image: "https://i.ytimg.com/vi/92SVPOCEGf0/hqdefault.jpg",
    alt: "Upland video thumbnail",
  },
  {
    title: "Forza",
    url: "https://www.youtube.com/watch?v=CKSVmuiG0uE",
    image: "https://i.ytimg.com/vi/CKSVmuiG0uE/hqdefault.jpg",
    alt: "Forza video thumbnail",
  },
  {
    title: "Meta Horizon",
    url: "https://www.youtube.com/watch?v=GgGKUOqufM8",
    image: "https://i.ytimg.com/vi/GgGKUOqufM8/hqdefault.jpg",
    alt: "Meta Horizon video thumbnail",
  },
  {
    title: "DraftKings",
    url: "https://www.youtube.com/watch?v=DFTYGRdLrgM",
    image: "https://i.ytimg.com/vi/DFTYGRdLrgM/hqdefault.jpg",
    alt: "DraftKings video thumbnail",
  },
  {
    title: "Upland",
    url: "https://www.youtube.com/watch?v=PrsfSg19dSQ",
    image: "https://i.ytimg.com/vi/PrsfSg19dSQ/hqdefault.jpg",
    alt: "Upland video thumbnail",
  },
  {
    title: "Forza",
    url: "https://www.youtube.com/watch?v=6gAXaI2AGOA",
    image: "https://i.ytimg.com/vi/6gAXaI2AGOA/hqdefault.jpg",
    alt: "Forza video thumbnail",
  },
  {
    title: "Meta Quest",
    url: "https://www.youtube.com/watch?v=tEXlSuqhk3w",
    image: "https://i.ytimg.com/vi/tEXlSuqhk3w/hqdefault.jpg",
    alt: "Meta Quest video thumbnail",
  },
  {
    title: "DFW Airport",
    url: "https://www.youtube.com/watch?v=g0RCZ6neycA",
    image: "https://i.ytimg.com/vi/g0RCZ6neycA/hqdefault.jpg",
    alt: "DFW Airport video thumbnail",
  },
  {
    title: "Plan B One-Step",
    url: "https://www.youtube.com/watch?v=WuQ2QdRZdR4",
    image: "https://i.ytimg.com/vi/WuQ2QdRZdR4/hqdefault.jpg",
    alt: "Plan B One-Step video thumbnail",
  },
  {
    title: "Everreach Labs",
    url: "https://www.youtube.com/watch?v=ZNQokeNG2FM",
    image: "https://i.ytimg.com/vi/ZNQokeNG2FM/hqdefault.jpg",
    alt: "Everreach Labs video thumbnail",
  },
];
