import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageFrame, PageHeading } from "@/components/app-header";
import { OpportunityGrid } from "@/components/opportunity-card";
import { Button } from "@/components/ui/button";
import { getRecommendations, readStoredProfile, readSavedIds, writeSavedIds, type StudentProfile, type Internship } from "@/lib/internfit";
export const Route = createFileRoute("/recommendations")({ component: RecommendationsPage });
function RecommendationsPage() {
 const [profile,setProfile]=useState<StudentProfile|null>(null);
 const [ready,setReady]=useState(false);
 const [savedIds,setSavedIds]=useState<string[]>([]);
 useEffect(()=>{setProfile(readStoredProfile());setSavedIds(readSavedIds());setReady(true)},[]);
 function toggleSave(internship:Internship){setSavedIds(old=>{const next=old.includes(internship.id)?old.filter(id=>id!==internship.id):[...old,internship.id];writeSavedIds(next);return next})}
 if(!ready)return <PageFrame><p>Loading recommendations...</p></PageFrame>;
 if(!profile)return <PageFrame><PageHeading eyebrow="Your matches" title="Create your profile first" description="Complete your profile to see relevant demo opportunities."/><Button asChild><Link to="/profile">Create profile</Link></Button></PageFrame>;
 const recommendations=getRecommendations(profile);
 return <PageFrame><PageHeading eyebrow="Personalized matches" title={`Internships for ${profile.fullName}`} description="Ranked demo opportunities based on your skills and preferences. Scores are rule-based compatibility estimates, not AI selection probabilities." action={<Button asChild variant="outline"><Link to="/profile">Edit profile</Link></Button>}/><div className="mb-6 rounded-lg border border-border bg-card p-5"><p className="font-semibold">{recommendations.length} eligible or unverified demo opportunities</p><p className="mt-1 text-sm text-muted-foreground">These are illustrative roles, not verified live PM Internship Scheme vacancies. Eligibility unverified means additional checks may be needed.</p></div>{recommendations.length?<OpportunityGrid recommendations={recommendations} savedIds={savedIds} onSave={toggleSave}/>:<p>No matching demo opportunities. Try changing your profile.</p>}</PageFrame>;
}
