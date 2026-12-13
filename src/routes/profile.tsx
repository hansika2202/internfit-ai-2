import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, CircleHelp, GraduationCap, Plus, RotateCcw, Sparkles, X } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { z } from "zod";
import { PageFrame, PageHeading } from "@/components/app-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import {
  PROFILE_STORAGE_KEY, SECTORS, SOFT_SKILLS, TECH_SKILLS,
  readStoredProfile, saveStoredProfile, type Proficiency, type StudentProfile, type WorkMode,
} from "@/lib/internfit";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [
    { title: "Student profile | InternFit AI 2.0" },
    { name: "description", content: "Build a private student profile for more relevant skills-based internship recommendations." },
    { property: "og:title", content: "Build your InternFit student profile" },
    { property: "og:description", content: "Add your education, skills, and internship goals to explore your next steps." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }), component: ProfilePage,
});

const SPECIALIZATIONS = [
  "Computer Science and Engineering", "Artificial Intelligence and Machine Learning",
  "Artificial Intelligence and Data Science", "Information Science and Engineering",
  "Information Technology", "Electronics and Communication Engineering",
  "Electrical and Electronics Engineering", "Mechanical Engineering",
  "Civil Engineering", "Data Science", "Cyber Security",
  "Computer Science and Business Systems", "Robotics and Automation",
  "Biotechnology", "Business Administration", "Commerce", "Mathematics", "Physics",
];

const PREFERRED_LOCATIONS = [
  "Bengaluru", "Mumbai", "Delhi", "Pune", "Hyderabad", "Chennai",
  "Kolkata", "Ahmedabad", "Jaipur", "Chandigarh", "Kochi", "Coimbatore",
  "Mysuru", "Mangaluru", "Noida", "Gurugram", "Bhubaneswar", "Indore",
  "Remote",
];

const emptyProfile: StudentProfile = {
  fullName: "", email: "", degree: "", branch: "", currentYear: "", graduationYear: "", qualification: "", category: "",
  skills: [], softSkills: Object.fromEntries(SOFT_SKILLS.map((skill) => [skill, 3])),
  sector: "", location: "", workMode: "Any", duration: "Any", careerInterests: "",
};

const profileSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(100),
  email: z.string().trim().email("Enter a valid email address.").max(255),
  degree: z.string().min(1, "Choose your degree."),
  branch: z.string().trim().min(2, "Enter your branch or specialization.").max(100),
  currentYear: z.string().regex(/^[1-6]$/, "Choose your current year."),
  graduationYear: z.string().regex(/^20\d{2}$/, "Enter a valid graduation year."),
  qualification: z.string().min(1, "Choose your current qualification."),
  skills: z.array(z.object({ name: z.string().trim().min(1).max(60), proficiency: z.enum(["Beginner", "Intermediate", "Advanced"]) })).max(30),
  softSkills: z.record(z.string(), z.number().int().min(1).max(5)),
  sector: z.string().max(100), location: z.string().max(120),
  workMode: z.enum(["Remote", "Hybrid", "Onsite", "Any"]),
  duration: z.string().max(60), careerInterests: z.string().max(500), category: z.string().max(80),
});

const steps = ["Education", "Technical skills", "Strengths", "Preferences", "Review"];

