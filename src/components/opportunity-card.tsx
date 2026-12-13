import { useState } from "react";
import { ArrowUpRight, Bookmark, Check, MapPin, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "@tanstack/react-router";
import { SELECTED_INTERNSHIP_KEY, type Internship, type Recommendation } from "@/lib/internfit";

export function OpportunityCard({ recommendation, saved, onSave, showGaps = true }: {
  recommendation: Recommendation;
  saved?: boolean;
  onSave?: () => void;
  showGaps?: boolean;
}) {
  const { internship, score, eligibility, matchingSkills, missingSkills, reasons } = recommendation;
  const [expanded, setExpanded] = useState(false);

  return <article className="rounded-lg border border-border bg-card p-5 transition-shadow hover:shadow-md sm:p-6">
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div className="flex min-w-0 gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary"><BriefcaseIcon /></span>
        <div className="min-w-0"><div className="mb-1 flex flex-wrap items-center gap-2">
          <h3 className="text-base font-bold text-foreground">{internship.title}</h3>
          <Badge variant="secondary" className="border-0 text-[10px]">DEMO</Badge>
        </div><p className="text-sm text-muted-foreground">{internship.organization} <span className="px-1">·</span> {internship.sector}</p></div>
      </div>
      <div className="flex items-center gap-3">
        <div className="text-right"><div className="text-xl font-bold text-primary">{score}%</div><div className="text-[10px] text-muted-foreground">profile fit</div></div>
        {onSave && <Button variant="outline" size="icon" aria-label={saved ? "Remove saved internship" : "Save internship"} title={saved ? "Remove saved internship" : "Save internship"} onClick={onSave}>
          {saved ? <Bookmark className="fill-current" /> : <Bookmark />}
        </Button>}
      </div>
    </div>
    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground"><span className="inline-flex items-center gap-1.5"><MapPin className="size-3.5" />{internship.location}</span><span>{internship.workMode}</span><span>{internship.duration}</span></div>
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <span className={`rounded-sm px-2 py-1 text-[11px] font-semibold ${eligibility === "Eligible" ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-900"}`}>{eligibility}</span>
      <span className="text-xs text-muted-foreground">No verified deadline or application link</span>
    </div>
    <div className="mt-4 border-t border-border pt-4">
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Skills to bring</p>
      <div className="flex flex-wrap gap-1.5">{internship.requiredSkills.map((skill) => <span key={skill} className={`rounded-sm px-2 py-1 text-xs ${matchingSkills.includes(skill) ? "bg-emerald-50 text-emerald-800" : "bg-muted text-muted-foreground"}`}>{matchingSkills.includes(skill) && <Check className="mr-1 inline size-3" />}{skill}</span>)}</div>
    </div>
    {expanded && <div className="mt-4 border-t border-border pt-4">
      <p className="text-sm leading-6 text-muted-foreground">{internship.description}</p>
      <p className="mt-3 text-xs text-muted-foreground">{internship.source} · Illustrative sample only; not an active vacancy.</p>
      <div className="mt-3 flex flex-wrap gap-1.5">{reasons.map((reason) => <span key={reason} className="inline-flex items-center gap-1 rounded-sm bg-secondary px-2 py-1 text-xs text-secondary-foreground"><Sparkles className="size-3" />{reason}</span>)}</div>
      {missingSkills.length > 0 && <p className="mt-3 text-xs text-muted-foreground">Next skills to explore: {missingSkills.join(", ")}</p>}
      {internship.applicationUrl && internship.verified && <Button asChild size="sm" className="mt-3"><a href={internship.applicationUrl} target="_blank" rel="noreferrer">Visit application <ArrowUpRight /></a></Button>}
    </div>}
    <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
      <Button variant="ghost" size="sm" onClick={() => setExpanded((open) => !open)}>{expanded ? "Hide details" : "View details"}</Button>
      {showGaps && <Button variant="outline" size="sm" asChild onClick={() => { if (typeof window !== "undefined") window.localStorage.setItem(SELECTED_INTERNSHIP_KEY, internship.id); }}>
        <Link to="/skills">View skill gaps <ArrowUpRight /></Link>
      </Button>}
    </div>
  </article>;
}

function BriefcaseIcon() {
  return <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18m-11 0v2h4v-2" /></svg>;
}


export function OpportunityGrid({
  recommendations,
  savedIds,
  onSave,
  showGaps = true,
}: {
  recommendations: Recommendation[];
  savedIds?: string[];
  onSave?: (internship: Internship) => void;
  showGaps?: boolean;
}) {
  return (
    <div className="grid gap-4">
      {recommendations.map((recommendation) => (
        <OpportunityCard
          key={recommendation.internship.id}
          recommendation={recommendation}
          {...(savedIds !== undefined
            ? { saved: savedIds.includes(recommendation.internship.id) }
            : {})}
          {...(onSave !== undefined
            ? { onSave: () => onSave(recommendation.internship) }
            : {})}
          showGaps={showGaps}
        />
      ))}
    </div>
  );
}
