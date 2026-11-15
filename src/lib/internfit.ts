export type WorkMode = "Remote" | "Hybrid" | "Onsite";
export type Proficiency = "Beginner" | "Intermediate" | "Advanced";

export type StudentProfile = {
  fullName: string;
  email: string;
  degree: string;
  branch: string;
  currentYear: string;
  graduationYear: string;
  qualification: string;
  category: string;
  skills: Array<{ name: string; proficiency: Proficiency }>;
  softSkills: Record<string, number>;
  sector: string;
  location: string;
  workMode: WorkMode | "Any";
  duration: string;
  careerInterests: string;
};

export type Internship = {
  id: string;
  title: string;
  organization: string;
  sector: string;
  location: string;
  workMode: WorkMode;
  duration: string;
  requiredSkills: string[];
  preferredSoftSkills: string[];
  acceptedDegrees: string[] | null;
  minimumYear?: number;
  acceptedCategories?: string[];
  deadline: string | null;
  applicationUrl: string | null;
  source: string;
  verified: false;
  description: string;
};

export type EligibilityStatus = "Eligible" | "Ineligible" | "Eligibility unverified";

export type Recommendation = {
  internship: Internship;
  score: number;
  skillsScore: number | null;
  sectorScore: number | null;
  locationScore: number | null;
  softScore: number | null;
  matchingSkills: string[];
  missingSkills: string[];
  eligibility: EligibilityStatus;
  reasons: string[];
};

export const PROFILE_STORAGE_KEY = "internfit-profile-v1";
export const SAVED_STORAGE_KEY = "internfit-saved-v1";
export const SELECTED_INTERNSHIP_KEY = "internfit-selected-v1";

export const TECH_SKILLS = [
  "Python", "Java", "C++", "JavaScript", "React", "HTML", "CSS", "SQL",
  "Machine Learning", "Data Analysis", "Excel", "Power BI", "Pandas", "Git",
  "Figma", "Node.js", "Communication", "Public Speaking", "Research", "Writing",
];

export const SOFT_SKILLS = [
  "Communication", "Teamwork", "Problem-solving", "Leadership", "Adaptability",
  "Confidence", "Time management",
];

export const SECTORS = [
  "Technology", "Data & Analytics", "Climate & Sustainability", "Social Impact",
  "Finance", "Public Policy", "Design",
];