function ProfilePage() {
  const [profile, setProfile] = useState<StudentProfile>(emptyProfile);
  const [step, setStep] = useState(0);
  const [query, setQuery] = useState("");
  const [customSkill, setCustomSkill] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [saved, setSaved] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const current = readStoredProfile();
    if (current) { setProfile(current); setSaved(true); setNotice("Your saved profile is ready to update."); }
  }, []);

  function update<K extends keyof StudentProfile>(key: K, value: StudentProfile[K]) {
    setSaved(false);
    setNotice("");
    setProfile((current) => ({ ...current, [key]: value }));
  }

  function toggleSkill(name: string) {
    const selected = profile.skills.find((skill) => skill.name.toLowerCase() === name.toLowerCase());
    update("skills", selected ? profile.skills.filter((skill) => skill !== selected) : [...profile.skills, { name, proficiency: "Beginner" }]);
  }

  function addCustomSkill() {
    const skill = customSkill.trim();
    if (!skill || skill.length > 60 || profile.skills.some((item) => item.name.toLowerCase() === skill.toLowerCase())) return;
    toggleSkill(skill);
    setCustomSkill("");
  }

  function validateCurrentStep(): boolean {
    const required: Record<number, Array<[keyof StudentProfile, string]>> = {
      0: [["fullName", "Enter your full name."], ["email", "Enter your email address."], ["degree", "Choose your degree."], ["branch", "Enter your branch or specialization."], ["currentYear", "Choose your current year."], ["graduationYear", "Enter your graduation year."], ["qualification", "Choose your qualification."]],
      1: [], 2: [], 3: [], 4: [],
    };
    if (step === 0) {
      const entries = required[0];
      for (const [field] of entries) {
        const value = profile[field];
        if (typeof value !== "string" || !value.trim()) { setError(entries.find(([key]) => key === field)?.[1] ?? "Complete the required fields."); return false; }
      }
      if (!z.string().email().safeParse(profile.email.trim()).success) { setError("Enter a valid email address."); return false; }
      if (profile.graduationYear && (!/^20\d{2}$/.test(profile.graduationYear) || Number(profile.graduationYear) < 2020 || Number(profile.graduationYear) > 2040)) { setError("Choose a graduation year between 2020 and 2040."); return false; }
    }
    if (step === 1 && profile.skills.length < 1) { setError("Choose at least one technical or transferable skill."); return false; }
    setError("");
    setStep((current) => Math.min(current + 1, steps.length - 1));
    return true;
  }

  function finish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = profileSchema.safeParse(profile);
    if (!parsed.success) { setStep(0); setError(parsed.error.issues[0]?.message ?? "Check your profile and try again."); return; }
    saveStoredProfile(parsed.data);
    setSaved(true);
    setNotice("Your profile is saved on this device. No account is needed.");
  }

  const filteredSkills = TECH_SKILLS.filter((skill) => skill.toLowerCase().includes(query.toLowerCase()));

  return <PageFrame narrow>
    <PageHeading eyebrow="Your personal starting point" title="Build your profile" description="Tell us what you’re learning, what you’re good at, and where you want to go." />
    <div className="mb-7 flex items-start gap-3 rounded-md border border-border bg-muted/40 px-4 py-3 text-xs leading-5 text-muted-foreground"><CircleHelp className="mt-0.5 size-4 shrink-0 text-primary" />Your profile is saved only in this browser on this device. Your email is never shown on internship listings.</div>
    <div aria-label="Profile progress" className="mb-7">
      <div className="flex items-center justify-between gap-2">{steps.map((label, index) => <div key={label} className="flex min-w-0 flex-1 items-center gap-2">
        <span className={`flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${index < step ? "bg-primary text-primary-foreground" : index === step ? "bg-primary text-primary-foreground" : "border border-border bg-background text-muted-foreground"}`}>{index < step ? <Check className="size-4" /> : index + 1}</span>
        <span className={`hidden truncate text-xs sm:block ${index === step ? "font-semibold text-foreground" : "text-muted-foreground"}`}>{label}</span>
        {index < steps.length - 1 && <span className="h-px min-w-2 flex-1 bg-border" />}
      </div>)}</div>
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary transition-all" style={{ width: `${(step / (steps.length - 1)) * 100}%` }} /></div>
    </div>

    <form onSubmit={finish}>
      <section className="min-h-[390px] rounded-lg border border-border bg-card p-5 sm:p-7">
        {step === 0 && <div className="space-y-5"><div><h2 className="text-lg font-bold">Education & basics</h2><p className="mt-1 text-sm text-muted-foreground">Use these details only to check role requirements.</p></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name" required><Input autoComplete="name" maxLength={100} value={profile.fullName} onChange={(event) => update("fullName", event.target.value)} /></Field>
            <Field label="Email address" required><Input type="email" autoComplete="email" maxLength={255} value={profile.email} onChange={(event) => update("email", event.target.value)} /></Field>
            <Field label="Degree" required><select className="field-select" value={profile.degree} onChange={(event) => update("degree", event.target.value)}><option value="">Select degree</option>{["B.Tech", "B.E.", "BCA", "B.Sc.", "MBA", "Other"].map((degree) => <option key={degree}>{degree}</option>)}</select></Field>
            <Field label="Branch or specialization" required>
              <select className="field-select" value={SPECIALIZATIONS.includes(profile.branch) ? profile.branch : profile.branch ? "Other" : ""} onChange={(event) => update("branch", event.target.value)}>
                <option value="">Select specialization</option>
                {SPECIALIZATIONS.map((branch) => <option key={branch} value={branch}>{branch}</option>)}
                <option value="Other">Other (specify)</option>
              </select>
              {(profile.branch === "Other" || (profile.branch !== "" && !SPECIALIZATIONS.includes(profile.branch))) && (
                <Input className="mt-2" maxLength={100} placeholder="Enter your specialization" value={profile.branch === "Other" ? "" : profile.branch} onChange={(event) => update("branch", event.target.value || "Other")} />
              )}
            </Field>
            <Field label="Current year of study" required><select className="field-select" value={profile.currentYear} onChange={(event) => update("currentYear", event.target.value)}><option value="">Select year</option>{[1, 2, 3, 4, 5, 6].map((year) => <option key={year} value={year}>Year {year}</option>)}</select></Field>
            <Field label="Expected graduation" required><Input inputMode="numeric" placeholder="e.g. 2027" maxLength={4} value={profile.graduationYear} onChange={(event) => update("graduationYear", event.target.value.replace(/\D/g, ""))} /></Field>
            <Field label="Current qualification" required><select className="field-select" value={profile.qualification} onChange={(event) => update("qualification", event.target.value)}><option value="">Select qualification</option>{["Undergraduate", "Graduate", "Diploma", "Postgraduate", "Other"].map((item) => <option key={item}>{item}</option>)}</select></Field>
            <Field label="Category (only when relevant)"><select className="field-select" value={profile.category} onChange={(event) => update("category", event.target.value)}><option value="">Prefer not to say / not applicable</option>{["General", "EWS", "OBC", "SC", "ST", "PwD"].map((item) => <option key={item}>{item}</option>)}</select></Field>
          </div>
        </div>}

        {step === 1 && <div><div><h2 className="text-lg font-bold">Your skills, your way</h2><p className="mt-1 text-sm text-muted-foreground">Choose what you know; select a proficiency level for each skill.</p></div>
          <Input className="mt-5" aria-label="Search skills" placeholder="Search skills…" value={query} onChange={(event) => setQuery(event.target.value.slice(0, 80))} />
          <div className="mt-3 flex flex-wrap gap-2">{filteredSkills.map((skill) => <Button key={skill} type="button" size="sm" variant={profile.skills.some((item) => item.name.toLowerCase() === skill.toLowerCase()) ? "default" : "outline"} onClick={() => toggleSkill(skill)}>{profile.skills.some((item) => item.name.toLowerCase() === skill.toLowerCase()) && <Check />}{skill}</Button>)}{filteredSkills.length === 0 && <p className="py-4 text-sm text-muted-foreground">No suggested skill matches. Add it below.</p>}</div>
          <div className="mt-6 flex gap-2"><Input aria-label="Add a custom skill" placeholder="Add another skill" maxLength={60} value={customSkill} onChange={(event) => setCustomSkill(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); addCustomSkill(); } }} /><Button type="button" variant="outline" onClick={addCustomSkill}><Plus /> Add skill</Button></div>
          <div className="mt-6 border-t border-border pt-4"><div className="mb-3 text-sm font-semibold">Selected ({profile.skills.length}/30)</div>{profile.skills.length === 0 ? <p className="text-sm text-muted-foreground">Select at least one skill to continue.</p> : <div className="space-y-3">{profile.skills.map((skill) => <div key={skill.name} className="flex flex-wrap items-center justify-between gap-3 rounded-md bg-muted/40 px-3 py-2.5"><div className="flex items-center gap-2"><span className="text-sm font-medium">{skill.name}</span><Button type="button" variant="ghost" size="icon" className="size-7" aria-label={`Remove ${skill.name}`} onClick={() => toggleSkill(skill.name)}><X /></Button></div><div className="flex gap-1">{(["Beginner", "Intermediate", "Advanced"] as Proficiency[]).map((level) => <Button key={level} type="button" size="sm" variant={skill.proficiency === level ? "secondary" : "ghost"} className="px-2 text-xs" onClick={() => update("skills", profile.skills.map((item) => item.name === skill.name ? { ...item, proficiency: level } : item))}>{level}</Button>)}</div></div>)}</div>}</div>
        </div>}

        {step === 2 && <div><div><h2 className="text-lg font-bold">People skills</h2><p className="mt-1 text-sm text-muted-foreground">Choose a rating from 1 (building) to 5 (a strength).</p></div><div className="mt-6 space-y-5">{SOFT_SKILLS.map((skill) => <div key={skill} className="grid items-center gap-3 sm:grid-cols-[minmax(0,1fr)_190px_28px]"><label htmlFor={`soft-${skill}`} className="text-sm font-medium">{skill}</label><Slider id={`soft-${skill}`} aria-label={`${skill} rating`} min={1} max={5} step={1} value={[profile.softSkills[skill] ?? 3]} onValueChange={(value) => update("softSkills", { ...profile.softSkills, [skill]: value[0] ?? 3 })} /><span className="flex size-7 items-center justify-center rounded-full bg-secondary text-xs font-bold text-primary">{profile.softSkills[skill] ?? 3}</span></div>)}</div></div>}

        {step === 3 && <div><div><h2 className="text-lg font-bold">Your internship preferences</h2><p className="mt-1 text-sm text-muted-foreground">These help sort your opportunities, not determine eligibility.</p></div><div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Field label="Preferred sector"><select className="field-select" value={profile.sector} onChange={(event) => update("sector", event.target.value)}><option value="">Open to all sectors</option>{SECTORS.map((sector) => <option key={sector}>{sector}</option>)}</select></Field>
          <Field label="Preferred location">
            <select className="field-select" value={PREFERRED_LOCATIONS.includes(profile.location) ? profile.location : profile.location ? "Other" : ""} onChange={(event) => update("location", event.target.value)}>
              <option value="">Any location</option>
              {PREFERRED_LOCATIONS.map((location) => <option key={location} value={location}>{location}</option>)}
              <option value="Other">Other (specify)</option>
            </select>
            {(profile.location === "Other" || (profile.location !== "" && !PREFERRED_LOCATIONS.includes(profile.location))) && (
              <Input className="mt-2" maxLength={120} placeholder="Enter your preferred city or location" value={profile.location === "Other" ? "" : profile.location} onChange={(event) => update("location", event.target.value || "Other")} />
            )}
          </Field>
          <Field label="Work preference"><select className="field-select" value={profile.workMode} onChange={(event) => update("workMode", event.target.value as WorkMode | "Any")}><option value="Any">Any work mode</option>{["Remote", "Hybrid", "Onsite"].map((mode) => <option key={mode}>{mode}</option>)}</select></Field>
          <Field label="Preferred duration"><select className="field-select" value={profile.duration} onChange={(event) => update("duration", event.target.value)}><option value="Any">Any duration</option>{["4 weeks", "6 weeks", "8 weeks", "10 weeks", "12 weeks", "16 weeks"].map((item) => <option key={item}>{item}</option>)}</select></Field>
          <Field label="Career interests" className="sm:col-span-2"><textarea className="field-textarea" maxLength={500} rows={4} placeholder="What kind of work would you like to explore?" value={profile.careerInterests} onChange={(event) => update("careerInterests", event.target.value)} /></Field>
        </div></div>}

        {step === 4 && <div><div><h2 className="text-lg font-bold">Review your profile</h2><p className="mt-1 text-sm text-muted-foreground">Update anything you'd like before saving on this device.</p></div><div className="mt-5 divide-y divide-border">{[
          { title: "Education", detail: `${profile.degree} · ${profile.branch} · Year ${profile.currentYear} · Graduates ${profile.graduationYear}` },
          { title: "Skills", detail: profile.skills.map((skill) => `${skill.name} (${skill.proficiency})`).join(", ") },
          { title: "Interests", detail: `${profile.sector || "Open to all sectors"} · ${profile.location || "Any location"} · ${profile.workMode}` },
        ].map((group) => <div key={group.title} className="py-4"><div className="text-xs font-semibold uppercase text-muted-foreground">{group.title}</div><div className="mt-1.5 text-sm leading-6">{group.detail || "Not added"}</div></div>)}</div><div className="mt-4 rounded-md bg-secondary p-4 text-sm leading-6 text-secondary-foreground">Your recommendations use deterministic profile matching. No AI model is running in this demo.</div></div>}

        {error && <p role="alert" className="mt-5 text-sm font-medium text-destructive">{error}</p>}
      </section>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">{step > 0 ? <Button type="button" variant="outline" onClick={() => { setStep((current) => current - 1); setError(""); }}><ArrowLeft /> Back</Button> : <Link to="/" className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" /> Home</Link>}{saved && <Button type="button" variant="ghost" onClick={() => { window.localStorage.removeItem(PROFILE_STORAGE_KEY); setProfile(emptyProfile); setStep(0); setSaved(false); setNotice("Your profile was removed from this device."); }}><RotateCcw /> Clear profile</Button>}</div>
        <div className="flex flex-wrap items-center gap-3">{notice && <span role="status" className="text-xs text-muted-foreground">{notice}</span>}{step < steps.length - 1 ? <Button type="button" onClick={validateCurrentStep}>Continue <ArrowRight /></Button> : <div className="flex gap-2"><Button type="button" variant="outline" onClick={() => { const parsed = profileSchema.safeParse(profile); if (!parsed.success || parsed.data.skills.length === 0) { setError(parsed.success ? "Select at least one skill." : parsed.error.issues[0]?.message ?? "Complete your profile."); return; } saveStoredProfile(parsed.data); setSaved(true); void navigate({ to: "/recommendations" }); }}>View matches</Button><Button type="submit">Save my profile <Check /></Button></div>}</div>
      </div>
      <div className="mt-8 flex items-center gap-2 border-t border-border pt-5 text-xs leading-5 text-muted-foreground"><GraduationCap className="size-4 shrink-0 text-primary" />No account or signup is needed. You can change or remove this profile whenever you like.</div>
    </form>
  </PageFrame>;
}

function Field({ label, required, className = "", children }: { label: string; required?: boolean; className?: string; children: React.ReactNode }) {
  return <label className={`block space-y-1.5 text-xs font-medium text-foreground ${className}`}>{label}{required && <span className="ml-1 text-primary" aria-hidden="true">*</span>}{children}</label>;
}