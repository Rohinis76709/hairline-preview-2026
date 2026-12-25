import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import { AcademyPlan, ArenaPlan, CareersPlan, FlowArrow, FlowDiagram, type FlowStep } from "@/components/home/drawings"
import { HeroDrawing } from "@/components/home/HeroDrawing"
import { CollegeInline } from "@/components/site/people"
import { Arrow, ButtonLink, SmartLink, StatList, TextLink } from "@/components/site/ui"
import { BUILD_STEPS, HOME_PEOPLE, LUMINIX_STATS } from "@/data/company"
import { programPages } from "@/data/program-pages"
import { programList } from "@/data/programs"
import { DATA_HREF, MERN_HREF } from "@/data/site-nav"
import { ARENA, CAREERS, EDU } from "@/lib/site"
import { cn } from "@/lib/utils"

/** Home page sections, top to bottom. Every one is a row of cells on the same frame. */

const H2 = "m-0 text-[clamp(32px,3.9vw,60px)] font-normal leading-[1.02] tracking-[-0.045em] text-ls-ink"
const H3 = "m-0 text-[clamp(22px,1.9vw,28px)] font-normal tracking-[-0.03em] text-ls-ink"

/** Heading in two thirds, a short text in the last third. */
function SectionHeader({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <div className="grid lg:ls-grid lg:grid-cols-3 border-b border-ls-line">
      <div className="ls-cell lg:col-span-2 lg:pb-16">
        <h2 id={id} className={cn(H2, "max-w-[18ch]")}>
          {title}
        </h2>
      </div>
      <div className="ls-cell flex flex-col gap-4 max-lg:pt-0">{children}</div>
    </div>
  )
}

/** Fills the first screen under the 73px navbar on desktop; the drawing scales to whatever height that leaves. */
export function HomeHero() {
  return (
    <section className="border-b border-ls-line">
      <div className="ls-frame grid lg:ls-grid lg:min-h-[min(calc(100svh-74px),860px)] lg:grid-cols-2">
        <div className="ls-cell flex flex-col justify-center gap-6">
          <p className="ls-rise m-0 text-[13px] font-medium uppercase tracking-[0.14em] text-ls-slate">
            Academy · Arena · Careers
          </p>
          <h1 className="ls-rise m-0 text-[clamp(2.5rem,4.2vw,3.75rem)] font-normal leading-[1.06] tracking-[-0.03em] text-[#F9FAFB] lg:max-w-[10em]">
            <span className="block">Tech training for students.</span>
            <span className="block text-[#D1D5DB]">Software for businesses.</span>
          </h1>
          <p className="ls-rise m-0 max-w-[46ch] text-lg leading-relaxed [animation-delay:120ms]">
            Students learn from working engineers and build on real projects. Businesses hire that same team to build their
            web, AI and cloud software.
          </p>
          <div className="ls-rise mt-2 flex flex-wrap gap-3 [animation-delay:200ms]">
            <ButtonLink href="/cohorts" className="group">
              Explore programs
              <Arrow />
            </ButtonLink>
            <ButtonLink href="/services" variant="outline" className="group border-ls-rule">
              Start a project
              <Arrow />
            </ButtonLink>
          </div>
        </div>
        <HeroDrawing className="border-ls-line p-4 max-lg:border-t lg:p-6" />
      </div>
    </section>
  )
}

const PATH_CELL =
  "group relative ls-cell flex flex-col gap-4 transition-colors duration-300 hover:bg-ls-surface lg:pb-12"
const PATH_TITLE = "m-0 text-[clamp(40px,5vw,76px)] font-normal leading-none tracking-[-0.05em]"
/** Stretches the path's own link over its whole cell; links inside sit above it with "relative". */
const PATH_LINK =
  "flex items-center justify-between gap-4 text-ls-ink no-underline after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-ls-ink"

const PROGRESSION = [
  { verb: "Learn", platform: EDU, Plan: AcademyPlan },
  { verb: "Compete", platform: ARENA, Plan: ArenaPlan },
  { verb: "Get hired", platform: CAREERS, Plan: CareersPlan },
]

const BUILDS = [
  { title: "Web", detail: "Web and mobile apps, portals, dashboards" },
  { title: "AI", detail: "AI features, agents, data analytics" },
  { title: "Cloud", detail: "Infrastructure, maintenance, support" },
]