export const DEMO_INTERNSHIPS: Internship[] = [
  {
    id: "demo-data-analyst",
    title: "Data Analytics Intern",
    organization: "Open Data Collective",
    sector: "Data & Analytics",
    location: "Bengaluru, Karnataka",
    workMode: "Hybrid",
    duration: "8 weeks",
    requiredSkills: ["Python", "SQL", "Excel", "Data Analysis", "Pandas"],
    preferredSoftSkills: ["Problem-solving", "Communication", "Time management"],
    acceptedDegrees: ["B.Tech", "B.E.", "BCA", "B.Sc.", "MBA"],
    minimumYear: 2,
    deadline: null,
    applicationUrl: null,
    source: "Illustrative project dataset",
    verified: false,
    description: "Explore public datasets, clean records, and share clear findings with a small research team.",
  },
  {
    id: "demo-frontend",
    title: "Frontend Development Intern",
    organization: "Student Startup Lab",
    sector: "Technology",
    location: "Remote · India",
    workMode: "Remote",
    duration: "12 weeks",
    requiredSkills: ["JavaScript", "React", "HTML", "CSS", "Git"],
    preferredSoftSkills: ["Teamwork", "Adaptability", "Communication"],
    acceptedDegrees: ["B.Tech", "B.E.", "BCA", "B.Sc."],
    minimumYear: 1,
    deadline: null,
    applicationUrl: null,
    source: "Illustrative project dataset",
    verified: false,
    description: "Build accessible, responsive interface features alongside a product design group.",
  },
  {
    id: "demo-ml",
    title: "Applied Machine Learning Intern",
    organization: "Campus Research Studio",
    sector: "Data & Analytics",
    location: "Pune, Maharashtra",
    workMode: "Onsite",
    duration: "10 weeks",
    requiredSkills: ["Python", "Machine Learning", "Pandas", "SQL"],
    preferredSoftSkills: ["Problem-solving", "Research", "Adaptability"],
    acceptedDegrees: ["B.Tech", "B.E.", "B.Sc."],
    minimumYear: 3,
    deadline: null,
    applicationUrl: null,
    source: "Illustrative project dataset",
    verified: false,
    description: "Prototype introductory models and document experiments using curated sample data.",
  },
  {
    id: "demo-climate",
    title: "Climate Data Research Intern",
    organization: "Green Futures Lab",
    sector: "Climate & Sustainability",
    location: "Remote · India",
    workMode: "Remote",
    duration: "6 weeks",
    requiredSkills: ["Excel", "Data Analysis", "Research", "Writing"],
    preferredSoftSkills: ["Communication", "Problem-solving", "Time management"],
    acceptedDegrees: ["B.Tech", "B.E.", "B.Sc.", "MBA"],
    minimumYear: 1,
    deadline: null,
    applicationUrl: null,
    source: "Illustrative project dataset",
    verified: false,
    description: "Organize publicly available sustainability indicators into concise research notes.",
  },
  {
    id: "demo-civic",
    title: "Civic Innovation Intern",
    organization: "Civic Innovation Hub",
    sector: "Social Impact",
    location: "Delhi, India",
    workMode: "Hybrid",
    duration: "8 weeks",
    requiredSkills: ["Research", "Writing", "Excel", "Communication"],
    preferredSoftSkills: ["Leadership", "Teamwork", "Adaptability"],
    acceptedDegrees: null,
    deadline: null,
    applicationUrl: null,
    source: "Illustrative project dataset",
    verified: false,
    description: "Support a classroom policy exercise by synthesizing public information and community feedback.",
  },
  {
    id: "demo-business",
    title: "Business Insights Intern",
    organization: "Market Insights Studio",
    sector: "Finance",
    location: "Mumbai, Maharashtra",
    workMode: "Onsite",
    duration: "12 weeks",
    requiredSkills: ["Excel", "Power BI", "Data Analysis", "SQL"],
    preferredSoftSkills: ["Communication", "Problem-solving", "Teamwork"],
    acceptedDegrees: ["B.Tech", "B.E.", "BCA", "B.Sc.", "MBA"],
    minimumYear: 2,
    deadline: null,
    applicationUrl: null,
    source: "Illustrative project dataset",
    verified: false,
    description: "Turn a practice business dataset into simple dashboards and a short insights brief.",
  },
];

const DEGREE_GROUPS: Record<string, string[]> = {
  "B.Tech": ["B.Tech", "B.E."],
  "B.E.": ["B.Tech", "B.E."],
  BCA: ["BCA"],
  "B.Sc.": ["B.Sc."],
  MBA: ["MBA"],
  Other: ["Other"],
};

export function normalizeSkill(skill: string): string {
  const cleaned = skill.trim().toLowerCase().replace(/[_-]+/g, " ").replace(/\s+/g, " ");
  const aliases: Record<string, string> = {
    js: "javascript", "java script": "javascript", ml: "machine learning",
    "powerbi": "power bi", "power-bi": "power bi", "node js": "node.js",
    "problem solving": "problem-solving", "time-management": "time management",
  };
  return aliases[cleaned] ?? cleaned;
}

export function getEligibility(profile: StudentProfile, internship: Internship): EligibilityStatus {
  let hasKnownRequirement = false;
  let missingProfileData = false;

  if (internship.acceptedDegrees?.length) {
    hasKnownRequirement = true;
    if (!profile.degree || !profile.degree.trim()) return "Eligibility unverified";
    const eligibleDegrees = DEGREE_GROUPS[profile.degree] ?? [profile.degree];
    if (!eligibleDegrees.some((degree) => internship.acceptedDegrees?.includes(degree))) {
      return "Ineligible";
    }
  } else {
    missingProfileData = true;
  }

  if (internship.minimumYear !== undefined) {
    hasKnownRequirement = true;
    const year = Number.parseInt(profile.currentYear, 10);
    if (!Number.isFinite(year)) missingProfileData = true;
    else if (year < internship.minimumYear) return "Ineligible";
  }

  if (internship.acceptedCategories?.length) {
    hasKnownRequirement = true;
    if (!profile.category) missingProfileData = true;
    else if (!internship.acceptedCategories.includes(profile.category)) return "Ineligible";
  }

  if (!hasKnownRequirement || missingProfileData) return "Eligibility unverified";
  return "Eligible";
}

