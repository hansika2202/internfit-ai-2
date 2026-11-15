import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Bookmark, Check, GraduationCap, MapPin, Sparkles, Target } from "lucide-react";
import { AppHeader } from "@/components/app-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DEMO_INTERNSHIPS, getRecommendations, type StudentProfile } from "@/lib/internfit";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "InternFit AI 2.0 — Find internships that fit your future" },
      { name: "description", content: "Discover internships aligned with your skills, education, interests, and career goals." },
      { property: "og:title", content: "InternFit AI 2.0 — Find your fit. Build your future." },
      { property: "og:description", content: "A practical internship discovery and career readiness tool for Indian college students." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const previewProfile: StudentProfile = {
  fullName: "Illustrative student", email: "", degree: "B.Tech", branch: "Computer Science",
  currentYear: "3", graduationYear: "2027", qualification: "Undergraduate", category: "",
  skills: ["Python", "SQL", "Data Analysis", "Communication"].map((name) => ({ name, proficiency: "Intermediate" as const })),
  softSkills: { Communication: 4, "Problem-solving": 4, Teamwork: 3 },
  sector: "Data & Analytics", location: "Bengaluru", workMode: "Any", duration: "Any", careerInterests: "",
};

function HomePage() {
  const previewMatches = getRecommendations(previewProfile);
  const featured = previewMatches[0];

  return <><AppHeader />
    <main>
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-br from-background via-background to-sky-soft/70">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:grid-cols-[0.94fr_1.06fr] lg:gap-10 lg:pb-20">
          <div className="animate-rise-in">
            <div className="mb-6 inline-flex items-center gap-2 rounded-sm border border-border bg-background px-3 py-1.5 text-xs font-semibold text-primary"><Sparkles className="size-3.5" /> Built for India's next generation</div>
            <h1 className="max-w-[580px] text-4xl font-bold leading-[1.1] text-navy sm:text-5xl lg:text-[58px]">Find Internships That Fit Your Future.</h1>
            <p className="mt-5 max-w-[530px] text-base leading-7 text-muted-foreground">Discover opportunities aligned with your skills, education, interests, and career goals through clear, skills-based recommendations.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" asChild><Link to="/profile">Find my internship <ArrowRight /></Link></Button>
              <Button size="lg" variant="outline" asChild><Link to="/opportunities">Explore opportunities</Link></Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground"><span className="inline-flex items-center gap-1.5"><Check className="size-3.5 text-emerald-700" /> No sign-up required</span><span className="inline-flex items-center gap-1.5"><Check className="size-3.5 text-emerald-700" /> Your profile stays on your device</span></div>
          </div>
          <div className="relative animate-rise-in lg:pl-2" style={{ animationDelay: "90ms" }}>
            <div className="absolute -right-5 -top-6 size-32 rounded-full bg-sky-soft/80 blur-3xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-lg border border-border bg-background shadow-xl shadow-primary/5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4 sm:px-6">
                <div className="flex items-center gap-3"><span className="flex size-9 items-center justify-center rounded-md bg-secondary text-primary"><Target className="size-4" /></span><div><div className="text-sm font-semibold">Your opportunity snapshot</div><div className="text-[11px] text-muted-foreground">Illustrative profile · demo data</div></div></div>
                <Badge variant="secondary" className="border-0">SAMPLE VIEW</Badge>
              </div>
              <div className="grid grid-cols-2 gap-px bg-border">
                <div className="bg-background p-4 sm:p-5"><div className="text-[11px] font-medium text-muted-foreground">Opportunities explored</div><div className="mt-2 text-2xl font-bold text-navy">{DEMO_INTERNSHIPS.length}<span className="ml-2 text-xs font-medium text-muted-foreground">demo roles</span></div></div>
                <div className="bg-background p-4 sm:p-5"><div className="text-[11px] font-medium text-muted-foreground">Strongest profile fit</div><div className="mt-2 text-2xl font-bold text-primary">{featured?.score ?? 0}<span className="text-sm">%</span><span className="ml-2 text-[11px] font-medium text-muted-foreground">illustrative</span></div></div>
              </div>
              <div className="px-5 py-5 sm:px-6">
                <div className="mb-4 flex items-center justify-between"><div className="text-sm font-semibold">A few roles to explore</div><Link to="/opportunities" className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline">View all <ArrowUpRight className="size-3.5" /></Link></div>
                <div className="space-y-3">
                  {previewMatches.slice(0, 2).map(({ internship, score }) => <div key={internship.id} className="flex items-center justify-between gap-3 rounded-md border border-border p-3 transition-colors hover:bg-muted/50">
                    <div className="flex min-w-0 items-center gap-3"><span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-secondary text-primary"><GraduationCap className="size-4" /></span><div className="min-w-0"><div className="truncate text-sm font-semibold">{internship.title}</div><div className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="size-3" />{internship.location}</div></div></div>
                    <div className="shrink-0 text-right"><div className="text-sm font-bold text-primary">{score}%</div><div className="text-[10px] text-muted-foreground">sample fit</div></div>
                  </div>)}
                </div>
                <div className="mt-4 flex items-center gap-2 border-t border-border pt-4 text-[11px] leading-5 text-muted-foreground"><Bookmark className="size-3.5 shrink-0" />Every role shown is an illustrative sample—not a live vacancy or official scheme listing.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mb-9 max-w-xl"><p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">A clearer way forward</p><h2 className="mt-2 text-2xl font-bold text-navy sm:text-3xl">Make your next move with more clarity.</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">Bring your skills and goals into focus. Then explore the steps that can take you closer to the work you want.</p></div>
        <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { number: "01", icon: GraduationCap, title: "Build your profile", body: "Bring together your education, strengths, and aspirations." },
            { number: "02", icon: Target, title: "Find a better fit", body: "Compare your experience with skills and role requirements." },
            { number: "03", icon: Sparkles, title: "See what's missing", body: "Turn skill gaps into practical, bite-sized learning goals." },
            { number: "04", icon: ArrowUpRight, title: "Move forward", body: "Explore sample roles and refine your profile as you grow." },
          ].map(({ number, icon: Icon, title, body }) => <div key={number} className="border-t border-border py-5 pr-6 sm:min-h-48 sm:border-t-2 sm:pr-7"><div className="flex items-center justify-between text-xs font-semibold text-primary"><span>{number}</span><Icon className="size-4" /></div><h3 className="mt-6 text-base font-bold text-foreground">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p></div>)}
        </div>
      </section>

      <section className="border-y border-border bg-muted/45">
        <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-5 px-5 py-10 sm:flex-row sm:items-center sm:px-8 sm:py-12">
          <div><div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary"><MapPin className="size-3.5" /> Your next chapter starts here</div><h2 className="mt-2 text-xl font-bold text-navy sm:text-2xl">Let’s see what fits.</h2><p className="mt-1 text-sm text-muted-foreground">Create your profile and get a clearer picture of what to learn next.</p></div>
          <Button size="lg" asChild><Link to="/profile">Build my profile <ArrowRight /></Link></Button>
        </div>
      </section>
      <footer className="mx-auto flex max-w-[1240px] flex-col justify-between gap-3 px-5 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-8"><div>InternFit AI 2.0 <span className="mx-2 text-border">|</span> Educational project</div><div>Demo opportunities are illustrative and not active vacancies or official PM Internship Scheme listings.</div><Link to="/about" className="font-medium text-primary">About the project</Link></footer>
    </main>
  </>;
}