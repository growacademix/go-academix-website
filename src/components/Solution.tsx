import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import studentsShot from "@/assets/new-app-students.png.asset.json";
import enrollmentsShot from "@/assets/new-app-enrollments.png.asset.json";
import paymentsShot from "@/assets/new-app-payments.png.asset.json";
import classesShot from "@/assets/new-app-classes.png.asset.json";
import formsShot from "@/assets/new-app-registration-forms.png.asset.json";
import enrollmentPageShot from "@/assets/brightpath-enrollment-page.webp.asset.json";
import ownerDashboardShot from "@/assets/new-app-owner-dashboard.webp.asset.json";
import classCalendarShot from "@/assets/new-app-class-calendar.webp.asset.json";
import learningContentShot from "@/assets/new-app-learning-content.webp.asset.json";
import studentPortalShot from "@/assets/new-app-student-portal.webp.asset.json";

const shots = [
  { src: studentsShot.url, title: "Student Directory", caption: "Every student, their course, payment status, and contact info at a glance." },
  { src: enrollmentsShot.url, title: "Enrollment & Registration", caption: "Your branded catalog page where students self-enroll and pay online." },
  { src: enrollmentPageShot.url, title: "Branded Enrollment Page", caption: "The public page students see: browse programs, pick a cohort, and pay online." },
  { src: paymentsShot.url, title: "Payments, Financing & Sponsors", caption: "Tuition, deposits, balances, loan options via Fortify Education, and sponsor billing in one place." },
  { src: classesShot.url, title: "Classes", caption: "Every class, its dates, teacher and open seats in one list." },
  { src: formsShot.url, title: "Registration Forms", caption: "Build a registration form once and reuse it across classes." },
  { src: ownerDashboardShot.url, title: "Owner Dashboard", caption: "See what needs attention today: payments, applications, documents and completions." },
  { src: classCalendarShot.url, title: "Class Calendar", caption: "Every class session across the month, filterable by teacher and class." },
  { src: learningContentShot.url, title: "Learning Content", caption: "Build coursework week by week with pages, videos, quizzes and skills logs." },
  { src: studentPortalShot.url, title: "Student Portal", caption: "Students see their balance, documents, progress and upcoming schedule in one place." },
];

export const Solution = () => {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const didMount = useRef(false);

  const goTo = (index: number) => {
    const next = (index + shots.length) % shots.length;
    setActive(next);
  };

  useEffect(() => {
    if (!didMount.current) {
      didMount.current = true;
      return;
    }
    const strip = stripRef.current;
    if (!strip) return;
    const thumb = strip.children[active] as HTMLElement | undefined;
    if (!thumb) return;
    const left = thumb.offsetLeft - strip.clientWidth / 2 + thumb.clientWidth / 2;
    strip.scrollTo({ left, behavior: "smooth" });
  }, [active]);

  return (
    <section id="product" className="py-24 lg:py-32 bg-muted/40">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="pill-badge mb-6">
            <span className="pill-dot" />
            Live today
          </span>

          <h2 className="heading-xxl text-4xl lg:text-6xl mt-6 mb-6">
            Everything your school runs on,{" "}
            <span className="text-primary">in one place</span>
          </h2>

          <p className="text-lg text-muted-foreground">
            These are real screens from GO ACADEMIX. The same ones our school and Inspire CNA use every day. Enrollment, payments, learning, and certificates all connect to the same student record. No roadmap promises, just tools you can use from your first login.
          </p>
        </div>

        <div className="max-w-5xl mx-auto mb-20">
          <div className="relative group">
            <button
              onClick={() => goTo(active - 1)}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-card border border-border shadow-sm flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
              aria-label="Previous screenshot"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={() => goTo(active + 1)}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-card border border-border shadow-sm flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
              aria-label="Next screenshot"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <button
              onClick={() => setOpen(active)}
              className="block w-full rounded-2xl border border-border bg-card overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
              <div className="aspect-[1126/798] overflow-hidden bg-muted">
                <img
                  src={shots[active].src}
                  alt={shots[active].title}
                  className="w-full h-full object-contain object-top"
                />
              </div>
            </button>
          </div>

          <div className="mt-8 text-center max-w-2xl mx-auto">
            <span className="mono-num text-muted-foreground">/ {String(active + 1).padStart(2, "0")}</span>
            <h3 className="font-semibold text-xl mt-2 mb-2 tracking-tight">{shots[active].title}</h3>
            <p className="text-muted-foreground">{shots[active].caption}</p>
          </div>

          <div
            ref={stripRef}
            className="mt-10 flex gap-3 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent"
          >
            {shots.map((shot, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`flex-shrink-0 w-28 md:w-36 rounded-lg border overflow-hidden transition-all ${
                  i === active
                    ? "border-primary ring-1 ring-primary"
                    : "border-border opacity-70 hover:opacity-100"
                }`}
                aria-label={`View ${shot.title}`}
              >
                <div className="aspect-[1126/798] bg-muted">
                  <img
                    src={shot.src}
                    alt={shot.title}
                    loading="lazy"
                    className="w-full h-full object-contain object-top"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="mb-16 max-w-4xl mx-auto p-5 rounded-2xl border border-border bg-card">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">On the roadmap:</span> automated compliance workflows, advanced state reporting, scheduling, and alumni/career pathways. Already in development with feedback from our partner schools.
          </p>
        </div>

        <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
          <DialogContent className="max-w-6xl p-0 overflow-hidden">
            {open !== null && (
              <div>
                <img src={shots[open].src} alt={shots[open].title} className="w-full h-auto" />
                <div className="p-4 border-t border-border">
                  <h3 className="font-semibold">{shots[open].title}</h3>
                  <p className="text-sm text-muted-foreground">{shots[open].caption}</p>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        <div className="rounded-3xl p-12 lg:p-16 text-center relative overflow-hidden bg-primary">
          <h3 className="heading-xxl text-3xl lg:text-5xl mb-4 text-primary-foreground">
            The best way to see it is to see it.
          </h3>
          <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Every school runs a little differently. Book a short call and we'll walk through your actual workflows, not a generic demo deck.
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
  );
};
