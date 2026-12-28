import Image from "next/image";
import { EmailButton, EmailDialogProvider } from "@/components/rate-card/email-dialog";
import { audience, rates } from "@/data/rate-card";

export default function RateCardPage() {
  return (
    <EmailDialogProvider>
      <div className="ambient" aria-hidden="true" />
      <header className="nav">
        <div className="shell nav-inner">
          <Image
            className="rate-profile"
            src="/images/rate-card-profile.png"
            alt="Sheebaverse / Shelby Kat"
            width={62}
            height={62}
          />
          <a className="brand" href="#top">
            sheebaverse
          </a>
          <span className="nav-label">CREATOR RATE CARD</span>
          <span className="print-email print-nav-email">shelby@lockedn.gg</span>
          <EmailButton className="nav-contact email-trigger">Email shelby@lockedn.gg</EmailButton>
        </div>
      </header>
      <main id="top" className="shell">
        <section className="hero">
          <div className="hero-content">
            <p className="eyebrow">
              <span className="status-dot" /> SHEEBAVERSE / SHELBY KAT
            </p>
            <h1>
              Creative partnerships
              <br />
              <span>with a little more spark</span>
            </h1>
            <p className="categories">
              GAMING <span>·</span> TECHNOLOGY <span>·</span> AI <span>·</span> LIFESTYLE{" "}
              <span>·</span> EDUCATION
            </p>
            <p className="hero-copy">
              Creative partnerships that connect brands with engaged digital communities through
              authentic storytelling.
            </p>
            <div className="hero-actions">
              <a className="button secondary" href="#rates">
                Explore starting rates
              </a>
              <EmailButton className="button secondary email-trigger">
                Let&apos;s collaborate
              </EmailButton>
              <a
                className="button secondary print-button"
                href="/rate-card/full-rate-card.pdf"
                download
              >
                Save full card as PDF
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <Image
              className="hero-photo"
              src="/images/rate-card-profile.png"
              alt="Sheebaverse / Shelby Kat"
              width={960}
              height={1280}
              sizes="(max-width: 800px) 100vw, 500px"
              preload
            />
          </div>
        </section>
        <section className="section audience" aria-labelledby="audience-heading">
          <div className="section-heading">
            <div>
              <p className="eyebrow">THE COMMUNITY</p>
              <h2 id="audience-heading">/ a closer look</h2>
            </div>
          </div>
          <div className="audience-grid">
            {audience.map(({ value, label, featured }) => (
              <div className={featured ? "metric featured" : "metric"} key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </section>
        <section id="rates" className="section rates" aria-labelledby="rates-heading">
          <div className="section-heading">
            <div>
              <p className="eyebrow">SPONSORED CONTENT</p>
              <h2 id="rates-heading">/ let&apos;s make it happen</h2>
            </div>
            <p>Every rate below is a starting point. Final quotes depend on the project scope.</p>
          </div>
          <div className="rates-actions">
            <a className="button secondary print-button" href="/rate-card/rates-only.pdf" download>
              Save rates as PDF
            </a>
            <span>Download a PDF of the starting rates.</span>
          </div>
          <div className="rate-card">
            <div className="table-head">
              <span>DELIVERABLE</span>
              <span>STARTING RATE</span>
            </div>
            {rates.map(({ platform, name, detail, price }) => (
              <div className="rate-row" key={`${platform} ${name}`}>
                <div>
                  <span className="platform">{platform}</span>
                  <h3>
                    {name}
                    {detail && (
                      <>
                        {" "}
                        <small>{detail}</small>
                      </>
                    )}
                  </h3>
                </div>
                {price ? (
                  <strong>{price}</strong>
                ) : (
                  <EmailButton
                    className="custom custom-quote"
                    draft={{ subject: "Custom quote", message: "[Insert brand/name here]" }}
                  >
                    Custom quote
                  </EmailButton>
                )}
              </div>
            ))}
          </div>
        </section>
        <section className="section" aria-labelledby="partnerships-heading">
          <div className="section-heading">
            <div>
              <p className="eyebrow">MORE WAYS TO WORK TOGETHER</p>
              <h2 id="partnerships-heading">/ built around your idea</h2>
            </div>
          </div>
          <div className="package-grid">
            <article className="package-card">
              <span className="package-index">01 / UGC</span>
              <h3>Content for your brand</h3>
              <p>
                Creator content made for your channels, product storytelling and campaign needs.
              </p>
              <span className="package-price">Starting rate on request</span>
            </article>
            <article className="package-card">
              <span className="package-index">02 / CAMPAIGNS</span>
              <h3>Campaign packages</h3>
              <p>A tailored combination of content and platforms shaped around your goals.</p>
              <span className="package-price">Starting rate on request</span>
            </article>
          </div>
        </section>
        <section id="collaborate" className="contact">
          <div>
            <p className="eyebrow">LET&apos;S CREATE SOMETHING</p>
            <h2>/ have a project in mind?</h2>
            <p>Share a little about your brand, your idea and what you hope to create.</p>
            <p className="print-email">Email shelby@lockedn.gg</p>
          </div>
          <EmailButton className="button primary email-trigger">
            Email shelby@lockedn.gg
          </EmailButton>
        </section>
      </main>
      <footer className="shell footer">
        <span>© 2026 Sheebaverse / Shelby Kat</span>
        <span>@sheebaverse</span>
      </footer>
    </EmailDialogProvider>
  );
}
