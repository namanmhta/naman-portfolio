import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ChapterIndex from "../_components/chapter-index";
import { CaseSection, ImageTrigger } from "../_components/editorial";
import outcomes from "../leep-ring/leep-ring.module.css";
import editorial from "../_components/editorial.module.css";
import ProjectHero from "../_components/project-hero";
import { caseHeroSizes, projectHeroNames } from "../_components/project-transition";
import typography from "../../../styles/editorial.module.css";
import { cleaningCover, cleaningCoverAlt, cleaningMedia } from "./media";
import BrandSystem from "./brand-system";
import BrandLoader from "./brand-loader";
import styles from "./cleaning-group.module.css";

export const metadata: Metadata = {
  title: "24/7 Cleaning Group case study · Naman Mehta",
  description: "Four websites and an AI-assisted CRM for a UK commercial cleaning group, from first enquiry to lead management.",
  robots: { index: false, follow: false },
};

const chapters = [
  { id: "overview", label: "Overview" },
  { id: "context", label: "Context" },
  { id: "ecosystem", label: "Websites" },
  { id: "quotation", label: "Quotation" },
  { id: "system", label: "Design system" },
  { id: "crm", label: "CRM" },
  { id: "ai", label: "AI" },
  { id: "impact", label: "Impact" },
] as const;

const quoteSteps = [
  { asset: "quote-before-01", step: "01", title: "Select a service", alt: "Service selection in the first quotation step" },
  { asset: "quote-before-02", step: "02", title: "Enter site details", alt: "Site requirements and timing in the second quotation step" },
  { asset: "quote-before-03", step: "03", title: "Enter contact details", alt: "Contact fields in the third quotation step" },
  { asset: "quote-before-04", step: "04", title: "Review and submit", alt: "Summary and submit action in the fourth quotation step" },
] as const;

type Asset = keyof typeof cleaningMedia;

function assetInfo(asset: Asset) {
  const [width, height] = cleaningMedia[asset];
  return { src: `/media/cleaning-group/${asset}.webp`, width, height };
}

const halfSizes = "(min-width: 64rem) calc((min(68vw, 1280px) - 64px) / 2), (min-width: 48rem) calc((100vw - 100px) / 2), calc(100vw - 64px)";
const thirdSizes = "(min-width: 64rem) calc((min(68vw, 1280px) - 96px) / 3), (min-width: 48rem) calc((100vw - 128px) / 3), calc(100vw - 64px)";
const quarterSizes = "(min-width: 64rem) calc((min(68vw, 1280px) - 96px) / 4), (min-width: 48rem) calc((100vw - 128px) / 4), calc(100vw - 64px)";

function Figure({ asset, original, title, alt, caption, step, website, sizes = halfSizes }: {
  asset: Asset;
  original?: Asset;
  title: string;
  alt: string;
  caption?: string;
  step?: string;
  website?: boolean;
  sizes?: string;
}) {
  return (
    <figure className={editorial.exhibit}>
      {step && <p className={styles.stepNumber} aria-label={`Step ${Number(step)}`}>{step}</p>}
      <div className={`${editorial.mediaSurface} ${styles.frame}`}>
        <ImageTrigger src={assetInfo(asset).src} original={original ? assetInfo(original) : undefined}
          title={title} website={website} className={styles.frameImage}>
          <Image {...assetInfo(asset)} alt={alt} sizes={sizes} loading="lazy" />
        </ImageTrigger>
      </div>
      <figcaption>
        <strong>{title}</strong>
        {caption && <span>{caption}</span>}
      </figcaption>
    </figure>
  );
}

