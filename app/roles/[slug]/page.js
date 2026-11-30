import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "../../../components/Reveal";
import CompanyMark from "../../../components/CompanyMark";
import ChainCanvas from "../../../components/ChainCanvas";
import {
  FeesChart, SpendChart, TimeChart, ProgramChart, AuditsRow, KpiRow,
} from "../../../components/Charts";
import { roles, extraWork } from "../../../lib/data";
import { publishedProjects, maturityLabel } from "../../../lib/projects";
import { metaDescription } from "../../../lib/seo";

const allRoles = [...roles, ...extraWork];

/** dark — page opted into on-dark logos (role.darkLogos): no light chip, light-ink logo files. */
function VendorChips({ vendors, small = false, dark = false }) {
  return (
    <div className={`vendor-strip${small ? " small" : ""}${dark ? " on-dark" : ""}`}>
      {vendors.map((v) => (
        <span className="vendor" key={v.name} title={v.name}>
          {v.logo ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={dark && v.logoDark ? v.logoDark : v.logo} alt={v.name} loading="lazy" />
          ) : (
            <span className="vendor-name">{v.name}</span>
          )}
        </span>
      ))}
    </div>
  );
}

export function generateStaticParams() {
  return allRoles.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const role = allRoles.find((r) => r.slug === slug);
  if (!role) return {};
  return {
    title: `${role.title} · ${role.company}`,
    description: metaDescription(role.card),
    alternates: { canonical: `/roles/${role.slug}` },
  };
}

function RoleCharts({ slug }) {
  if (slug === "bitcoin-innovation-hub") {
    return (
      <>
        <Reveal>
          <KpiRow
            items={[
              { n: "1,000+", l: "Refugees earned diplomas in financial literacy & Bitcoin P2P" },
              { n: "125+", l: "3rd/4th-year CS students in two-day workshops" },
              { n: "100+", l: "Blockstream Jade wallets granted · 2 miners to the university" },
              { n: "4", l: "Flagship projects led by workshop graduates" },
            ]}
          />
        </Reveal>
      </>
    );
  }
  if (slug === "city-university") {
    return (
      <>
        <Reveal className="viz-grid">
          <SpendChart />
          <TimeChart />
        </Reveal>
        <div style={{ height: 16 }} />
        <Reveal>
          <ProgramChart />
        </Reveal>
      </>
    );
  }
  if (slug === "bloomberg") {
    return (
      <>
        <Reveal>
          <KpiRow
            items={[
              { n: "20+", l: "Digital properties owned" },
              { n: "1,000+", l: "Pages across the estate" },
              { n: "1M+", l: "Monthly users served" },
              { n: "200+", l: "Features delivered via Agile" },
            ]}
          />
        </Reveal>
        <div style={{ height: 16 }} />
        <Reveal>
          <AuditsRow />
        </Reveal>
      </>
    );
  }
  if (slug === "btechs") {
    return (
      <Reveal>
        <KpiRow
          items={[
            { n: "Live", l: "DCI Global Research Map in production" },
            { n: "9", l: "Universities on the Global Mapping committee" },
            { n: "4", l: "Applied AI/ML workshop tracks on Google Cloud" },
            { n: "E2E", l: "Product, architecture, build & ops in one seat" },
          ]}
        />
      </Reveal>
    );
  }
  if (slug === "google-cloud-fellow") {
    return (
      <Reveal>
        <KpiRow
          items={[
            { n: "12", l: "Weeks, hands-on with Google engineers" },
            { n: "GCP", l: "Compute · storage · networking · IAM · databases" },
            { n: "ACE", l: "Associate Cloud Engineer curriculum alignment" },
            { n: "2026", l: "ML Engineer track, in progress today" },
          ]}
        />
      </Reveal>
    );
  }
  if (slug === "uw-pm-fellow") {
    return (
      <Reveal>
        <KpiRow
          items={[
            { n: "1 / 50", l: "Selected nationally" },
            { n: "10", l: "Weeks at the UW PM Center" },
            { n: "Coach", l: "Selection led to a coaching seat" },
            { n: "CSPO", l: "Advanced Scrum Product Owner followed" },
          ]}
        />
      </Reveal>
    );
  }
  return null;
}

