import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "@/components/external-link";
import { AnalyticsPanel } from "@/components/media-kit/analytics-panel";
import { BarList, GenderChart } from "@/components/media-kit/audience-charts";
import { PlatformPanel, PlatformProvider, PlatformTabs } from "@/components/media-kit/platform";
import { PostCard } from "@/components/media-kit/post-card";
import { ThemeToggle } from "@/components/media-kit/theme-toggle";
import { VerificationBadge } from "@/components/media-kit/verification-badge";
import { VideoScroller } from "@/components/media-kit/video-scroller";
import { mediaKitData as data, type Post } from "@/data/media-kit";
import { formatCompact, formatDate } from "@/lib/format";

const EMAIL = "shelby@lockedn.gg";

const byViews = (posts: Post[]) => [...posts].sort((a, b) => b.views - a.views);

/** Top posts first, then recent ones, without duplicates. */
function combinePosts(featured: Post[], recent: Post[]) {
  const unique = new Map<string, Post>();
  for (const post of [...byViews(featured), ...recent]) {
    if (!unique.has(post.url)) unique.set(post.url, post);
  }
  return [...unique.values()].slice(0, 10);
}

const instagramPosts = byViews(data.featured);
const tiktokPosts = combinePosts(data.tiktokFeatured, data.tiktokRecent);
const youtubePosts = combinePosts(data.youtubeFeatured, data.youtubeRecent);

const totalFollowers = data.socials.every((social) => social.followers !== null)
  ? `≈${formatCompact(data.socials.reduce((sum, social) => sum + (social.followers ?? 0), 0))}`
  : "Available soon";

const instagramDate = formatDate(data.instagramCheckedAt);
const tiktokDate = formatDate(data.tiktokVerifiedAt);
const youtubeDate = formatDate(data.youtubeCheckedAt);

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <div className="heading">
      <h2>{children}</h2>
    </div>
  );
}

const renderPosts = (posts: Post[]) => posts.map((post) => <PostCard key={post.url} post={post} />);

