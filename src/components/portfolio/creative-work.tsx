import Image from "next/image";
import { ExternalLink } from "@/components/external-link";
import { wallItems, type WallItem } from "@/data/creative-work";
import { BrandCarousel } from "./brand-carousel";
import { SectionHeader } from "./section-header";

const COLUMNS = [0, 1, 2, 3];

function WallCard({ item, duplicate }: { item: WallItem; duplicate: boolean }) {
  return (
    <ExternalLink className="game-wall-card" href={item.url} tabIndex={duplicate ? -1 : undefined}>
      {item.image.startsWith("/") ? (
        <Image
          src={item.image}
          alt={item.alt}
          width={400}
          height={450}
          sizes="(max-width: 800px) 50vw, 250px"
        />
      ) : (
        <img src={item.image} alt={item.alt} loading="lazy" />
      )}
      <span>{item.title}</span>
    </ExternalLink>
  );
}

/** Four auto-scrolling columns. Each list is rendered twice so the loop is seamless. */
function GameWall() {
  return (
    <div className="game-wall" aria-label="Selected game and brand videos">
      {COLUMNS.map((column) => (
        <div className="game-wall-column" key={column}>
          <div className="game-wall-track">
            {[false, true].map((duplicate) => (
              <div
                className="game-wall-group"
                key={String(duplicate)}
                aria-hidden={duplicate || undefined}
              >
                {wallItems
                  .filter((_, index) => index % COLUMNS.length === column)
                  .map((item, index) => (
                    <WallCard key={index} item={item} duplicate={duplicate} />
                  ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function CreativeWork() {
  return (
    <div id="social-content" className="experience-creative">
      <SectionHeader title="creative direction & production" />
      <div className="social-panel">
        <p className="section-subcopy">
          From campaign strategy and creator collaborations to social content and live experiences,
          I bring ideas to life across gaming, technology and entertainment. Explore selected brand
          work below, with videos and stills organized by company.
        </p>
        <BrandCarousel />
        <section className="creative-gallery" aria-label="Selected game and brand videos">
          <p className="wall-note">
            Selected video thumbnails from the games and brands featured here.
          </p>
          <GameWall />
        </section>
      </div>
    </div>
  );
}
