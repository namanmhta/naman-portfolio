import type { Metadata } from "next";
import ProjectHero from "../_components/project-hero";
import { projectHeroNames } from "../_components/project-transition";
import Link from "next/link";
import leepHero from "../../../assets/leep-hero.webp";
import ChapterIndex from "../_components/chapter-index";
import { CaseSection, Exhibit, Subheading } from "../_components/editorial";
import editorial from "../_components/editorial.module.css";
import typography from "../../../styles/editorial.module.css";
import styles from "./leep-ring.module.css";
import { leepMedia } from "./media";

export const metadata: Metadata = {
  title: "Leep Ring case study · Naman Mehta",
  description: "How Naman Mehta redesigned Home, Sleep and Activity and designed the first Vitals overview for the Leep Ring companion app.",
  robots: { index: false, follow: false },
};

const chapters = [
  { id: "overview", label: "Overview" },
  { id: "product", label: "Product" },
  { id: "challenge", label: "Challenge" },
  { id: "discovery", label: "Discovery" },
  { id: "designing-home", label: "Home redesign" },
  { id: "vitals", label: "Vitals" },
  { id: "sleep", label: "Sleep" },
  { id: "activity", label: "Activity" },
  { id: "outcomes", label: "Outcomes" },
  { id: "reflection", label: "Reflection" },
] as const;

type Figure = { asset: keyof typeof leepMedia; title: string; alt: string; caption: string };

const productSizes = "(min-width: 64rem) calc(min(68vw, 1280px) - 24px - 2 * clamp(12px, 1.5vw, 24px)), (min-width: 40rem) calc(100vw - 64px - 2 * clamp(8px, 1vw, 12px) - 2 * clamp(12px, 1.5vw, 24px)), calc(100vw - 80px)";
const phoneSizes = "(min-width: 30rem) 304px, min(304px, calc(100vw - 80px))";
const chartSizes = "(min-width: 64rem) calc((min(68vw, 1280px) - 48px) / 2 - 2 * clamp(12px, 1.5vw, 24px)), (min-width: 48rem) calc((100vw - 112px) / 2 - 2 * clamp(12px, 1.5vw, 24px)), calc(100vw - 80px)";
const trioSizes = "(min-width: 72rem) min(304px, calc((min(68vw, 1280px) - 72px) / 3 - 2 * clamp(12px, 1.5vw, 24px))), " + phoneSizes;

function LeepFigure({ asset, title, caption, alt, sizes }: Figure & { sizes?: string }) {
  const [width, height] = leepMedia[asset];
  const imageSizes = sizes ?? (height > width * 1.35 ? phoneSizes : chartSizes);
  return <Exhibit images={[{ src: `/media/leep-ring/${asset}.webp`, width, height, title, caption, alt }]} sizes={imageSizes} />;
}

function Figures({ items }: { items: readonly [Figure, Figure] | readonly [Figure, Figure, Figure] }) {
  return (
    <div className={`${editorial.exhibitGrid} ${styles.stackFigures}`} data-columns={items.length}>
      {items.map(figure => <LeepFigure key={figure.asset} {...figure} sizes={items.length === 3 ? trioSizes : undefined} />)}
    </div>
  );
}