export default function MediaKitPage() {
  return (
    <PlatformProvider>
      <div className="cover" aria-hidden="true" />
      <header className="topbar">
        <Link href="/">← Portfolio</Link>
        <a href={`mailto:${EMAIL}`}>Contact ↗</a>
        <ThemeToggle />
      </header>
      <main className="kit">
        <section className="profile">
          <div className="profile-left">
            <div className="portrait">
              <Image
                src="/images/instagram/profile-new.png"
                alt="Shelby Schweitzer"
                width={945}
                height={850}
                sizes="(max-width: 700px) 100vw, 400px"
                preload
              />
            </div>
            <div className="profile-contact">
              <h2>say hi ✦</h2>
              <p>
                I&apos;m always excited to meet creative partners and bring thoughtful ideas to
                life. Tell me a little about what you have in mind.
              </p>
              <a
                className="contact-button"
                href={`mailto:${EMAIL}?subject=Creator%20partnership%20inquiry`}
              >
                Work with me
              </a>
            </div>
          </div>
          <div className="profile-info">
            <span className="eyebrow">CREATOR MEDIA KIT</span>
            <h1>Sheebaverse / Shelby Kat</h1>
            <p className="profile-category">Gaming · Technology · AI · Lifestyle</p>
            <p className="follower-label">TOTAL FOLLOWERS</p>
            <p className="follower-count">{totalFollowers}</p>
            <div className="social-links">
              {data.socials.map(({ name, url, followers }) => (
                <ExternalLink key={name} href={url}>
                  {name}
                  {followers === null ? "" : ` · ${formatCompact(followers)}`} ↗
                </ExternalLink>
              ))}
            </div>
            <p className="footnote">
              Approximate combined followers across platforms, based on public counts checked
              December 27, 2026.
            </p>
          </div>
        </section>

        <section className="section hello">
          <span className="eyebrow">HELLO ✦</span>
          <p>
            I&apos;m Shelby, a creator working in big tech and AI who also makes video games. I
            share the process of building things, along with everyday life and the animals that keep
            it interesting. I love creating stories with brands that fit naturally into that world
            and invite my community along for the journey.
          </p>
        </section>

        <section className="section">
          <Heading>BRANDS I&apos;VE WORKED WITH</Heading>
          <div className="brands">
            {data.brands.map(({ name, logo }) => (
              <div className="brand" key={name}>
                {logo.startsWith("/") ? (
                  <Image className="brand-photo" src={logo} alt="" width={200} height={100} />
                ) : (
                  <img src={logo} alt="" loading="lazy" />
                )}
                <strong>{name}</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="analytics">
          <Heading>SOCIAL ANALYTICS</Heading>
          <PlatformTabs />
          <AnalyticsPanel
            platform="instagram"
            name="Instagram"
            checkedOn={instagramDate}
            metrics={[...data.keyMetrics, ...data.moreMetrics]}
            badge={<span>Instagram snapshot checked {instagramDate}</span>}
            period={`Data from the last 90 days / Last checked ${instagramDate}`}
            footnote="Instagram analytics cover the last 90 days; follower count is a point-in-time figure."
          />
          <AnalyticsPanel
            platform="tiktok"
            name="TikTok"
            checkedOn={tiktokDate}
            metrics={data.tiktokMetrics}
            badge={<VerificationBadge date={tiktokDate} />}
            period={`Data from last 90 days / Last updated ${tiktokDate}`}
            footnote="TikTok metrics and audience breakdown supplied by the creator for the last 90 days."
          />
          <AnalyticsPanel
            platform="youtube"
            name="YouTube"
            checkedOn={youtubeDate}
            metrics={data.youtubeMetrics}
            badge={<span>YouTube snapshot checked {youtubeDate}</span>}
            period={`Reporting period not confirmed / Last checked ${youtubeDate}`}
            footnote="Public subscriber count checked December 27, 2026. YouTube analytics are not connected."
          />
        </section>

        <PlatformPanel as="section" className="section" id="audience" platform="instagram">
          <Heading>AUDIENCE DEMOGRAPHICS</Heading>
          <div className="audience-grid">
            <article className="audience-card">
              <h3>Gender</h3>
              <GenderChart rows={data.gender} />
            </article>
            <article className="audience-card">
              <h3>Age</h3>
              <BarList rows={data.age} />
              <p className="footnote">
                Listed age groups total 96.5%; other age groups were not provided.
              </p>
            </article>
            <article className="audience-card geo-card">
              <h3>
                Top countries <small>Audience outside India</small>
              </h3>
              <BarList rows={data.geography} />
              <p className="footnote">
                Percentages refer to the supplied audience outside India, not the full audience.
              </p>
            </article>
          </div>
        </PlatformPanel>

        <PlatformPanel as="section" className="section" platform="tiktok">
          <Heading>AUDIENCE DEMOGRAPHICS</Heading>
          <div className="audience-grid">
            <article className="audience-card">
              <h3>Gender</h3>
              <GenderChart rows={data.tiktokGender} />
            </article>
            <article className="audience-card">
              <h3>Age</h3>
              <BarList rows={data.tiktokAge} />
            </article>
            <article className="audience-card">
              <h3>Top countries</h3>
              <BarList rows={data.tiktokGeography} />
              <p className="footnote">
                The supplied percentages total 93.1%; the remainder was not specified.
              </p>
            </article>
          </div>
        </PlatformPanel>

        <section className="section">
          <div className="heading">
            <h2>RECENT VIDEOS</h2>
            <PlatformPanel as="span" platform="instagram">
              <ExternalLink href="https://www.instagram.com/sheebaverse/">
                View Instagram ↗
              </ExternalLink>
            </PlatformPanel>
          </div>
          <PlatformPanel platform="instagram">
            <VideoScroller id="featured">{renderPosts(instagramPosts)}</VideoScroller>
            <p className="footnote">
              Selected from the recent Instagram reels visible on December 27, 2026. Views, likes
              and comments are from Instagram Insights and may change.
            </p>
          </PlatformPanel>
          <PlatformPanel platform="tiktok">
            <VideoScroller id="tiktok-featured">{renderPosts(tiktokPosts)}</VideoScroller>
            <p className="footnote">
              TikTok views, likes and comments checked December 27, 2026; figures may change.
            </p>
          </PlatformPanel>
          <PlatformPanel platform="youtube">
            <VideoScroller id="youtube-featured">{renderPosts(youtubePosts)}</VideoScroller>
            <p className="footnote">
              Selected high-view Shorts from the public YouTube profile checked December 27, 2026.
              Dashes indicate metrics not verified.
            </p>
          </PlatformPanel>
        </section>

        <section className="section">
          <Heading>CONTENT CATEGORIES</Heading>
          <div className="topics">
            {data.topics.map((topic) => (
              <div className="topic" key={topic}>
                {topic}
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <Heading>LET&apos;S WORK TOGETHER</Heading>
          <div className="partnership">
            <div>
              <h3>Let&apos;s make something good</h3>
              <p>Thoughtful stories and meaningful connections for brands and communities.</p>
              <a className="email" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
            </div>
            <div className="opportunities">
              {data.opportunities.map((item) => (
                <div className="opportunity" key={item}>
                  ✦ {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer>
          <span>© Shelby Schweitzer · @sheebaverse</span>
          <Link href="/">Back to portfolio ↗</Link>
        </footer>
      </main>
    </PlatformProvider>
  );
}
