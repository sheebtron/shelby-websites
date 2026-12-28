// Edit the values in this file to update the media kit. Use a confirmed date range.
export type Platform = "instagram" | "tiktok" | "youtube";
/** [value, label] */
export type Metric = [string, string];
/** [label, percentage] */
export type Share = [string, number];
export type Post = {
  url: string;
  image: string;
  title: string;
  views: number;
  displayViews?: string;
  likes: number | null;
  comments: number | null;
};

type MediaKitData = {
  tiktokVerifiedAt: string;
  instagramCheckedAt: string;
  youtubeCheckedAt: string;
  socials: { name: string; url: string; followers: number | null }[];
  brands: { name: string; logo: string }[];
  topics: string[];
  opportunities: string[];
} & Record<"keyMetrics" | "moreMetrics" | "youtubeMetrics" | "tiktokMetrics", Metric[]> &
  Record<
    "gender" | "age" | "geography" | "tiktokGender" | "tiktokAge" | "tiktokGeography",
    Share[]
  > &
  Record<
    "featured" | "tiktokFeatured" | "tiktokRecent" | "youtubeFeatured" | "youtubeRecent",
    Post[]
  >;

export const mediaKitData: MediaKitData = {
  tiktokVerifiedAt: "2026-12-27", // Update this only after verifying a new TikTok snapshot.
  instagramCheckedAt: "2026-12-27",
  youtubeCheckedAt: "2026-12-27",
  // Use numeric follower counts for each platform; the combined total appears once all listed counts are supplied.
  socials: [
    { name: "Instagram", url: "https://www.instagram.com/sheebaverse/", followers: 25800 },
    { name: "TikTok", url: "https://www.tiktok.com/@sheebaverse", followers: 31600 },
    { name: "X", url: "https://x.com/sheebaverse", followers: 14800 },
    { name: "YouTube", url: "https://www.youtube.com/@sheebaverse", followers: 41 },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/shelby-schweitzer-43512a213/",
      followers: 5000,
    },
  ],
  keyMetrics: [
    ["25.8K", "Followers"],
    ["6.9%", "Engagement rate"],
    ["279.5K", "Accounts reached"],
    ["320.3K", "Impressions"],
  ],
  moreMetrics: [
    ["4.99%", "Follower engagement rate"],
    ["33.9K", "Accounts engaged"],
    ["32.2K", "Total engagements"],
    ["857", "Average likes"],
    ["27", "Average comments"],
    ["4.7K", "Profile views"],
    ["225", "Bio link clicks"],
  ],
  gender: [
    ["Male", 73.9],
    ["Female", 26.1],
  ],
  age: [
    ["18–24", 17.7],
    ["25–34", 29.1],
    ["35–44", 23.9],
    ["45–54", 19.7],
    ["55–64", 6.1],
  ],
  geography: [
    ["United States", 25.5],
    ["Brazil", 16.4],
    ["Latvia", 11.9],
    ["Vietnam", 6.6],
    ["South Korea", 3.1],
    ["Other", 36.5],
  ],
  brands: [
    { name: "Meta", logo: "https://cdn.simpleicons.org/meta/0866ff" },
    { name: "Udemy", logo: "https://cdn.simpleicons.org/udemy/a435f0" },
    { name: "Plant People", logo: "/images/brands/plant-people.png" },
    { name: "Haruharu Wonder", logo: "/images/brands/haruharu.png" },
    { name: "L’Oréal", logo: "/images/brands/loreal.png" },
    { name: "Meshy AI", logo: "/images/brands/meshy.png" },
  ],
  topics: [
    "Biohacking & wellness",
    "Skincare & beauty",
    "Technology & AI",
    "Gaming & game development",
    "Animals & equestrian life",
    "Lifestyle & building cool things",
    "Psychology & neuroscience",
  ],
  // Add verified Instagram posts as {url, image, title, views}; use a direct image URL or local image path.
  // Reel counts are public display figures observed December 27, 2026; K values are rounded by Instagram.
  featured: [
    {
      url: "https://www.instagram.com/sheebaverse/reel/DgjEeoeNB6G/",
      image: "/images/instagram/reel-1.png",
      title: "A slight Skyrim kerfuffle",
      views: 57001,
      likes: 6019,
      comments: 318,
    },
    {
      url: "https://www.instagram.com/sheebaverse/reel/DgcuHxxyVIt/",
      image: "/images/instagram/reel-2.png",
      title: "Gaming & creative life",
      views: 53664,
      likes: 5656,
      comments: 31,
    },
    {
      url: "https://www.instagram.com/sheebaverse/reel/Dg0EGOUSqS3/",
      image: "/images/instagram/reel-3.png",
      title: "A Skyrim side quest",
      views: 17958,
      likes: 1792,
      comments: 135,
    },
    {
      url: "https://www.instagram.com/sheebaverse/reel/DgfRlknRVs3/",
      image: "/images/instagram/reel-4.png",
      title: "Building with Codex",
      views: 15620,
      likes: 517,
      comments: 5,
    },
    {
      url: "https://www.instagram.com/sheebaverse/reel/Dgsbs0axMHO/",
      image: "/images/instagram/reel-5.png",
      title: "Life working in tech",
      views: 9868,
      likes: 526,
      comments: 12,
    },
  ],
  youtubeMetrics: [["41", "Subscribers"]],
  tiktokMetrics: [
    ["31.6K", "Followers"],
    ["5.9%", "Engagement rate"],
    ["778.9K", "Total impressions"],
    ["97K", "Total engagements"],
    ["13.7K", "Average video views"],
    ["1.6K", "Average likes"],
    ["31", "Average comments"],
    ["19.76%", "Video completion rate"],
    ["2.4K", "Profile views"],
    ["273", "Total videos"],
    ["1.1%", "30-day follower growth"],
  ],
  tiktokGender: [
    ["Male", 53.2],
    ["Female", 46.8],
  ],
  tiktokAge: [
    ["18–24", 21.3],
    ["25–34", 43.6],
    ["35–44", 24.5],
    ["45–54", 7.2],
    ["55–64", 3.4],
  ],
  tiktokGeography: [
    ["United States", 12.2],
    ["Brazil", 18.4],
    ["Vietnam", 3.4],
    ["Russia", 2.8],
    ["Moldova", 2.7],
    ["Other locations", 53.6],
  ],
  // Public view counts observed in the profile grid; unavailable engagement counts stay null.
  tiktokFeatured: [
    {
      url: "https://www.tiktok.com/@sheebaverse/video/7640915031445589279",
      image: "/images/tiktok/video-1-clear.png",
      title: "Building a website",
      views: 1700000,
      displayViews: "1.7M",
      likes: 226200,
      comments: 1684,
    },
    {
      url: "https://www.tiktok.com/@sheebaverse/video/7620862682249415966",
      image: "/images/tiktok/video-2-clear.png",
      title: "Working in tech",
      views: 129200,
      displayViews: "129.2K",
      likes: 4758,
      comments: 78,
    },
    {
      url: "https://www.tiktok.com/@sheebaverse/video/7660703535721401630",
      image: "/images/tiktok/video-4-clear.png",
      title: "Building for veterans",
      views: 52200,
      displayViews: "52.2K",
      likes: 3654,
      comments: 162,
    },
    {
      url: "https://www.tiktok.com/@sheebaverse/video/7717687594359737631",
      image: "/images/tiktok/video-5-clear.png",
      title: "Building a spider game",
      views: 50100,
      displayViews: "50.1K",
      likes: 117,
      comments: 12,
    },
  ],
  tiktokRecent: [
    {
      url: "https://www.tiktok.com/@sheebaverse/video/7722499575533096223",
      image: "/images/tiktok/recent-1.png",
      title: "At work",
      views: 531,
      likes: 34,
      comments: 0,
    },
    {
      url: "https://www.tiktok.com/@sheebaverse/video/7722130278893800734",
      image: "/images/tiktok/recent-2-clear.png",
      title: "Recent TikTok video",
      views: 1064,
      likes: 88,
      comments: 2,
    },
    {
      url: "https://www.tiktok.com/@sheebaverse/video/7720272169451703566",
      image: "/images/tiktok/recent-3-frame.jpg",
      title: "Recent TikTok video",
      views: 616,
      likes: 52,
      comments: 6,
    },
    {
      url: "https://www.tiktok.com/@sheebaverse/video/7719973466983664927",
      image: "/images/tiktok/recent-4-frame.jpg",
      title: "Recent TikTok video",
      views: 520,
      likes: 33,
      comments: 6,
    },
    {
      url: "https://www.tiktok.com/@sheebaverse/video/7719942606376946974",
      image: "/images/tiktok/recent-5-frame.jpg",
      title: "Recent TikTok video",
      views: 4313,
      likes: 130,
      comments: 4,
    },
  ],
  youtubeFeatured: [
    {
      url: "https://www.youtube.com/shorts/d50mv0ZWhGo",
      image: "https://i.ytimg.com/vi/d50mv0ZWhGo/hqdefault.jpg",
      title: "Building a spider game",
      displayViews: "1.3K",
      views: 1300,
      likes: 20,
      comments: 5,
    },
    {
      url: "https://www.youtube.com/shorts/ArkaS_Yq32Y",
      image: "https://i.ytimg.com/vi/ArkaS_Yq32Y/hqdefault.jpg",
      title: "Getting better every day",
      displayViews: "1.3K",
      views: 1300,
      likes: 30,
      comments: null,
    },
    {
      url: "https://www.youtube.com/shorts/lfKIUHkYawE",
      image: "https://i.ytimg.com/vi/lfKIUHkYawE/hqdefault.jpg",
      title: "Skyrim",
      displayViews: "1.2K",
      views: 1200,
      likes: 27,
      comments: 5,
    },
    {
      url: "https://www.youtube.com/shorts/HY1VmTBEhrw",
      image: "https://i.ytimg.com/vi/HY1VmTBEhrw/hqdefault.jpg",
      title: "Working in tech",
      displayViews: "1.2K",
      views: 1200,
      likes: 11,
      comments: null,
    },
    {
      url: "https://www.youtube.com/shorts/7-FQTbZD7JY",
      image: "https://i.ytimg.com/vi/7-FQTbZD7JY/hqdefault.jpg",
      title: "Meta office side quest",
      displayViews: "1.1K",
      views: 1100,
      likes: 22,
      comments: 2,
    },
  ],
  youtubeRecent: [
    {
      url: "https://www.youtube.com/shorts/exGQ5ihgk70",
      image: "https://i.ytimg.com/vi/exGQ5ihgk70/hqdefault.jpg",
      title: "A game development consultation",
      views: 1100,
      displayViews: "1.1K",
      likes: null,
      comments: null,
    },
    {
      url: "https://www.youtube.com/shorts/lfKIUHkYawE",
      image: "https://i.ytimg.com/vi/lfKIUHkYawE/hqdefault.jpg",
      title: "Skyrim",
      views: 1200,
      displayViews: "1.2K",
      likes: 27,
      comments: 5,
    },
    {
      url: "https://www.youtube.com/shorts/d50mv0ZWhGo",
      image: "https://i.ytimg.com/vi/d50mv0ZWhGo/hqdefault.jpg",
      title: "Building a spider game",
      views: 1300,
      displayViews: "1.3K",
      likes: 20,
      comments: 5,
    },
    {
      url: "https://www.youtube.com/shorts/HY1VmTBEhrw",
      image: "https://i.ytimg.com/vi/HY1VmTBEhrw/hqdefault.jpg",
      title: "Working in tech",
      views: 1200,
      displayViews: "1.2K",
      likes: 11,
      comments: null,
    },
    {
      url: "https://www.youtube.com/shorts/ArkaS_Yq32Y",
      image: "https://i.ytimg.com/vi/ArkaS_Yq32Y/hqdefault.jpg",
      title: "Getting better every day",
      views: 1300,
      displayViews: "1.3K",
      likes: 30,
      comments: null,
    },
  ],
  opportunities: [
    "Sponsored social content",
    "UGC",
    "Product demonstrations",
    "Brand ambassadorships",
    "Event coverage",
    "Creative storytelling",
    "Long-term partnerships",
  ],
};
