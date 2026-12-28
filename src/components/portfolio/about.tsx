import Image from "next/image";
import { ExternalLink } from "@/components/external-link";
import { SectionHeader } from "./section-header";

const tools = [
  "Sprinklr, Sprout Social & social listening",
  "Discord, Steam Community & creator platforms",
  "Facebook Ads & Google Analytics",
  "Claude Code, Cursor & AI workflows",
  "GitHub, HTML, CSS & Java",
  "Jira, Notion, Asana & Confluence",
  "Power BI, SQL Server & Excel",
  "Adobe Creative Suite, Canva & CapCut",
];

const stats = [
  ["80–100M+", "Monthly reach across Meta Quest, Ray-Ban Meta & Horizon"],
  ["500K+", "Discord community scale led at DraftKings"],
  ["1M+", "TikTok followers grown at Artie"],
  ["450K–600K+", "Global player communities built at Everreach & Upland"],
];

export function About() {
  return (
    <section id="about" className="content-section">
      <SectionHeader title="about me" />

      <div className="about-grid">
        <div className="about-text">
          <p>
            I currently lead <strong>technical creator community management</strong> for{" "}
            <strong>Meta Horizon</strong>, where I design workflows for creator, community and
            marketing programs with a focus on <strong>GTM strategy and GTM engineering</strong>. As
            a freelancer, I run growth and paid media for <strong>Nitrate Games</strong>, and
            part-time at <strong>ModSquad</strong> I oversee community programs for{" "}
            <strong>Plan B One-Step</strong> and <strong>DFW Airport</strong>.
          </p>
          <p>
            Previously, I led brand and social marketing for{" "}
            <strong>Meta Quest, Ray-Ban Meta and Horizon</strong>, managed a{" "}
            <strong>500K+ Discord community at DraftKings</strong> and built communities and launch
            programs across gaming and technology. Before tech, I served in{" "}
            <strong>USAF Project Management &amp; Intelligence from 2015 to 2021</strong>. I check{" "}
            <ExternalLink href="https://www.linkedin.com/in/shelby-schweitzer-43512a213/">
              LinkedIn
            </ExternalLink>{" "}
            regularly and reply to messages that catch my interest.
          </p>
          <p>
            Oh, and I love building video games and other things by night. My background is rooted
            in marketing, but I'm also technical: I code, work closely with developers and build
            with AI. I study human behavior and use what I learn to shape the communities,
            campaigns, products and workflows I build. I'm always experimenting, learning and
            finding new things to make.
          </p>
          <p>
            I hold bachelor's degrees in <strong>Psychological and Brain Sciences</strong> and{" "}
            <strong>Neuroscience</strong> and master's degrees in{" "}
            <strong>Positive Psychology</strong> and{" "}
            <strong>Language &amp; Auditory Neuroscience</strong>.
          </p>
          <p className="tech-intro">Core tools &amp; platforms:</p>
          <ul className="tech-list">
            {tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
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
          <aside className="about-card">
            {stats.map(([value, label]) => (
              <div className="stat-row" key={value}>
                <span className="stat-num">{value}</span>
                <span className="stat-desc">{label}</span>
              </div>
            ))}
            <div className="availability-note">
              <span className="dot-live" />
              Open to Remote Full-Time, Part-Time &amp; Contract · US Citizen · All Timezones
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