export default async function RolePage({ params }) {
  const { slug } = await params;
  const role = allRoles.find((r) => r.slug === slug);
  if (!role) notFound();

  const variant =
    role.kind === "founder" ? "founder"
    : role.kind === "fellowship" ? "fellowship"
    : role.kind === "enterprise" ? "enterprise"
    : "minimal";

  return (
    <>
      <ChainCanvas variant={variant} />
      <div className={`page-${role.kind}`}>
        <div className="wrap">
          <section className="role-hero">
            <div className="crumb">
              <Link href="/">home</Link> / <span>roles</span> / {role.slug}
            </div>
            <div className="hero-head">
              <CompanyMark role={role} size={72} bare={!!role.darkLogos} />
              <div>
                <h1>
                  {role.title} <span className="co">· {role.company}</span>
                </h1>
                <div className="meta">
                  {role.location} · {role.dates}
                </div>
              </div>
            </div>
            {role.secondPosition && (
              <div className="second-position">
                <span className="sp-badge">Continued part-time</span>
                <div>
                  <div className="sp-title">
                    {role.secondPosition.title} &middot; {role.secondPosition.dates}
                  </div>
                  <p className="sp-desc">{role.secondPosition.desc}</p>
                </div>
              </div>
            )}
            <p className="lede">{role.lede}</p>
          </section>

          <section className="section">
            <div className="two-col">
              <div>
                <Reveal className="panel">
                  <h3>Role &amp; Responsibilities</h3>
                  <ul>
                    {role.responsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </Reveal>
                {(role.extraPanels || []).map((p) => (
                  <div key={p.heading}>
                    <div style={{ height: 16 }} />
                    <Reveal className="panel">
                      <h3>{p.heading}</h3>
                      {p.sub && <p className="panel-sub">{p.sub}</p>}
                      <ul>
                        {p.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </Reveal>
                  </div>
                ))}
              </div>
              <div>
                <Reveal className="panel">
                  <h3>Skills built &amp; sharpened</h3>
                  <div className="chips" style={{ marginTop: 4 }}>
                    {role.skills.map((s, i) => (
                      <span className={`chip ${i % 2 ? "g" : ""}`} key={s}>{s}</span>
                    ))}
                  </div>
                </Reveal>
                {role.links.length > 0 && (
                  <>
                    <div style={{ height: 16 }} />
                    <Reveal className="panel">
                      <h3>Proof &amp; links</h3>
                      <ul>
                        {role.links.map((l) => (
                          <li key={l.href}>
                            <a href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
                          </li>
                        ))}
                      </ul>
                    </Reveal>
                  </>
                )}
                {role.slug === "bitcoin-innovation-hub" && (
                  <>
                    <div style={{ height: 16 }} />
                    <Reveal>
                      <FeesChart />
                    </Reveal>
                  </>
                )}
                {role.vendors && role.vendorsPlacement === "sidebar" && (
                  <>
                    <div style={{ height: 16 }} />
                    <Reveal className="panel">
                      <h3>{role.vendorsHeading || "Vendors & Partners"}</h3>
                      {role.vendorsSub && <p className="panel-sub">{role.vendorsSub}</p>}
                      <VendorChips vendors={role.vendors} small dark={!!role.darkLogos} />
                    </Reveal>
                  </>
                )}
                {role.certifications && role.certifications.some((c) => c.image) && (
                  <>
                    <div style={{ height: 16 }} />
                    <Reveal className="panel">
                      <h3>Certifications</h3>
                      {role.certifications.filter((c) => c.image).map((c) => (
                        <div className="cert-side" key={c.name}>
                          <a href={c.url} target="_blank" rel="noreferrer" title={`${c.name} — verified credential`}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={role.darkLogos && c.imageDark ? c.imageDark : c.image} alt={c.name} loading="lazy" />
                          </a>
                          <p className="cert-side-desc">{c.short} Completed {c.issued}.</p>
                        </div>
                      ))}
                    </Reveal>
                  </>
                )}
              </div>
            </div>
          </section>

          {role.slug === "btechs" && (
            <section className="section" id="products">
              <h2>Products &amp; engineering</h2>
              <p className="section-sub">
                What I&rsquo;m building through Btechs today — each project page covers the
                problem, architecture, and the evidence behind it.
              </p>
              <Reveal className="product-list">
                {publishedProjects().map((p) => (
                  <Link className="product-row" href={`/portfolio/${p.slug}`} key={p.slug}>
                    <span className="pr-top">
                      <span className="pr-name">{p.name}</span>
                      <span className={`maturity m-${p.maturity}`}>{maturityLabel(p.maturity)}</span>
                    </span>
                    <p>{p.tagline}</p>
                  </Link>
                ))}
              </Reveal>
            </section>
          )}

          <section className="section">
            <h2>Outcomes, plotted</h2>
            <RoleCharts slug={role.slug} />
          </section>

          {role.certifications && (
            <section className="section">
              <h2>Certifications</h2>
              <div className="cert-grid">
                {role.certifications.map((c) => (
                  <Reveal key={c.name}>
                    <div className="viz cert-card">
                      <div className="cert-head">
                        <div className="viz-title">{c.name}</div>
                        <a className="cert-link" href={c.url} target="_blank" rel="noreferrer">verified credential &#8599;</a>
                      </div>
                      <div className="viz-sub">Bloomberg for Education &middot; Completed {c.issued}</div>
                      <p className="cert-desc">{c.desc}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>
          )}

          {role.vendors && role.vendorsPlacement !== "sidebar" && (
            <section className="section">
              <h2>{role.vendorsHeading || "Vendors & Partners"}</h2>
              {role.vendorsSub && <p className="section-sub">{role.vendorsSub}</p>}
              <Reveal>
                <VendorChips vendors={role.vendors} dark={!!role.darkLogos} />
              </Reveal>
            </section>
          )}

          <section className="section" style={{ paddingBottom: 40 }}>
            <div className="cta-row">
              <Link className="btn" href="/story">← Back to the journey</Link>
              <Link className="btn" href="/">All work</Link>
              <Link className="btn primary" href="/contact">Work with me</Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