function overlapScore(required: string[], provided: string[]): { score: number; matching: string[]; missing: string[] } | null {
  if (!required.length) return null;
  const providedSet = new Set(provided.map(normalizeSkill));
  const matching = required.filter((skill) => providedSet.has(normalizeSkill(skill)));
  const missing = required.filter((skill) => !providedSet.has(normalizeSkill(skill)));
  return { score: matching.length / required.length, matching, missing };
}

export function scoreInternship(profile: StudentProfile, internship: Internship): Recommendation {
  const studentSkills = profile.skills.map((skill) => skill.name);
  const skills = overlapScore(internship.requiredSkills, studentSkills);
  const sectorScore = profile.sector && internship.sector
    ? (normalizeSkill(profile.sector) === normalizeSkill(internship.sector) ? 1 : 0)
    : null;
  const locationScore = profile.location.trim()
    ? (internship.location.toLowerCase().includes(profile.location.trim().toLowerCase()) ? 1 : 0)
    : null;
  const soft = internship.preferredSoftSkills.length
    ? overlapScore(internship.preferredSoftSkills, Object.entries(profile.softSkills)
        .filter(([, rating]) => rating >= 3).map(([skill]) => skill))
    : null;

  const weighted = [
    { value: skills?.score ?? null, weight: 60 },
    { value: sectorScore, weight: 20 },
    { value: locationScore, weight: 10 },
    { value: soft?.score ?? null, weight: 10 },
  ];
  const included = weighted.filter((part): part is { value: number; weight: number } => part.value !== null);
  const score = included.length
    ? Math.round((included.reduce((sum, part) => sum + part.value * part.weight, 0) /
        included.reduce((sum, part) => sum + part.weight, 0)) * 100)
    : 0;
  const eligibility = getEligibility(profile, internship);
  const reasons: string[] = [];
  if (skills?.matching.length) reasons.push(`${skills.matching.length} required skill${skills.matching.length === 1 ? "" : "s"} match`);
  if (sectorScore === 1) reasons.push(`Aligned with your ${internship.sector} interest`);
  if (locationScore === 1) reasons.push(`Located in your preferred area`);
  if (soft?.score) reasons.push("Your people skills fit this role");
  if (!reasons.length) reasons.push("Build relevant skills to improve this match");

  return {
    internship,
    score,
    skillsScore: skills?.score ?? null,
    sectorScore,
    locationScore,
    softScore: soft?.score ?? null,
    matchingSkills: skills?.matching ?? [],
    missingSkills: skills?.missing ?? [],
    eligibility,
    reasons,
  };
}

export function getRecommendations(profile: StudentProfile, internships: Internship[] = DEMO_INTERNSHIPS): Recommendation[] {
  return internships
    .map((internship) => scoreInternship(profile, internship))
    .filter((recommendation) => recommendation.eligibility !== "Ineligible")
    .sort((a, b) => b.score - a.score || a.internship.title.localeCompare(b.internship.title));
}

export function getSkillGaps(profile: StudentProfile, internship: Internship) {
  const comparison = overlapScore(internship.requiredSkills, profile.skills.map((skill) => skill.name));
  const missing = comparison?.missing ?? [];
  return {
    matching: comparison?.matching ?? [],
    missing,
    learningPath: missing.map((skill, index) => ({
      skill,
      step: index + 1,
      resource: skill.toLowerCase().includes("machine learning")
        ? { title: "Machine Learning Crash Course", url: "https://developers.google.com/machine-learning/crash-course" }
        : skill.toLowerCase() === "pandas"
          ? { title: "pandas documentation", url: "https://pandas.pydata.org/docs/" }
          : { title: "Kaggle Learn", url: "https://www.kaggle.com/learn" },
    })),
  };
}

export function readStoredProfile(): StudentProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    return stored ? (JSON.parse(stored) as StudentProfile) : null;
  } catch {
    return null;
  }
}

export function saveStoredProfile(profile: StudentProfile): void {
  if (typeof window !== "undefined") window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
}

export function readSavedIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(SAVED_STORAGE_KEY) ?? "[]");
    return Array.isArray(value) ? value.filter((id): id is string => typeof id === "string") : [];
  } catch {
    return [];
  }
}

export function writeSavedIds(ids: string[]): void {
  if (typeof window !== "undefined") window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(ids));
}

export function readSelectedInternshipId(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(SELECTED_INTERNSHIP_KEY);
}