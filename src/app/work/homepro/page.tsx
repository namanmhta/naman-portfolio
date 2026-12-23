import type { Metadata } from "next";
import ProjectHero from "../_components/project-hero";
import { projectHeroNames } from "../_components/project-transition";
import Link from "next/link";
import ChapterIndex from "../_components/chapter-index";
import { CaseSection, Exhibit, Subheading } from "../_components/editorial";
import editorial from "../_components/editorial.module.css";
import typography from "../../../styles/editorial.module.css";
import { homeProMedia } from "./media";
import AssistantExhibit from "./assistant-exhibit";
import styles from "./homepro.module.css";
import homeProHero from "../../../assets/homepro-hero.webp";

export const metadata: Metadata = {
  title: "HomePro case study · Naman Mehta",
  description: "How Naman Mehta designed the AI-assisted customer app, service provider app and admin dashboard for HomePro.",
  robots: { index: false, follow: false },
};

const chapters = [
  { id: "overview", label: "Overview" },
  { id: "research", label: "Research" },
  { id: "customer", label: "Customer" },
  { id: "provider", label: "Provider" },
  { id: "admin", label: "Admin" },
  { id: "delivery", label: "Delivery" },
] as const;

type Asset = keyof typeof homeProMedia;
type Figure = { asset: Asset; title: string; alt: string; caption?: string };

const exhibitPadding = "clamp(12px, 1.5vw, 24px)";

function railSizes(size: (rail: string, stacked: boolean) => string) {
  const desktop = size("min(68vw, 1280px) - 2 * clamp(8px, 1vw, 12px)", false);
  const tablet = size("100vw - 64px - 2 * clamp(8px, 1vw, 12px)", false);
  const mobile = size("100vw - 56px", true);
  return `(min-width: 64rem) ${desktop}, (min-width: 40rem) ${tablet}, ${mobile}`;
}

function exhibitSizes(columns: number, isPhone = false) {
  return railSizes((rail, stacked) => {
    const count = stacked ? 1 : columns;
    const width = `(${rail} - ${(count - 1) * 24}px) / ${count} - 2 * ${exhibitPadding}`;
    return isPhone ? `min(304px, ${width})` : `calc(${width})`;
  });
}

const single = exhibitSizes(1);
const split = exhibitSizes(2);
const phone = exhibitSizes(3, true);
const phonePair = exhibitSizes(2, true);
const waitingWidth = (rail: string) => `min(304px, (${rail} - 24px - 5 * ${exhibitPadding}) / 3)`;
const waitingBefore = railSizes((rail, stacked) => stacked ? `min(304px, ${rail} - 2 * ${exhibitPadding})` : waitingWidth(rail));
const waitingAfter = railSizes((rail, stacked) => stacked ? `min(304px, (${rail} - 3 * ${exhibitPadding}) / 2)` : waitingWidth(rail));

function toExhibitImage({ asset, ...figure }: Figure) {
  const [width, height, version = "full"] = homeProMedia[asset];
  return { ...figure, src: `/media/homepro/${asset}-${version}.webp`, width, height };
}

function HomeProFigure({ sizes = single, ...figure }: Figure & { sizes?: string }) {
  return <Exhibit images={[toExhibitImage(figure)]} sizes={sizes} />;
}

function ScreenSequence({ figures, sizes = phone }: { figures: readonly Figure[]; sizes?: string }) {
  return (
    <div className={editorial.exhibitGrid} data-columns={figures.length}>
      {figures.map(figure => <HomeProFigure key={figure.asset} {...figure} sizes={sizes} />)}
    </div>
  );
}

const completionReview = {
  asset: "provider-completion",
  title: "Review before ending service",
  alt: "End Service modal with service time, an image area and completion report",
  caption: "The provider reviews time, photos and the report before ending the service.",
} as const;