export default function CleaningGroupStudy() {
  return (
    <main className={styles.study} id="main-content" tabIndex={-1}>
      <header className={editorial.hero} data-nav-scroll-boundary>
        <p className={editorial.eyebrow}>B2B • Web design • AI-assisted CRM</p>
        <h1 className={editorial.heroTitle} data-project-heading>24/7 Cleaning Group</h1>
        <ProjectHero name={projectHeroNames.cleaningGroup} title="24/7 Cleaning Group" className={styles.heroImage}
          src={cleaningCover} alt={cleaningCoverAlt} />
      </header>

      <section id="overview" className={editorial.overview} tabIndex={-1} aria-labelledby="overview-title">
        <h2 id="overview-title">Overview</h2>
        <div>
          <p>24/7 Cleaning Group provides commercial cleaning services across the UK. An initial Fleet Washing website led to three more websites and an AI-assisted CRM for managing enquiries and sales.</p>
          <p>As the sole product designer, I worked with the project manager and developers from requirements through handoff and responsive implementation.</p>
          <dl className={editorial.metadata}>
            <div><dt>Role</dt><dd>Sole Product Designer</dd></div>
            <div><dt>Platform</dt><dd>Responsive web and CRM</dd></div>
            <div><dt>Design timeline</dt><dd>July–August 2026</dd></div>
            <div><dt>Design duration</dt><dd>Approximately 1.5 months</dd></div>
            <div><dt>Deliverables</dt><dd>Four websites and one AI-assisted CRM</dd></div>
            <div><dt>Team</dt><dd>Designer, developers and project manager</dd></div>
            <div><dt>Status</dt><dd>Websites launched; CRM in development</dd></div>
          </dl>
        </div>
      </section>

      <ChapterIndex chapters={chapters} />

      <CaseSection id="context" label="UNDERSTANDING THE BUSINESS"
        title={<><span className={typography.headingSupport}>Make a commercial cleaning provider</span> easier to trust and contact.</>}
        intro="Facility managers, fleet operators, municipalities, government bodies and stadium operators need to understand whether a provider can handle their operational requirements before requesting a quote. The client wanted a serious, industrial identity that appealed to large organisations, with enquiries as the main business objective.">
        <div className={styles.stack}>
          <p className={styles.prose}>With a tight timeline, I focused on competitive analysis, discussions with the client and PM, and the client’s sitemap and section ideas. I prioritised service clarity, trust signals, results and visible routes to request a quotation.</p>
          <ul className={styles.priorities}>
            <li>Establish credibility through operational imagery, client logos and existing certifications.</li>
            <li>Make relevant services and industries easy to discover.</li>
            <li>Reduce the effort of submitting a quotation.</li>
          </ul>
        </div>
      </CaseSection>

      <BrandLoader />

      <CaseSection id="ecosystem" label="SERVICE DISCOVERY"
        title={<>One parent brand. <span className={typography.headingSupport}>Three specialist websites.</span></>}
        intro="The Cleaning Group website gives customers a place to discover the group’s services, request a quote directly or visit the relevant specialist website. Fleet Washing, Truck Washing and Pressure Washing share familiar patterns while each serves a different set of operational needs.">
        <div className={styles.stack}>
          <div className={styles.ecosystem}>
            <div className={styles.parent}>
              <strong>24/7 Cleaning Group</strong>
              <span>Parent website · direct quotation entry point</span>
            </div>
            <svg className={styles.connectors} aria-hidden="true" viewBox="0 0 400 35" preserveAspectRatio="none">
              <path d="M200 0v16M50 35V16h300v19M150 16v19M250 16v19" vectorEffect="non-scaling-stroke" />
            </svg>
            <ul>
              <li>Fleet Washing</li>
              <li>Truck Washing</li>
              <li>Pressure Washing</li>
              <li className={styles.outsideScope}>Cleaning Services <span>Existing website · outside my design scope</span></li>
            </ul>
            <p><strong>Intended workflow</strong> · Enquiries from the designed websites come together in the central CRM.</p>
          </div>
          <Figure asset="group-hero" original="group-full" website title="24/7 Cleaning Group website"
            alt="Parent website opening section with commercial cleaning imagery and a quote action"
            caption="The parent website introduces the group and a clear path to request a quote." sizes={caseHeroSizes} />
          <div className={styles.serviceGrid}>
            <Figure asset="fleet-hero" original="fleet-full" website title="Fleet Washing" sizes={thirdSizes}
              alt="Fleet Washing homepage hero with a commercial fleet yard and a Get a Quote button"
              caption="The Fleet Cleaning website leads with its operational fleet and specialist services." />
            <Figure asset="truck-hero" original="truck-full" website title="Truck Washing" sizes={thirdSizes}
              alt="Truck Washing opening section with operational photography and service navigation"
              caption="Operational photography and service navigation make truck washing capabilities visible." />
            <Figure asset="pressure-hero" original="pressure-full" website title="Pressure Washing" sizes={thirdSizes}
              alt="Pressure Washing opening section with yellow accents on a dark background"
              caption="Dark visual identity and yellow accents distinguish the specialist industrial service." />
          </div>
          <details className={styles.details}>
            <summary>See the parent website’s service discovery design</summary>
            <Figure asset="group-services" title="Service discovery"
              alt="The parent website’s Businesses page, showing navigation to the group’s services" />
          </details>
        </div>
      </CaseSection>

      <CaseSection id="quotation" label="REDUCING FRICTION"
        title={<>Four steps <span className={typography.headingSupport}>became</span> one.</>}
        intro="The initial brief favoured a detailed, multi-step quotation journey so the business could capture more information upfront. I raised concerns about the amount of effort required from prospective customers. After launch, the SEO teammate reported that quotation requests were lower than expected.">
        <div className={styles.stack}>
          <p className={styles.prose}>I consolidated the journey into a single form, removing the need to navigate through separate stages. Customers could select a service, provide site and timing information and enter their contact details in one place.</p>
          <p className={styles.note}>These Pressure Washing designs illustrate both versions of the quotation experience. The deployed Fleet Washing forms differed.</p>
          <div className={styles.comparison}>
            <div className={styles.before}>
              <h3>Before · Four steps</h3>
              <div className={styles.steps}>
                {quoteSteps.map(step => <Figure key={step.asset} {...step} sizes={quarterSizes} />)}
              </div>
            </div>
            <div className={styles.after}>
              <h3>After · One quotation form</h3>
              <Figure asset="quote-after" step="01" title="Consolidated quotation"
                alt="One Pressure Washing quotation form collecting service, site, timing and contact information"
                caption="Service, site and timing information, and contact details in one place." />
            </div>
          </div>
          <p className={styles.prose}><strong>Outcome</strong> · Following the redesign, the team reported an increase in quotation requests. Exact conversion figures are unavailable.</p>
        </div>
      </CaseSection>

      <section id="system" className={editorial.chapter} tabIndex={-1} aria-labelledby="system-title">
        <BrandSystem />
      </section>

      <CaseSection id="crm" label="FROM ENQUIRIES TO ACTION"
        title={<><span className={typography.headingSupport}>Giving internal teams</span> one place to manage leads.</>}
        intro="As the project expanded, the client requested a new CRM to consolidate lead follow-ups, bookings, proposals and operational information that had previously been handled through a separate platform. I designed the experience from scratch, focusing on usability and information hierarchy.">
        <div className={styles.stack}>
          <p className={styles.note}>CRM screens contain illustrative dummy data. Backend development was ongoing at the time of this case study.</p>
          <Figure asset="crm-dashboard-focus" original="crm-dashboard" title="Dashboard · See what needs attention"
            alt="CRM dashboard preview with demo lead metrics, trends and a pipeline funnel"
            caption="The dashboard brings together lead trends, pipeline stages, outcomes, sources, tasks and enquiry activity so teams can identify follow-up opportunities."
            sizes={caseHeroSizes} />
          <Figure asset="crm-leads" title="Lead pipeline · Know where each conversation stands"
            alt="Kanban lead pipeline with demo records grouped by status"
            caption="The Kanban view groups leads by status, making sales progression easier to scan and follow up."
            sizes={caseHeroSizes} />
        </div>
      </CaseSection>

      <CaseSection id="ai" label="HUMAN-CENTRED AI"
        title={<>Let AI handle the repetitive work, <span className={typography.headingSupport}>not the final decision.</span></>}
        intro="The client wanted AI integration. I suggested response analysis, reply assistance, reminders and prioritisation to help the internal team act on leads more efficiently.">
        <div className={styles.stack}>
          <p className={styles.prose}>The AI-assisted design surfaces customer intent, context and recommended next actions. Users can review and refine suggested replies before deciding what to send.</p>
          <p className={styles.prose}>I scoped the experience around what developers could realistically implement within the timeline.</p>
          <div className={styles.evidence}>
            <Figure asset="crm-lead-detail" title="Lead context and AI intelligence"
              alt="Lead detail with customer context and an AI intelligence panel"
              caption="The team can review recommended next actions alongside the lead’s details." />
            <Figure asset="crm-communication-focus" original="crm-communication" title="Conversation workspace"
              alt="CRM conversation inbox and customer context"
              caption="Keep the customer exchange and lead context together." />
          </div>
          <div className={styles.evidence}>
            <Figure asset="crm-ai-reply-focus" original="crm-communication" title="Response analysis and suggested reply"
              alt="CRM conversation detail showing AI response analysis and a suggested reply"
              caption="The team reviews and edits suggested text before sending it." />
            <Figure asset="crm-tasks" title="AI reminders"
              alt="CRM task list with demo data and AI-assisted reminders"
              caption="Reminders support follow-up prioritisation." />
          </div>
        </div>
      </CaseSection>

      <CaseSection id="impact" label="IMPACT & LEARNINGS"
        title={<>An initial website led to a <span className={typography.headingSupport}>broader client engagement.</span></>}
        intro="Following the first website delivery, the client returned for three additional websites and an AI-assisted CRM.">
        <dl className={`${outcomes.outcomes} ${styles.impactMetrics}`}>
          <div><dt>Project deliverables</dt><dd>1 → 5</dd></div>
          <div><dt>Quotation steps</dt><dd>4 → 1</dd></div>
          <div><dt>Months of website design</dt><dd>1.5</dd></div>
        </dl>
        <p className={styles.metricNote}>The quotation figure reflects the supplied Pressure Washing form comparison.</p>
        <div className={`${outcomes.feedback} ${styles.impactFeedback}`}>
          <div>
            <h3>Faster delivery</h3>
            <p>Shared design foundations helped accelerate subsequent website designs. I recall completing some in approximately four to seven days.</p>
          </div>
          <div>
            <h3>More quotation requests</h3>
            <p>The team reported increased enquiries following the simplification of the quotation experience.</p>
          </div>
        </div>
        <div className={styles.reflection}>
          <h3>Learnings and reflection</h3>
          <p className={styles.prose}>Tight delivery timelines meant that some intended interactions, textures and hero treatments were simplified during development. I helped developers adapt the desktop-first designs to responsive layouts and supported additional CRM requirements during development. With more time, I would refine the websites toward a more minimal industrial identity and explore deeper AI assistance for repetitive CRM tasks.</p>
          <p className={styles.note}>The websites were developed and deployed. Production designs differ from the original designs shown here. The CRM was in backend development at the time of this case study. Its AI and dashboard features are design proposals.</p>
        </div>
      </CaseSection>

      <footer className={styles.footer}>
        <Link href="/#work" prefetch={false}><span aria-hidden="true">←</span> Back to Selected Work</Link>
        <Link href="/work/homepro" prefetch={false}>HomePro <span aria-hidden="true">→</span></Link>
      </footer>
    </main>
  );
}
