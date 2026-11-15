import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { PageFrame, PageHeading } from "@/components/app-header";
import { OpportunityGrid } from "@/components/opportunity-card";
import { Button } from "@/components/ui/button";
import { DEMO_INTERNSHIPS, readStoredProfile, readSavedIds, writeSavedIds, scoreInternship, type Internship, type StudentProfile } from "@/lib/internfit";
export const Route=createFileRoute("/opportunities")({component:OpportunitiesPage});
function OpportunitiesPage(){
 const [query,setQuery]=useState("");const [profile,setProfile]=useState<StudentProfile|null>(null);const [savedIds,setSavedIds]=useState<string[]>([]);
 useEffect(()=>{setProfile(readStoredProfile());setSavedIds(readSavedIds())},[]);
 const results=useMemo(()=>DEMO_INTERNSHIPS.filter(item=>[item.title,item.organization,item.sector,item.location,...item.requiredSkills].join(" ").toLowerCase().includes(query.toLowerCase())).map(item=>scoreInternship(profile??{fullName:"",email:"",degree:"",branch:"",currentYear:"",graduationYear:"",qualification:"",category:"",skills:[],softSkills:{},sector:"",location:"",workMode:"Any",duration:"Any",careerInterests:""},item)),[profile,query]);
 function toggleSave(item:Internship){setSavedIds(old=>{const next=old.includes(item.id)?old.filter(id=>id!==item.id):[...old,item.id];writeSavedIds(next);return next})}
 return <PageFrame><PageHeading eyebrow="Explore opportunities" title="Internship directory" description="Browse illustrative demo internships. These listings are not verified active vacancies." action={<Button asChild variant="outline"><Link to="/profile">{profile?"Edit profile":"Create profile"}</Link></Button>}/><input aria-label="Search internships" placeholder="Search by role, sector, location, or skill" value={query} onChange={e=>setQuery(e.target.value)} className="mb-6 w-full rounded-md border border-input bg-background px-4 py-3 text-sm"/>{results.length?<OpportunityGrid recommendations={results} savedIds={savedIds} onSave={toggleSave}/>:<p>No demo internships found for this search.</p>}</PageFrame>;
}
