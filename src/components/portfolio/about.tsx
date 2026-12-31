import Image from "next/image";
import { ExternalLink } from "@/components/external-link";
import { SectionHeader } from "./section-header";

export function About() {
  return (
    <section id="about" className="content-section">
      <SectionHeader title="about me" />

      <div className="about-grid">
        <div className="about-text">
          <p>
            I currently work at <ExternalLink href="https://www.meta.com/">Meta</ExternalLink> as a Technical Community Manager in Generative AI, where I support developers, build workflows, and help create games and interactive experiences. I also lead marketing initiatives at <ExternalLink href="https://www.nitrategames.com/">Nitrate Games</ExternalLink> and oversee community programs for <ExternalLink href="https://www.planbonestep.com/">Plan B One-Step</ExternalLink> and <ExternalLink href="https://www.dfwairport.com/">DFW Airport</ExternalLink> through <ExternalLink href="https://modsquad.com/">ModSquad</ExternalLink>.
          </p>
          <p>
            Previously, I served in the United States Air Force. My academic background is in psychology and neuroscience, and I'm fascinated by the intersection of artificial intelligence, cognitive science and human behavior.
          </p>
          <p>
            Outside of work, I'm developing two indie games, slowly getting my own game studio off the ground and tinkering with other business ideas. I make art, play video games, ride horses, spend time with all my pets and recently started creating tech content (77K+ combined followers and counting).
          </p>
        </div>

        <div className="about-visuals">
          <Image
            className="about-photo"
            src="/images/twitchcon-panel.png"
            alt="Shelby speaking on a panel at TwitchCon"
            width={1320}
            height={1628}
            sizes="(max-width: 800px) 100vw, 400px"
          />
        </div>
      </div>
    </section>
  );
}
