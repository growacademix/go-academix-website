import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  GraduationCap,
  LayoutDashboard,
  Users,
  BookOpen,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Seo } from "@/components/Seo";
import foundersPhoto from "@/assets/connor-jocelyn-2025.webp.asset.json";
import studentPortalShot from "@/assets/new-app-student-portal.webp.asset.json";
import contentHero from "@/assets/cna-content-hero.png.asset.json";
import heartDiagram from "@/assets/cna-content-heart-diagram.png.asset.json";
import pressureInjury from "@/assets/cna-content-pressure-injury-stages.png.asset.json";
import rangeOfMotion from "@/assets/cna-content-range-of-motion.png.asset.json";
import residentPositions from "@/assets/cna-content-resident-positions.png.asset.json";
import vitalSigns from "@/assets/cna-content-vital-signs.png.asset.json";
import revenueGrowth from "@/assets/cna-school-revenue-growth.jpg.asset.json";
import ownerDashboardShot from "@/assets/new-app-owner-dashboard.webp.asset.json";

const contentExamples = [
  { title: "CNA course content preview", src: contentHero.url, width: 1920, height: 880 },
  { title: "The heart and how blood flows", src: heartDiagram.url, width: 1500, height: 1000 },
  { title: "Pressure injury stages", src: pressureInjury.url, width: 1500, height: 1000 },
  { title: "Range of motion", src: rangeOfMotion.url, width: 1500, height: 1000 },
  { title: "Resident positions", src: residentPositions.url, width: 1500, height: 1000 },
  { title: "Vital signs", src: vitalSigns.url, width: 1500, height: 1000 },
];

const ServiceBooks = ({ filled }: { filled: number }) => (
  <svg viewBox="0 0 768 768" className="w-16 h-16 shrink-0" aria-hidden="true">
    <rect x="83" y="186" width="132" height="414" rx="38" className="fill-brand-ink stroke-brand-ink" strokeWidth="12" />
    <rect x="254" y="118" width="132" height="482" rx="38" className={filled >= 2 ? "fill-brand-teal stroke-brand-teal" : "fill-border stroke-border"} strokeWidth="12" />
    <rect x="500" y="143" width="132" height="457" rx="38" transform="rotate(16 566 371)" className={filled >= 3 ? "fill-brand-green stroke-brand-green" : "fill-border stroke-border"} strokeWidth="12" />
    <rect x="32" y="630" width="704" height="38" rx="19" className="fill-brand-ink" />
  </svg>
);

const waysWeHelp = [
  {
    title: "The enrollment, compliance and learning management platform",
    summary: "One place to run enrollment, payments, classes, and student records.",
    description: "Bring enrollment, payments, classes, learning, and student records together. Give your team one place to run the school instead of juggling spreadsheets.",
  },
  {
    title: "Ready-to-teach CNA course content",
    summary: "Optional course content built by GO ACADEMIX for your CNA program.",
    description: "Add CNA course content built by GO ACADEMIX to support your program. Available as an optional add-on alongside the platform.",
  },
  {
    title: "Growth marketing",
    summary: "Help filling your classes from our sister team, GROW ACADEMIX.",
    description: "Get help attracting prospective students from our sister team, GROW ACADEMIX. Connect the work of filling your classes with the tools to run them.",
  },
];

const workflows = [
  {
    icon: ClipboardList,
    title: "Enrollment & registration",
    description:
      "Publish your programs, let students choose a cohort, and reuse registration forms without re-entering their information.",
  },
  {
    icon: CreditCard,
    title: "Payments, financing & sponsors",
    description:
      "Keep tuition, deposits, balances, financing, and sponsor billing connected to the student's enrollment.",
  },
  {
    icon: Calendar,
    title: "Classes & calendars",
    description:
      "See class dates, teachers, open seats, and every session across the month in one shared schedule.",
  },
  {
    icon: BookOpen,
    title: "Coursework, attendance & grades",
    description:
      "Build coursework with pages, videos, quizzes, and skills logs, then track each student's learning progress.",
  },
  {
    icon: GraduationCap,
    title: "A clearer student portal",
    description:
      "Give students one place to check their balance, documents, progress, and upcoming schedule.",
  },
  {
    icon: LayoutDashboard,
    title: "An owner-ready daily view",
    description:
      "Start the day with the applications, payments, documents, and completions that need your team's attention.",
  },
];

const journeySteps = [
  "A student enrolls through your branded registration page.",
  "Your team sees the application, class, forms, and payment status together.",
  "Coursework, attendance, grades, documents, and balances stay attached to that same record.",
  "Students and staff can see what is complete and what still needs attention.",
];