const issueReview = {
  asset: "admin-issue",
  title: "Incomplete Issue",
  alt: "An issue card with complaint, Under Review status, linked parties and booking, provider history, and review actions",
  caption: "The issue card puts the complaint, linked booking and provider history beside the review actions.",
} as const;

export default function HomeProStudy() {
  return (
    <main className={styles.study} id="main-content" tabIndex={-1}>
      <header className={editorial.hero} data-nav-scroll-boundary>
        <p className={editorial.eyebrow}>HomePro · AI-powered service marketplace</p>
        <h1 className={editorial.heroTitle} data-project-heading><span className={typography.headingSupport}>Rethinking</span> home services <span className={typography.headingSupport}>through</span> one connected ecosystem.</h1>
        <ProjectHero
          name={projectHeroNames.homepro}
          title="HomePro"
          className={styles.heroImage}
          src={homeProHero}
          alt="HomePro customer and provider apps alongside the operations dashboard"
        />
      </header>

      <section id="overview" className={editorial.overview} tabIndex={-1} aria-labelledby="overview-title">
        <h2 id="overview-title">Overview</h2>
        <div>
          <p>HomePro is an AI-assisted home services platform connecting customers, service providers and business operations across three products.</p>
          <p>As the sole product designer, I designed the customer app, provider app and admin dashboard, created the design system, and supported developer handoff, implementation and QA.</p>
          <dl className={editorial.metadata}>
            <div><dt>Role</dt><dd>Sole Product Designer</dd></div>
            <div><dt>Platform</dt><dd>Mobile &amp; desktop</dd></div>
            <div><dt>Design phase</dt><dd>2 months</dd></div>
            <div><dt>Project duration</dt><dd>11 months</dd></div>
            <div><dt>Team</dt><dd>Designer, developers, PM and QA</dd></div>
            <div><dt>Status</dt><dd>Publicly launched, owner-confirmed</dd></div>
          </dl>
        </div>
      </section>

      <ChapterIndex chapters={chapters} />

      <CaseSection id="context" label="Business context" title={<><span className={typography.headingSupport}>Making</span> home services easier to access.</>}>
        <dl className={styles.audiences}>
          <div><dt>Customer</dt><dd>Describe a problem and find a suitable service provider.</dd></div>
          <div><dt>Provider</dt><dd>Review service requests, send quotations and manage work.</dd></div>
          <div><dt>Admin</dt><dd>Oversee bookings, providers and service exceptions.</dd></div>
        </dl>
        <div className={styles.insight}>
          <h3>Owning the experience <span className={typography.headingSupport}>across three products</span></h3>
          <p>I designed all three interfaces and their connected workflows, created the design system, and supported developer handoff and implementation.</p>
        </div>
      </CaseSection>

      <CaseSection id="research" label="Research & discovery" title={<><span className={typography.headingSupport}>Understanding the</span> service journey <span className={typography.headingSupport}>from three perspectives.</span></>}
        intro="I used internal interviews, observation, QA usability walkthroughs, and discussions with the PM and developers to surface where the journey needed more clarity.">
        <dl className={styles.mapping}>
          <div><dt>Customers may not know the service category</dt><dd>Start with a description the assistant can help clarify.</dd></div>
          <div><dt>Frequency changes how work is booked</dt><dd>Separate one-time and regular service paths.</dd></div>
          <div><dt>Waiting leaves the next step uncertain</dt><dd>Expose Cancel and Try Another Provider and keep the request visible on Home.</dd></div>
          <div><dt>Provider completion and customer confirmation can differ</dt><dd>Separate the confirmation and reporting decisions.</dd></div>
          <div><dt>Exceptions reach a different team</dt><dd>Bring linked booking and provider context into review.</dd></div>
        </dl>
        <AssistantExhibit />
        <Subheading title={<><span className={typography.headingSupport}>One booking.</span> Three connected products.</>}>
          <p>A reconstruction of the designed workflow. The lanes show design intent across the three interfaces. The exact runtime transitions weren’t independently verified.</p>
        </Subheading>
        <div className={styles.blueprint}>
          <table role="table">
            <caption className={styles.srOnly}>Reconstructed service workflow by audience and phase</caption>
            <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Audience</th><th scope="col" role="columnheader">Request</th><th scope="col" role="columnheader">Service</th><th scope="col" role="columnheader">Completion or exception</th></tr></thead>
            <tbody role="rowgroup">
              <tr role="row"><th scope="row" role="rowheader">Customer</th><td role="cell" data-phase="Request">Describe the issue and select a service model</td><td role="cell" data-phase="Service">Follow the booking</td><td role="cell" data-phase="Outcome">Approve completion or report unfinished work</td></tr>
              <tr role="row"><th scope="row" role="rowheader">Provider</th><td role="cell" data-phase="Request">Review details and respond with a quotation</td><td role="cell" data-phase="Service">Manage time and document the job</td><td role="cell" data-phase="Outcome">Review the evidence and request completion</td></tr>
              <tr role="row"><th scope="row" role="rowheader">Admin</th><td role="cell" data-phase="Request">Oversee live requests</td><td role="cell" data-phase="Service">Monitor booking status</td><td role="cell" data-phase="Outcome">Review issues with booking and provider context</td></tr>
            </tbody>
          </table>
        </div>
        <Subheading title={<>Built from scratch. <span className={typography.headingSupport}>Grounded in an existing brand.</span></>}>
          <p>I built a shared design system using the client’s logo, its two primary colours and Lato, from regular through bold. The system gave the apps and the dashboard a consistent starting point as the workflows changed.</p>
        </Subheading>
      </CaseSection>

      <CaseSection id="customer" label="01 / Customer experience" title={<><span className={typography.headingSupport}>Start with the</span> problem, <span className={typography.headingSupport}>not the service category.</span></>}
        intro="The assistant gives customers a way to explain what’s happening in their own words. It can ask for more context before they choose a service.">
        <ScreenSequence figures={[
          { asset: "customer-home", title: "Describe the issue", alt: "Assistant home with a text input, microphone and booking shortcuts", caption: "Start with text or the microphone without choosing a category." },
          { asset: "customer-conversation", title: "Ask for useful evidence", alt: "A voice message, a request for a sink photo, an attachment area and a plumbing suggestion", caption: "The conversation combines voice and photo attachments and suggests plumbing." },
          { asset: "customer-recommendations", title: "Compare local providers", alt: "Regular Service list with a Best Match card and provider booking actions", caption: "This separate regular-service screen shows ratings, a Best Match and booking actions." },
        ]} />

        <Subheading title={<><span className={typography.headingSupport}>Not every service is a</span> one-time job.</>}>
          <p>The up-front choice sets expectations across all three products. A one-time detail view prioritizes the current visit. Regular service makes the next visit, rescheduling and the rate structure visible.</p>
        </Subheading>
        <ScreenSequence figures={[
          { asset: "customer-frequency", title: "Choose a service model", alt: "Bottom sheet offering One-time job and Regular job" },
          { asset: "customer-one-time", title: "One-time booking", alt: "Booking details with a price, elapsed time and service-image section", caption: "The price, timer and service documentation describe the current visit." },
          { asset: "customer-recurring", title: "Regular booking", alt: "Weekly booking details with reschedule action, call-out fee and hourly rate", caption: "The next visit, call-out fee and hourly rate help explain the recurring arrangement." },
        ]} />

        <Subheading label="Design iteration · Customer experience" title={<>Waiting <span className={typography.headingSupport}>shouldn’t mean</span> getting stuck</>}>
          <p>The earlier waiting screen gave the customer a countdown. I added visible alternatives on the waiting screen and brought the pending request back into the Home experience.</p>
        </Subheading>
        <div className={editorial.exhibitGrid} data-columns="grouped">
          <HomeProFigure asset="waiting-before" title="Before · Passive waiting" alt="Original request-sent countdown and waiting message with no alternate controls"
            caption="The countdown is the only visible cue." sizes={waitingBefore} />
          <Exhibit sizes={waitingAfter} images={[
            toExhibitImage({ asset: "waiting-after", title: "After · More ways forward", alt: "Revised waiting screen with back, Cancel and Try Another Provider", caption: "Back, Cancel and Try Another Provider give the customer visible options." }),
            toExhibitImage({ asset: "waiting-return", title: "After · Pending request visible on Home", alt: "Home screen with a pending plumbing-job strip and timer", caption: "The compact strip gives the pending request a place on Home." }),
          ]} />
        </div>
      </CaseSection>

      <CaseSection id="provider" label="02 / Service provider experience" title={<><span className={typography.headingSupport}>From receiving a request to</span> completing the work.</>}
        intro="Providers can see upcoming work, inspect a request and send a quotation without losing track of an ongoing job.">
        <ScreenSequence figures={[
          { asset: "provider-home", title: "See the day’s work", alt: "Provider home with job counts, revenue and ongoing booking" },
          { asset: "provider-jobs", title: "Review incoming jobs", alt: "Jobs list with time model tabs, Reject and Send Quotation" },
          { asset: "provider-details", title: "Inspect a request", alt: "Job detail with frequency, scheduling, customer details area and a section for attachments" },
        ]} />
        <Subheading title={<>Executing and completing <span className={typography.headingSupport}>the service.</span></>}>
          <p>During a visit, time and service controls stay together. Before ending the service, the provider can review the documented work and then see confirmation that their part is complete.</p>
        </Subheading>
        <ScreenSequence sizes={phonePair} figures={[
          { asset: "provider-ongoing", title: "Manage elapsed time", alt: "Active job timer with Need More Time and End Service actions" },
          { asset: "provider-success", title: "Confirm provider completion", alt: "Service Completed success modal with Back to home action" },
        ]} />
        <Subheading title={<><span className={typography.headingSupport}>Make</span> revenue <span className={typography.headingSupport}>easier to scan.</span></>}>
          <p>The earlier provider view put two weekly lines and several period buttons on screen. The revision uses a single bar series, a highlighted day and a compact period selector.</p>
        </Subheading>
        <ScreenSequence sizes={split} figures={[
          { asset: "provider-chart-before", title: "Before · Comparative weekly lines", alt: "Two lines for this week and last week, with Week, Month and Year buttons" },
          { asset: "provider-chart-after", title: "After · One bar series", alt: "Single bar series with one day highlighted and a Week dropdown" },
        ]} />
      </CaseSection>

      <CaseSection id="completion" label="Cross-platform decision" title={<>Completing a job <span className={typography.headingSupport}>isn’t the same as</span> confirming it.</>}
        intro="The provider records what was done. The customer decides whether the work is complete. An unfinished-work report gives operations a separate issue to review.">
        <ScreenSequence figures={[
          { ...completionReview, title: "Provider · Review before ending service" },
          { asset: "customer-verify", title: "Customer · Approve or cancel", alt: "Verification modal with Cancel and Approve actions", caption: "The customer receives a request to approve the end of service." },
          { asset: "customer-report-modal", title: "Customer · Report unfinished work", alt: "Report Unfinished Work modal showing Back and Report", caption: "Reporting is a separate choice with a confirmation step." },
        ]} />
        <div className={styles.escalation}>
          <p className={editorial.eyebrow}>Admin review</p>
          <HomeProFigure {...issueReview} />
        </div>
        <p className={styles.evidenceNote}>These design frames show different example bookings. The sequence connects the intended workflow across products.</p>
      </CaseSection>

      <CaseSection id="admin" label="03 / Admin experience" title={<><span className={typography.headingSupport}>Giving</span> operations control <span className={typography.headingSupport}>when things go wrong.</span></>}
        intro="The dashboard brings live bookings, provider oversight and exceptions into the same workspace.">
        <div id="product-overview" className={styles.anchorTarget} tabIndex={-1}>
          <HomeProFigure asset="admin-overview" title="Operations dashboard" alt="Dashboard overview with alerts, job counts, revenue and provider ratings" />
        </div>
        <Subheading title={<>Verification <span className={typography.headingSupport}>and</span> booking oversight.</>}>
          <p>Operations can review a provider’s profile before approving or denying an application. Live booking cards surface service details, timing and status.</p>
        </Subheading>
        <ScreenSequence sizes={split} figures={[
          { asset: "admin-verification", title: "Provider verification", alt: "Provider profile drawer with application review controls" },
          { asset: "admin-bookings", title: "Live bookings", alt: "Live booking cards showing ongoing and estimate states" },
        ]} />
        <Subheading title={<><span className={typography.headingSupport}>Give admins</span> context, <span className={typography.headingSupport}>not just complaints.</span></>}>
          <p>The <a href="#completion">Incomplete Issue exhibit</a> puts the complaint alongside the people involved, the linked booking and the provider’s issue history. Admins can review those details in the same card as the available actions.</p>
        </Subheading>
        <Subheading title={<><span className={typography.headingSupport}>Every restriction needs</span> a reversal path.</>}>
          <p>The flagged profile gathers disputed jobs, complaints and performance signals for review. A dedicated Blocked tab keeps restriction reasons and status controls findable later.</p>
        </Subheading>
        <ScreenSequence sizes={split} figures={[
          { asset: "admin-flagged", title: "Review provider context", alt: "Flagged provider profile with statistics, disputes, complaints and restriction controls" },
          { asset: "admin-blocked", title: "Find blocked providers", alt: "Dedicated Blocked tab with restriction reasons and status controls" },
        ]} />
        <Subheading title={<><span className={typography.headingSupport}>Simplifying</span> historical comparisons.</>}>
          <p>Available historical data constrained what the dashboard could compare meaningfully. In this original pair, the revision removes the second series while retaining the year selector and January–December axis.</p>
        </Subheading>
        <ScreenSequence sizes={split} figures={[
          { asset: "admin-chart-before", title: "Before · This Year and Last Year", alt: "Revenue chart with two comparison series across January through December" },
          { asset: "admin-chart-after", title: "After · One series", alt: "Revenue chart with one series and the same January-to-December axis" },
        ]} />
        <Subheading title={<><span className={typography.headingSupport}>Aggregate</span> AI insights.</>}>
          <p>This secondary view groups problem patterns, suggested categories and acceptance signals for operations. Chart values throughout the case study are illustrative design data.</p>
        </Subheading>
        <HomeProFigure asset="admin-insights" title="HomePro AI insights" alt="Aggregate analytics showing common problem patterns, suggested service categories and acceptance rate"
          />
      </CaseSection>

      <CaseSection id="delivery" label="Collaboration & delivery" title={<>Managing change <span className={typography.headingSupport}>across three interconnected products.</span></>}
        intro="I began with the interfaces in sequence, then worked across them in parallel as dependencies became clearer. When client requirements changed, I aligned with the PM and developers on the shared booking flow and worked with QA to review edge cases.">
        <Subheading title={<><span className={typography.headingSupport}>From Figma to</span> product delivery.</>}>
          <p>I designed three interfaces and built one design system during the two-month design phase. I supported handoff, implementation, QA reviews and client-driven revisions across the wider project.</p>
        </Subheading>
        <div className={styles.reflection}>
          <p className={editorial.eyebrow}>Reflection</p>
          <p>Mapping who needs to see or act on a state change helped me design across product boundaries. The completion flow made that especially clear: ending the work, confirming it and reviewing an exception each need their own place in the system.</p>
        </div>
      </CaseSection>

      <footer className={styles.footer}>
        <Link href="/#work" prefetch={false} className={styles.backLink}><span aria-hidden="true">←</span> Back to Selected Work</Link>
        <span>HomePro / Naman Mehta</span>
      </footer>
    </main>
  );
}
