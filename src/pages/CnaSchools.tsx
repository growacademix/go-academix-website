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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Seo } from "@/components/Seo";
import enrollmentsShot from "@/assets/new-app-enrollments.png.asset.json";
import studentPortalShot from "@/assets/new-app-student-portal.webp.asset.json";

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
  return (
    <div className="min-h-screen">
      <Seo
        title="CNA School Software | GO ACADEMIX"
        description="Run your CNA school in one place with online enrollment, payments, class scheduling, coursework, attendance, grades, and connected student records."
        path="/industries/cna-schools"
      />
      <Header />
      <main>
        <section className="pt-36 pb-24">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <span className="pill-badge">
                  <GraduationCap className="w-4 h-4" />
                  Built for CNA schools
                </span>

                <h1 className="heading-xxl text-5xl lg:text-6xl">
                  One platform to run your CNA school.{" "}
                  <span className="text-primary">From enrollment to completion.</span>
                </h1>

                <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                  GO ACADEMIX brings enrollment, payments, classes, coursework, attendance, grades, and student records together. Your team enters information once and can spend more time helping students move forward.
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button asChild size="lg" className="rounded-full">
                    <Link to="/book-demo">
                      <Calendar className="mr-2 w-4 h-4" />
                      Book a 30-min demo
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="rounded-full">
                    <a href="#cna-workflows">See how it works</a>
                  </Button>
                </div>

                <p className="flex items-start gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  Built by school owners who understand the day-to-day work of Allied Health training.
                </p>
              </div>

              <div className="rounded-2xl border border-border overflow-hidden bg-card shadow-sm">
                <div className="aspect-[1126/798] bg-muted">
                  <img
                    src={enrollmentsShot.url}
                    alt="GO ACADEMIX enrollment and registration screen showing classes and student enrollment details"
                    className="w-full h-full object-contain object-top"
                  />
                </div>
                <div className="p-5 border-t border-border">
                  <p className="mono-label mb-2">/ CONNECTED_ENROLLMENT</p>
                  <p className="text-sm text-muted-foreground">
                    Class selection, registration, and payment details stay connected to the student record.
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
              {workflows.map((workflow, index) => {
                const Icon = workflow.icon;
                return (
                  <article key={workflow.title} className="p-8 bg-card rounded-2xl border border-border h-full">
                    <div className="flex items-start justify-between mb-8">
                      <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-primary/10 border border-primary/20">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="mono-num">/ {String(index + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-3 tracking-tight">{workflow.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{workflow.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-24 lg:py-32">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
              <div>
                <p className="mono-label mb-5">/ ONE_STUDENT_RECORD</p>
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

        <section className="pb-24 lg:pb-32" aria-labelledby="cna-content-title">
          <div className="container mx-auto px-6">
            <div className="max-w-7xl mx-auto rounded-2xl border border-border bg-card p-8 lg:p-12">
              <span className="pill-badge mb-6">
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                Optional add-on
              </span>
              <h2 id="cna-content-title" className="heading-xxl text-3xl lg:text-4xl mb-5">
                CNA course content, built by GO ACADEMIX.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mb-8">
                Alongside the platform, we build and offer CNA course content for CNA schools. Our content is available as an optional add-on, so you can choose it for your program.
              </p>
              <Button asChild size="lg" variant="outline" className="rounded-full">
                <Link to="/book-demo">
                  Ask about CNA content
                  <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="pb-24 lg:pb-32">
          <div className="container mx-auto px-6">
            <div className="rounded-3xl p-12 lg:p-16 text-center bg-primary max-w-7xl mx-auto">
              <h2 className="heading-xxl text-3xl lg:text-5xl mb-4 text-primary-foreground">
                See how GO ACADEMIX would fit your CNA school.
              </h2>
              <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
                Book a short call and we will walk through your enrollment, classes, payments, and student workflows together.
              </p>
              <Button asChild size="lg" className="rounded-full bg-white text-primary hover:bg-white/90">
                <Link to="/book-demo">
                  <Calendar className="mr-2 w-4 h-4" />
                  Book a 30-min demo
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
