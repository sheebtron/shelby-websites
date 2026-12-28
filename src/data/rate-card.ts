// The PDFs in public/rate-card are static exports: regenerate them after changing these values.
export const audience = [
  { value: "83.9K", label: "Combined following", featured: true },
  { value: "25.8K", label: "Instagram followers" },
  { value: "31.6K", label: "TikTok followers" },
  { value: "19.4K", label: "Instagram average Reel views" },
  { value: "13.7K", label: "TikTok average video views" },
  { value: "6.9%", label: "Instagram engagement rate" },
  { value: "5.9%", label: "TikTok engagement rate" },
];

/** Entries without a price show the "Custom quote" button. */
export const rates: { platform: string; name: string; detail?: string; price?: string }[] = [
  { platform: "INSTAGRAM", name: "Reel", price: "From $200" },
  { platform: "TIKTOK", name: "Video", price: "From $150" },
  { platform: "YOUTUBE", name: "Short", price: "From $100" },
  { platform: "INSTAGRAM", name: "Carousel", price: "From $100" },
  { platform: "INSTAGRAM", name: "Static post", price: "From $75" },
  { platform: "INSTAGRAM", name: "Stories", detail: "3 frames", price: "From $50" },
  { platform: "X", name: "Sponsored post", price: "From $50" },
  { platform: "LINKEDIN", name: "Sponsored post", price: "From $75" },
  { platform: "TWITCH", name: "Sponsored stream", detail: "1 hour", price: "From $150" },
  { platform: "YOUTUBE", name: "Integration" },
];