export function HomePaths() {
  return (
    <section aria-labelledby="home-paths" className="border-b border-ls-line">
      <div className="ls-frame">
        <div className="ls-cell border-b border-ls-line">
          <h2 id="home-paths" className={H2}>
            Where do you want to go next?
          </h2>
        </div>
        <div className="ls-grid lg:grid-cols-[7fr_5fr]">
          <div className={PATH_CELL}>
            <span className="text-[15px]">Path 01</span>
            <h3 className={PATH_TITLE}>
              <SmartLink href={EDU.home} className={PATH_LINK}>
                Learn
                <Arrow external className="size-8" />
              </SmartLink>
            </h3>
            <p className="m-0 max-w-[48ch] text-lg">
              Live classes, projects and mentor reviews on {EDU.name}. Then test your skills in the Arena and find verified
              internships on Careers.
            </p>
            <ol className="m-0 mt-auto grid list-none grid-cols-3 gap-5 p-0 pt-8 sm:gap-10">
              {PROGRESSION.map(({ verb, platform, Plan }, i) => (
                <li key={platform.host}>
                  <SmartLink href={platform.home} className="relative flex flex-col gap-3 no-underline">
                    <span className="relative">
                      <Plan className="w-full" />
                      {i < PROGRESSION.length - 1 && (
                        <FlowArrow className="-right-[18px] top-[calc(50%-3px)] w-4 sm:-right-8 sm:top-[calc(50%-5px)] sm:w-6" />
                      )}
                    </span>
                    <span className="flex flex-col">
                      <span className="text-base font-medium text-ls-ink underline decoration-transparent underline-offset-4 transition-colors [a:hover_&]:decoration-ls-ink">
                        {verb}
                      </span>
                      <span className="text-sm leading-snug text-ls-slate">{platform.name}</span>
                    </span>
                  </SmartLink>
                </li>
              ))}
            </ol>
          </div>

          <div className={PATH_CELL}>
            <span className="text-[15px]">Path 02</span>
            <h3 className={PATH_TITLE}>
              <Link href="/contact?topic=project" className={PATH_LINK}>
                Build with us
                <Arrow className="size-8" />
              </Link>
            </h3>
            <p className="m-0 max-w-[44ch] text-lg">
              IT services for businesses. Our engineers plan, build and support your web, AI and cloud software.
            </p>
            <dl className="m-0 mt-auto pt-8">
              {BUILDS.map((item) => (
                <div key={item.title} className="flex items-baseline gap-4 border-t border-ls-line py-4 last:pb-0">
                  <dt className="w-[72px] flex-none text-xl tracking-[-0.025em] text-ls-ink">{item.title}</dt>
                  <dd className="m-0 text-base">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

const COHORT_FACTS = [
  { term: "Duration", detail: "15 weeks" },
  { term: "Schedule", detail: "1.5 hrs on weekdays" },
  { term: "Fee", detail: "₹4,999 + GST" },
  { term: "Admissions", detail: "Open now" },
]

const PROGRAM_FLOW: Record<string, FlowStep[]> = {
  [MERN_HREF]: [
    { sketch: "frontend", label: "Frontend", detail: "React, Next.js" },
    { sketch: "api", label: "API", detail: "Node.js, Express, MongoDB" },
    { sketch: "ai", label: "AI feature", detail: "LLM APIs in your own app" },
    { sketch: "deployed", label: "Deployed app", detail: "Shipped through CI/CD" },
  ],
  [DATA_HREF]: [
    { sketch: "raw", label: "Raw data", detail: "Excel files and databases" },
    { sketch: "query", label: "SQL / Python", detail: "Clean, join and analyse" },
    { sketch: "dashboard", label: "Dashboard", detail: "Built in Tableau" },
    { sketch: "insight", label: "Insights", detail: "A business decision" },
  ],
}

const COLLEGE_OFFER = [
  { title: "Campus partnerships", body: "Mentor-led programs delivered to your students, with support for your faculty." },
  { title: "Hackathons on Arena", body: "Team registration, judging rounds and finals, run on our own platform." },
  { title: "Workshops", body: "Hands-on sessions for your departments, led by mentors from industry." },
]

export function HomePrograms() {
  return (
    <section aria-labelledby="home-students" className="border-b border-ls-line">
      <div className="ls-frame">
        <div className="ls-cell border-b border-ls-line">
          <h2 id="home-students" className={H2}>
            For students and colleges
          </h2>
        </div>

        <div className="ls-grid lg:grid-cols-3">
          <div className="ls-grid lg:col-span-2">
            <div className="ls-cell flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
              <div className="flex flex-col gap-2">
                <h3 className={H3}>Students</h3>
                <p className="m-0 max-w-[48ch]">Learn a job-ready skill from engineers who work in industry, project by project.</p>
              </div>
              <TextLink href="/cohorts">Compare programs</TextLink>
            </div>

            {programList.map((program) => {
              const page = programPages[program.slug]
              const href = `/programs/${program.slug}`
              return (
                <Link
                  key={program.slug}
                  href={href}
                  className="group ls-cell flex flex-col gap-8 no-underline -outline-offset-2 transition-colors duration-300 hover:bg-ls-surface"
                >
                  <div className="flex flex-col gap-2">
                    <h4 className="m-0 flex items-center justify-between gap-4 text-[clamp(26px,2.5vw,38px)] font-normal tracking-[-0.04em] text-ls-ink">
                      {page.shortName}
                      <Arrow className="size-6" />
                    </h4>
                    <p className="m-0">
                      Taught by {page.mentor.name} in {page.language}. {page.level}.
                    </p>
                  </div>
                  <FlowDiagram steps={PROGRAM_FLOW[href] ?? []} label={`What you build in ${page.shortName}`} />
                </Link>
              )
            })}

            <dl className="ls-grid m-0 grid-cols-2 xl:grid-cols-4">
              {COHORT_FACTS.map((fact) => (
                <div key={fact.term} className="flex flex-col gap-0.5 px-[clamp(18px,2.8vw,40px)] py-6 xl:pr-3">
                  <dt className="text-[15px]">{fact.term}</dt>
                  <dd className="m-0 text-lg tracking-[-0.02em] text-ls-ink">{fact.detail}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="ls-cell flex flex-col gap-8 !bg-ls-surface">
            <div className="flex flex-col gap-2">
              <h3 className={H3}>Colleges</h3>
              <p className="m-0">Bring programs, hackathons and industry mentors to your campus.</p>
            </div>
            <ul className="m-0 list-none border-b border-ls-line p-0">
              {COLLEGE_OFFER.map((item) => (
                <li key={item.title} className="flex flex-col gap-1.5 border-t border-ls-line py-6">
                  <span className="text-xl tracking-[-0.025em] text-ls-ink">{item.title}</span>
                  <span>{item.body}</span>
                </li>
              ))}
            </ul>
            <CollegeInline />
            <ButtonLink href="/colleges" variant="ink" className="mt-auto w-full">
              Partner with us
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}

const SERVICES = [
  { title: "Product development", detail: "Web and mobile apps", href: "/services" },
  { title: "AI and data", detail: "Features, pipelines, dashboards", href: "/services" },
  { title: "Cloud and IT", detail: "Infrastructure and support", href: "/services" },
  { title: "Hiring support", detail: "Reviewed candidates, sourcing", href: "/services#hiring" },
]

export function HomeBusiness() {
  return (
    <section aria-labelledby="home-businesses" className="border-b border-ls-line">
      <div className="ls-frame grid lg:ls-grid lg:grid-cols-3">
        <div className="ls-cell">
          <div className="flex flex-col items-start gap-5 lg:sticky lg:top-28">
            <h2 id="home-businesses" className={H2}>
              For businesses and hiring teams
            </h2>
            <p className="m-0 max-w-[40ch] text-lg">
              Software built by engineers who also train the next generation. Every project starts with a conversation and a
              written scope.
            </p>
            <ButtonLink href="/contact?topic=project" variant="ink" className="mt-2">
              Start a project
            </ButtonLink>
          </div>
        </div>
        <ul className="ls-grid m-0 list-none border-ls-line p-0 max-lg:border-t sm:grid-cols-2 lg:col-span-2">
          {SERVICES.map((service) => (
            <li key={service.title}>
              <Link
                href={service.href}
                className="group ls-cell flex h-full items-center justify-between gap-6 no-underline -outline-offset-2 transition-colors duration-300 hover:bg-ls-wash"
              >
                <span className="flex flex-col gap-1">
                  <span className="text-[clamp(24px,2.1vw,32px)] leading-tight tracking-[-0.035em] text-ls-ink">{service.title}</span>
                  <span className="text-base text-ls-slate">{service.detail}</span>
                </span>
                <Arrow className="size-6 text-ls-ink" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const TRACKS = [
  {
    title: "Build with us",
    body: "For businesses",
    href: "/contact?topic=project",
    cta: "Start a project",
    steps: BUILD_STEPS,
  },
  {
    title: "Learn",
    body: "For students",
    href: "/cohorts",
    cta: "Explore programs",
    steps: [
      { title: "Join a cohort", body: "15 weeks of live classes with a mentor who works in industry." },
      { title: "Build & review", body: "10 weekly projects, one minor and one major, each reviewed by your mentor." },
      { title: "Compete on Arena", body: "Team hackathons and solo challenges against other learners." },
      { title: "Start working", body: "Verified internships, and paid client projects for students we select." },
    ],
  },
]

/** The two tracks on one grid: four steps each, so they read side by side. */
export function HomeProcess() {
  return (
    <section aria-labelledby="home-process" className="border-b border-ls-line">
      <div className="ls-frame">
        <div className="ls-cell border-b border-ls-line">
          <h2 id="home-process" className={H2}>
            How it works
          </h2>
        </div>
        <div className="ls-grid">
          {TRACKS.map((track) => (
            <div key={track.title} className="ls-grid lg:grid-cols-[1fr_3fr]">
              <div className="ls-cell flex flex-col items-start gap-1">
                <h3 className={H3}>{track.title}</h3>
                <p className="m-0">{track.body}</p>
                <TextLink href={track.href} className="mt-4 lg:mt-auto">
                  {track.cta}
                </TextLink>
              </div>
              <ol className="ls-grid m-0 list-none p-0 sm:grid-cols-2 xl:grid-cols-4">
                {track.steps.map((step, i) => (
                  <li key={step.title} className="flex flex-col gap-2 p-[clamp(18px,1.9vw,28px)] xl:pb-10">
                    <span aria-hidden className="mb-3 text-[clamp(32px,3vw,44px)] leading-none tracking-[-0.04em] text-ls-ink xl:mb-10">
                      {i + 1}
                    </span>
                    <h4 className="m-0 text-xl font-normal tracking-[-0.025em] text-ls-ink">{step.title}</h4>
                    <p className="m-0">{step.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HomeWork() {
  return (
    <section aria-labelledby="home-work" className="border-b border-ls-line">
      <div className="ls-frame">
        <SectionHeader id="home-work" title="LUMINIX’26, our first hackathon">
          <p className="m-0 text-lg">Mentors judged working builds over two rounds and a final, not slides.</p>
          <TextLink href="/work#luminix">Read the case study</TextLink>
        </SectionHeader>
        <StatList stats={LUMINIX_STATS} />
      </div>
    </section>
  )
}

export function HomePeople() {
  return (
    <section aria-labelledby="home-people" className="border-b border-ls-line">
      <div className="ls-frame">
        <SectionHeader id="home-people" title="The people who teach are the people who ship">
          <p className="m-0">
            Our mentors work in industry. The same team that reviews student projects leads client delivery, so students learn
            real standards and businesses get engineers who know how to teach.
          </p>
          <TextLink href="/our-story#team">Meet the full team</TextLink>
        </SectionHeader>
        {/* Five cells on desktop; a swipeable strip that shows the next portrait on small screens. */}
        <ul
          tabIndex={0}
          aria-label="Team and mentors"
          className="m-0 flex list-none snap-x divide-x divide-ls-line overflow-x-auto p-0 -outline-offset-2 [scrollbar-width:none] lg:grid lg:grid-cols-5"
        >
          {HOME_PEOPLE.map((person) => (
            <li key={person.name} className="group flex w-[64vw] max-w-[270px] flex-none snap-start flex-col lg:w-auto lg:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden border-b border-ls-line bg-ls-wash">
                <Image
                  src={person.image}
                  alt={person.name}
                  fill
                  sizes="(min-width: 1024px) 20vw, 270px"
                  className="object-cover object-top grayscale transition duration-500 group-hover:grayscale-0"
                />
              </div>
              <div className="flex flex-col gap-1 p-5">
                <span className="text-lg tracking-[-0.02em] text-ls-ink">{person.name}</span>
                <span className="text-[15px] leading-snug">{person.role}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