export default function LeepRingStudy() {
  return (
    <main className={styles.study} id="main-content" tabIndex={-1}>
      <header className={editorial.hero} data-nav-scroll-boundary>
        <p className={editorial.eyebrow}>Leep Ring · Wearable health technology</p>
        <h1 className={editorial.heroTitle} data-project-heading><span className={typography.headingSupport}>Bringing a more human experience to</span> personal health tracking.</h1>
        <ProjectHero name={projectHeroNames.leepRing} title="Leep Ring" className={styles.heroImage} src={leepHero}
          alt="Leep smart ring and its companion app’s Sleep screen on a dark background" />
      </header>

      <section className={styles.overview} id="overview" tabIndex={-1} aria-labelledby="overview-title">
        <h2 id="overview-title">Overview</h2>
        <div>
          <p>I worked with the developer, QA and project manager on the companion app. My contribution covered the mobile software experience. The physical smart ring’s design and engineering were outside my scope.</p>
          <dl className={styles.metadata}>
            <div><dt>Role</dt><dd>Product Designer</dd></div>
            <div><dt>Duration</dt><dd>2–3 months</dd></div>
            <div><dt>Industry</dt><dd>Health technology / Wearables</dd></div>
            <div><dt>Platform</dt><dd>iOS and Android</dd></div>
            <div><dt>Team</dt><dd>Developer, QA and Project Manager</dd></div>
            <div><dt>Scope</dt><dd>Home, Sleep, Activity and Vitals</dd></div>
            <div><dt>Status</dt><dd>Core experiences launched</dd></div>
          </dl>
        </div>
      </section>

      <ChapterIndex chapters={chapters} />

      <CaseSection id="product" label="01 / THE PRODUCT" title={<><span className={typography.headingSupport}>What is</span> Leep?</>}
        intro="Leep pairs a smart ring with a mobile companion app. The ring records measurements and the app helps people see patterns in their sleep, movement, recovery, stress and vital signs.">
        <LeepFigure asset="product" sizes={productSizes} title="The Leep smart ring"
          alt="Product composition featuring the Leep smart ring and its charging case"
          caption="The wearable collects data. The companion app is where people make sense of it." />
        <dl className={styles.categories}>
          <div><dt>Sleep</dt><dd>Rest and recovery</dd></div>
          <div><dt>Activity</dt><dd>Daily movement and progress</dd></div>
          <div><dt>Stress</dt><dd>Understanding daily patterns</dd></div>
          <div><dt>Vitals</dt><dd>Key body measurements</dd></div>
        </dl>
      </CaseSection>

      <CaseSection id="challenge" label="02 / THE CHALLENGE" title={<><span className={typography.headingSupport}>A score needed</span> context.</>}
        intro="In the live app and its designs, headline health scores dominated the first view. Daily measurements were already there, but they took more effort to find and interpret.">
        <div className={styles.split}>
          <div className={styles.prose}>
            <h3><span className={typography.headingSupport}>Make the</span> reason behind the number <span className={typography.headingSupport}>easier to see.</span></h3>
            <p>A score could tell someone how they were doing at a glance. The measurements and their context could tell them what was typical, what had changed and what to look at next.</p>
            <p>The client also wanted the app to feel more personal while keeping Leep’s recognisable visual identity.</p>
          </div>
          <LeepFigure asset="home-score-detail" title="Original Home, detail"
            alt="The original Home view gives prominent space to an overall score of 85 and a sleep score of 82, with smaller measurements below"
            caption="The hierarchy drew attention to the scores before the measurements behind them." />
        </div>
      </CaseSection>

      <CaseSection id="discovery" label="03 / DISCOVERY" title={<><span className={typography.headingSupport}>Understanding</span> what mattered.</>}
        intro="I audited the live app and its Figma screens, used Mobbin to review mobile health-data patterns, and discussed competing experiences and reference screens with the client.">
        <div className={styles.prose}>
          <p>I reviewed iterations with the client and gathered informal feedback from people who tried them. Four priorities guided the work.</p>
        </div>
        <ol className={styles.priorities} role="list">
          <li><strong>Make the daily check-in useful</strong><p>Put the day’s most meaningful measurement in view first.</p></li>
          <li><strong>Give readings context</strong><p>Show how a reading compares with someone’s usual patterns.</p></li>
          <li><strong>Keep the app recognisable</strong><p>Carry Leep’s colour and visual language through the new layouts.</p></li>
          <li><strong>Organise the details</strong><p>Group related measurements and give charts enough room to read.</p></li>
        </ol>
      </CaseSection>

      <CaseSection id="designing-home" label="04 / DESIGNING HOME" title={<>Beyond <span className={typography.headingSupport}>the</span> score.</>}
        intro="I explored how greetings, daily measurements and Leep’s visual identity could make the Home screen feel more personal.">
        <Figures items={[
          { asset: "home-before", title: "Original", alt: "Original Home screen with large numerical health scores and smaller sleep summaries", caption: "A score-led hierarchy put numerical summaries first." },
          { asset: "home-exploration", title: "Exploration", alt: "Night-time imagery behind a ring counting down to the sleep window", caption: "Night-time imagery and a countdown explored a more expressive way to make the screen personal." },
          { asset: "home-refined", title: "Refined design", alt: "Home with a contextual greeting, a ring showing 7 hours 23 minutes of sleep and a section called Last night’s headlines", caption: "The greeting, 7 hr 23 min sleep ring and last night’s highlights made the first view easier to scan." },
        ]} />
        <p className={styles.note}>The photograph made the exploration expressive, but it competed with the daily reading. I kept the contextual greeting and gave the sleep measurement the space and contrast it needed.</p>
      </CaseSection>

      <CaseSection id="vitals" label="05 / VITALS" title={<>One chart <span className={typography.headingSupport}>at a time.</span></>}
        intro="I designed Leep’s first dedicated Vitals overview. A headline heart-rate reading gives the screen a starting point, with related measurements grouped below it.">
        <div className={styles.split}>
          <LeepFigure asset="vitals-overview" title="Vitals overview"
            alt="Your vitals today screen with a red gauge showing a sample heart rate of 68 beats per minute"
            caption="A prominent reading gives the overview a clear entry point." />
          <div className={styles.prose}>
            <h3>Give related measurements <span className={typography.headingSupport}>one place to read.</span></h3>
            <p>Heart Rate and Heart Rate Variability share chart space through tabs. A consistent place for the selected chart and its summary lets people switch measures without scanning past a long list of graphs.</p>
            <p>Oxygen saturation and skin temperature follow the same pattern. The readings in these exhibits are illustrative design data.</p>
          </div>
        </div>
        <div className={styles.detailFigures}>
          <Figures items={[
            { asset: "vitals-heart-rate", title: "Heart rate chart", alt: "Heart Rate and Heart Rate Variability tabs above a line chart, baseline comparison and daily range", caption: "The selected heart-rate view keeps the baseline and daily range beside the chart." },
            { asset: "vitals-other-metrics", title: "Related measurements", alt: "Oxygen Saturation and Skin Temperature tabs with skin temperature selected and values in degrees Celsius", caption: "The skin-temperature view reuses the layout with its own chart and summaries." },
          ]} />
        </div>
      </CaseSection>

      <CaseSection id="sleep" label="06 / SLEEP" title={<><span className={typography.headingSupport}>More than</span> hours slept.</>}
        intro="Sleep needed to explain how a night compared with someone’s usual patterns. I paired time asleep with personal context and explored ways to understand recovery and consistency over time.">
        <div className={styles.split}>
          <div className={styles.prose}>
            <h3><span className={typography.headingSupport}>A more</span> personal overview</h3>
            <p>Lead with the previous night’s duration and usual range, then ask how rested the person feels. That check-in adds something the ring cannot infer from duration alone.</p>
          </div>
          <LeepFigure asset="sleep-overview" title="Sleep overview"
            alt="Sleep dashboard with a greeting, sleep-duration ring, usual range and a slider for how rested the user feels"
            caption="The sleep-duration ring leads. The usual range and rest check-in add personal context." />
        </div>

        <Subheading title={<><span className={typography.headingSupport}>Understanding</span> patterns</>}>
          <p>Show how sleep stages contribute to restorative sleep and give self-reported rest its own trend. The two views answer different questions about the same night.</p>
        </Subheading>
        <Figures items={[
          { asset: "sleep-restorative", title: "Restorative sleep", alt: "Deep and REM sleep proportions alongside time asleep, time in bed and sleep efficiency", caption: "The summary makes the components of restorative sleep visible." },
          { asset: "sleep-rest-trends", title: "Self-reported rest", alt: "A purple trend chart with a legend for five self-reported levels of rest", caption: "The chart shows changes in how rested someone felt across nights." },
        ]} />

        <Subheading title={<><span className={typography.headingSupport}>Building</span> consistent routines</>}>
          <p>These explorations gave people ways to review how often they kept to their usual schedule and to set a bedtime and wake-up time that suited them.</p>
        </Subheading>
        <Figures items={[
          { asset: "sleep-steady-nights", title: "Steady nights", alt: "An eight-week grid marks nights by how closely they followed the usual bedtime", caption: "A longer view gives one late night less weight." },
          { asset: "sleep-window", title: "Set a sleep window", alt: "A bedtime and wake-up time picker shows the resulting total sleep window", caption: "Bedtime and wake-up controls show the resulting window before it’s confirmed." },
        ]} />
      </CaseSection>

      <CaseSection id="activity" label="07 / ACTIVITY" title={<><span className={typography.headingSupport}>Making</span> movement <span className={typography.headingSupport}>meaningful.</span></>}
        intro="I carried the same hierarchy into Activity, where a daily active-time overview leads into goals, movement and time spent in different heart-rate zones.">
        <Figures items={[
          { asset: "activity-overview", title: "Daily activity", alt: "A green active-time ring with a usual range and progress towards the daily goal", caption: "Active time leads, with the usual range and remaining time to reach the goal directly below." },
          { asset: "activity-movement", title: "Movement patterns", alt: "A daily step total, distance and a bar chart showing when movement happened", caption: "The daily total and movement chart show how steps accumulated." },
          { asset: "activity-heart-rate-zones", title: "Heart-rate zones", alt: "Weekly time in heart-rate zones with five colour-coded bars for effort levels", caption: "The weekly total and breakdown show where effort went." },
        ]} />
        <Subheading title={<><span className={typography.headingSupport}>One language.</span> Different health insights.</>}>
          <p>The circular overview gives purple Sleep and green Activity a familiar starting point. Red Vitals puts a current reading first. Each keeps related figures and chart controls in predictable places so the detail can change without changing how people read the screen.</p>
        </Subheading>
      </CaseSection>

      <CaseSection id="outcomes" label="08 / OUTCOMES" title={<>Four core experiences <span className={typography.headingSupport}>went live.</span></>}
        intro="The core experiences launched, and the client expressed satisfaction with the work. I didn’t have access to quantitative post-launch usage analytics.">
        <dl className={styles.outcomes}>
          <div><dt>Core experiences redesigned</dt><dd>3</dd></div>
          <div><dt>New Vitals overview</dt><dd>1</dd></div>
          <div><dt>Months of design involvement</dt><dd>2–3</dd></div>
        </dl>
        <Subheading title={<><span className={typography.headingSupport}>App Store</span> feedback</>}>
          <p>These paraphrased App Store reviews describe two experiences. The review years and app versions are unverified, so they don’t establish a before-and-after comparison.</p>
        </Subheading>
        <div className={styles.feedback}>
          <div><h3><span className={typography.headingSupport}>Reaching the</span> statistics</h3><p>A reviewer described scrolling past advice to reach their statistics and seeing sections change order.</p></div>
          <div><h3><span className={typography.headingSupport}>Finding the</span> data</h3><p>Another reviewer found their data easy to locate and flagged an issue with temperature conversion.</p></div>
        </div>
      </CaseSection>

      <CaseSection id="reflection" label="09 / REFLECTION" title={<>Personalisation <span className={typography.headingSupport}>with purpose.</span></>}>
        <div className={styles.reflection}>
          <p>The expressive Home exploration helped me see what made the app feel personal. The refined direction kept the context that spoke to the individual and gave useful measurements more room.</p>
          <p>With structured usability testing and post-launch data, I’d measure how quickly people can find a daily reading and check whether they understand it in relation to their usual patterns.</p>
        </div>
      </CaseSection>

      <footer className={styles.footer}>
        <Link href="/#work" prefetch={false}>← Back to Selected Work</Link>
        <Link href="/#contact" prefetch={false}>Contact</Link>
        <Link href="/work/homepro" prefetch={false}>HomePro →</Link>
      </footer>
    </main>
  );
}
