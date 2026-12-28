import Image from "next/image";
import { ExternalLink } from "@/components/external-link";
import type { Post } from "@/data/media-kit";
import { formatCompact } from "@/lib/format";

const formatCount = (value: number | null) => (value === null ? "N/A" : formatCompact(value));

export function PostCard({ post }: { post: Post }) {
  const stats = [
    ["◉", post.displayViews ?? formatCount(post.views), "views"],
    ["♥", formatCount(post.likes), "likes"],
    ["●", formatCount(post.comments), "comments"],
  ];

  return (
    <ExternalLink className="content-card panel" href={post.url} aria-label={post.title}>
      {post.image.startsWith("/") ? (
        <Image src={post.image} alt="" width={269} height={419} sizes="280px" />
      ) : (
        <img src={post.image} alt="" loading="lazy" />
      )}
      <span className="play-icon">▶</span>
      <div className="content-copy">
        {stats.map(([icon, value, label]) => (
          <span key={label} className="post-stat" aria-label={`${value} ${label}`}>
            {icon} {value}
          </span>
        ))}
      </div>
    </ExternalLink>
  );
}