const CnaSchools = () => {
  const [activeExample, setActiveExample] = useState(0);
  const [openExample, setOpenExample] = useState<number | null>(null);
  return (
    <div className="min-h-screen">
      <Seo
        title="CNA School Software | GO ACADEMIX"
        description="Fill your CNA classes and move beyond spreadsheets with GO ACADEMIX: a connected school platform, optional CNA course content, and growth marketing from GROW ACADEMIX."
        path="/industries/cna-schools"
      />
      <Header />
      <main>
        <section className="pt-36 pb-24">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8 min-w-0">
                <span className="pill-badge">
                  <GraduationCap className="w-4 h-4" />
                  Built for CNA schools
                </span>

                <h1 className="heading-xxl text-4xl sm:text-5xl lg:text-6xl break-words">
                  Hi! We’re Jocelyn and Connor.
                </h1>

                <figure className="min-w-0 lg:hidden max-w-sm mx-auto">
                  <div className="rounded-2xl border border-border overflow-hidden bg-card shadow-sm">
                    <img src={foundersPhoto.url} alt="Connor and Jocelyn Powell, co-founders of GO ACADEMIX" className="w-full aspect-[16/10] object-cover object-[center_20%]" />
                  </div>
                  <figcaption className="mt-4 text-sm text-muted-foreground text-center">Jocelyn &amp; Connor Powell · GO ACADEMIX founders</figcaption>
                </figure>

                <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                  We operate a school that trains <span className="font-semibold text-foreground">1,000+ CNA students per year.</span> We built the support organization we wish we had when we were starting out.
                </p>
                <div className="space-y-4">
                  <p className="text-xl font-semibold text-foreground">Three ways we help your school:</p>
                  <ol aria-label="Three ways we help your school" className="space-y-4">
                    {waysWeHelp.map((way, index) => (
                      <li key={way.title} className="flex items-start gap-3">
                        <span className="shrink-0 w-10 text-2xl font-semibold leading-tight text-primary">{index + 1}.</span>
                        <div className="min-w-0">
                          <p className="font-semibold text-foreground">{way.title}</p>
                          <p className="text-sm text-muted-foreground leading-relaxed">{way.summary}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button asChild size="lg" className="rounded-full px-4 sm:px-8 h-auto min-h-11 py-3 whitespace-normal text-center">
                    <Link to="/book-demo">
                      <Calendar className="mr-2 w-4 h-4" />
                      Book a 30-min consultation
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </div>

                <p className="flex items-start gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  Built by school owners who understand the day-to-day work of Allied Health training.
                </p>
              </div>

              <figure className="hidden lg:block min-w-0 w-full justify-self-center">
                <div className="rounded-2xl border border-border overflow-hidden bg-card shadow-sm">
                  <img src={foundersPhoto.url} alt="Connor and Jocelyn Powell, co-founders of GO ACADEMIX" className="w-full aspect-[16/10] object-cover object-[center_20%]" />
                </div>
                <figcaption className="mt-4 text-sm text-muted-foreground text-center">Jocelyn &amp; Connor Powell · GO ACADEMIX founders</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-16 lg:py-20 border-t border-border bg-card" aria-labelledby="cna-platform-title">
          <div className="container mx-auto px-6">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
              <div className="min-w-0">
                <div className="flex flex-col items-start gap-3 mb-5">
                  <div className="shrink-0"><ServiceBooks filled={1} /></div>
                  <h2 id="cna-platform-title" className="heading-xxl text-3xl lg:text-4xl min-w-0">The enrollment, compliance and learning management platform</h2>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  One connected place to run your CNA school—from the first application to course completion. Enrollment, payments, classes, learning, and student records stay together.
                </p>
                <ul className="space-y-3 mb-7 text-muted-foreground">
                  {["See applications, balances, and documents that need attention.", "Keep coursework, attendance, and grades with the student record.", "Give staff and students a clear view of what comes next."].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild variant="outline" className="rounded-full h-auto min-h-11 py-3 whitespace-normal text-center">
                  <a href="#cna-workflows">Explore the platform<ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" /></a>
                </Button>
              </div>
              <div className="min-w-0 rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
                <img src={ownerDashboardShot.url} alt="GO ACADEMIX owner dashboard showing payments, applications, documents, and completions needing attention" loading="lazy" className="w-full h-auto" />
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-16 lg:py-20 border-t border-border bg-card" aria-labelledby="cna-content-title">
          <div className="container mx-auto px-6">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
              <div className="min-w-0">
                <div className="flex flex-col items-start gap-3 mb-5">
                  <div className="shrink-0"><ServiceBooks filled={2} /></div>
                  <h2 id="cna-content-title" className="heading-xxl text-3xl lg:text-4xl min-w-0">Ready-to-teach CNA course content</h2>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Illustrated lessons built by GO ACADEMIX and sold as an optional add-on for CNA schools. Browse a few examples below.
                </p>
                <ul className="space-y-3 mb-7 text-muted-foreground">
                  {["Illustrated CNA lessons built by GO ACADEMIX.", "Examples covering vital signs, resident care, and more.", "Available as an optional add-on for your CNA program."].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild variant="outline" className="rounded-full h-auto min-h-11 py-3 whitespace-normal text-center">
                  <Link to="/book-demo">Ask about CNA content<ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" /></Link>
                </Button>
              </div>
              <div className="min-w-0 rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
                <button
                  type="button"
                  onClick={() => setOpenExample(activeExample)}
                  aria-label={`Enlarge ${contentExamples[activeExample].title}`}
                  className="block w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                >
                  <div className="aspect-[3/2] bg-muted/30">
                    <img src={contentExamples[activeExample].src} alt={contentExamples[activeExample].title} loading="lazy" className="w-full h-full object-contain" />
                  </div>
                </button>
                <div className="p-4 border-t border-border flex items-center gap-3">
                  <button type="button" aria-label="Previous content example" onClick={() => setActiveExample((activeExample + contentExamples.length - 1) % contentExamples.length)} className="shrink-0 w-11 h-11 rounded-full border border-border flex items-center justify-center hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <div className="flex-1 min-w-0 text-center" aria-live="polite">
                    <p className="font-semibold text-sm">{contentExamples[activeExample].title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{activeExample + 1} of {contentExamples.length} · Select image to enlarge</p>
                  </div>
                  <button type="button" aria-label="Next content example" onClick={() => setActiveExample((activeExample + 1) % contentExamples.length)} className="shrink-0 w-11 h-11 rounded-full border border-border flex items-center justify-center hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Dialog open={openExample !== null} onOpenChange={(open) => !open && setOpenExample(null)}>
          <DialogContent className="w-[calc(100%-2rem)] max-w-6xl max-h-[90vh] overflow-y-auto p-4 sm:p-6 rounded-2xl">
            {openExample !== null && (
              <>
                <DialogTitle className="pr-8">{contentExamples[openExample].title}</DialogTitle>
                <DialogDescription>Example from the optional GO ACADEMIX CNA course content add-on.</DialogDescription>
                <img src={contentExamples[openExample].src} alt={contentExamples[openExample].title} className="w-full max-h-[70vh] object-contain" />
              </>
            )}
          </DialogContent>
        </Dialog>

        <section className="py-14 sm:py-16 lg:py-20 border-t border-border bg-card" aria-labelledby="cna-results-title">
          <div className="container mx-auto px-6">
            <div className="max-w-7xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
                <div className="min-w-0">
                  <div className="flex flex-col items-start gap-3 mb-5">
                    <div className="shrink-0"><ServiceBooks filled={3} /></div>
                    <h2 id="cna-results-title" className="heading-xxl text-3xl lg:text-4xl min-w-0">Growth marketing</h2>
                  </div>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                    Help filling your classes from our sister team, GROW ACADEMIX. Connect the work of attracting students with the tools to run your school.
                  </p>
                  <ul className="space-y-3 mb-7 text-muted-foreground">
                    {["Conversion-focused website", "Trust and social presence", "Paid campaign testing", "Simpler online enrollment"].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-primary" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-col items-start gap-4">
                    <Button asChild variant="outline" className="rounded-full h-auto min-h-11 py-3 whitespace-normal text-center">
                      <Link to="/book-demo">Talk about growing your school<ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" /></Link>
                    </Button>
                    <Link to="/blog/cna-school-growth-case-study" className="inline-flex items-center gap-2 text-sm font-semibold text-primary underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                      Read the full case study<ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
                <figure className="min-w-0 rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
                  <div className="p-5 sm:p-6 border-b border-border">
                  <h3 className="heading-xxl text-2xl sm:text-3xl mb-5">
                    From $5,000 to <span className="text-primary">$29,375</span> in one month.
                  </h3>
                  <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-0">
                    <div className="rounded-2xl border border-border bg-muted/30 p-4 sm:p-5">
                      <p className="text-2xl sm:text-4xl font-bold tracking-tight text-primary">+487.5%</p>
                      <p className="text-xs sm:text-sm text-muted-foreground mt-2">One-month gross volume growth</p>
                    </div>
                    <div className="rounded-2xl border border-border bg-muted/30 p-4 sm:p-5">
                      <p className="text-2xl sm:text-4xl font-bold tracking-tight text-primary">18–30</p>
                      <p className="text-xs sm:text-sm text-muted-foreground mt-2">Students enrolling each month</p>
                    </div>
                  </div>
                  </div>
                  <div className="p-3 sm:p-5 overflow-hidden">
                    <img src={revenueGrowth.url} alt="Client payment dashboard showing $29,375 gross volume, up 487.5% from $5,000 in the previous period" loading="lazy" width="809" height="768" className="w-full h-auto rounded-lg" />
                  </div>
                  <figcaption className="text-xs text-muted-foreground text-center px-5 pb-5 leading-relaxed">
                    Client payment dashboard · Previous period comparison
                  </figcaption>
                  <div className="p-5 sm:p-6 border-t border-border space-y-3">
                  <p className="text-sm text-muted-foreground leading-relaxed ">
                    A strong CNA program. Too many empty seats. We rebuilt the path from discovery to enrollment—and kept testing what worked.
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed ">
                    As the school grew, we moved it onto GO ACADEMIX for enrollment, learning, grades, and attendance.
                  </p>
                    <p className="text-xs text-muted-foreground leading-relaxed">These results are from one school's case study, not a guarantee of results for every school.</p>
                  </div>
                </figure>
              </div>

            </div>
          </div>
        </section>

        <section className="py-24 lg:py-32">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
              <div>
                <h2 className="heading-xxl text-4xl lg:text-5xl mb-6">
                  Follow the student journey, not a trail of spreadsheets.
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  Everyone works from the same information, from the first registration through coursework and completion.
                </p>
                <ol className="space-y-5">
                  {journeySteps.map((step, index) => (
                    <li key={step} className="flex items-start gap-4">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold flex items-center justify-center">
                        {index + 1}
                      </span>
                      <p className="text-muted-foreground leading-relaxed pt-1">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-2xl border border-border overflow-hidden bg-card shadow-sm">
                <div className="aspect-[1920/1013] bg-muted">
                  <img
                    src={studentPortalShot.url}
                    alt="GO ACADEMIX student portal showing a student's balance, documents, learning progress, and upcoming schedule"
                    loading="lazy"
                    className="w-full h-full object-contain object-top"
                  />
                </div>
                <div className="p-5 border-t border-border">
                  <h3 className="font-semibold mb-1">A clearer next step for every student</h3>
                  <p className="text-sm text-muted-foreground">
                    Students can see their balance, documents, progress, and schedule without chasing separate updates.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="cna-workflows" className="py-24 lg:py-32 bg-muted/40 scroll-mt-24">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <span className="pill-badge mb-6">
                <Users className="w-4 h-4" />
                One connected system
              </span>
              <h2 className="heading-xxl text-4xl lg:text-6xl mt-6 mb-6">
                The moving parts of your CNA program, <span className="text-primary">in one place.</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Stop passing the same student information between separate tools. GO ACADEMIX connects the work your team already does every day.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-7xl mx-auto">
              {workflows.map((workflow) => {
                const Icon = workflow.icon;
                return (
                  <article key={workflow.title} className="p-8 bg-card rounded-2xl border border-border h-full">
                    <div className="flex items-start justify-between mb-8">
                      <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-primary/10 border border-primary/20">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold mb-3 tracking-tight">{workflow.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{workflow.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="pb-24 lg:pb-32" aria-labelledby="cna-guide-title">
          <div className="container mx-auto px-6">
            <div className="max-w-7xl mx-auto rounded-2xl border border-border bg-card p-8 lg:p-12">
              <span className="pill-badge mb-6">
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                For CNA school owners
              </span>
              <h2 id="cna-guide-title" className="heading-xxl text-3xl lg:text-4xl mb-5">
                Free CNA School Marketing Guide
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mb-8">
                Looking to fill your next CNA class? Start with our free marketing guide for CNA school owners.
              </p>
              {/* Add the supplied GoHighLevel form here once its actual embed code is available. */}
            </div>
          </div>
        </section>

        <section className="pb-24 lg:pb-32">
          <div className="container mx-auto px-6">
            <div className="rounded-3xl p-8 sm:p-12 lg:p-16 text-center bg-primary max-w-7xl mx-auto">
              <h2 className="heading-xxl text-3xl lg:text-5xl mb-4 text-primary-foreground">
                See how GO ACADEMIX would fit your CNA school.
              </h2>
              <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
                Book a short call and we will walk through your enrollment, classes, payments, and student workflows together.
              </p>
              <Button asChild size="lg" className="rounded-full px-4 sm:px-8 h-auto min-h-11 py-3 whitespace-normal text-center bg-white text-primary hover:bg-white/90">
                <Link to="/book-demo">
                  <Calendar className="mr-2 w-4 h-4" />
                  Book a 30-min consultation
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CnaSchools;
