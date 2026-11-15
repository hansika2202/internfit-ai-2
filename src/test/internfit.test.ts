import { describe, expect, it } from "vitest";
import {
  DEMO_INTERNSHIPS,
  getEligibility,
  getRecommendations,
  getSkillGaps,
  scoreInternship,
  type StudentProfile,
} from "@/lib/internfit";

const profile: StudentProfile = {
  fullName: "Aarav Student", email: "aarav@example.com", degree: "B.Tech", branch: "Computer Science",
  currentYear: "3", graduationYear: "2027", qualification: "Undergraduate", category: "",
  skills: [{ name: "Python", proficiency: "Intermediate" }, { name: "SQL", proficiency: "Beginner" }, { name: "Pandas", proficiency: "Beginner" }],
  softSkills: { "Problem-solving": 4, Communication: 4 }, sector: "Data & Analytics", location: "Bengaluru", workMode: "Hybrid", duration: "8 weeks", careerInterests: "Data research",
};

describe("InternFit matching rules", () => {
  it("excludes an internship when a known degree requirement does not match", () => {
    const result = getRecommendations({ ...profile, degree: "MBA" });
    expect(result.some((item) => item.internship.id === "demo-ml")).toBe(false);
  });

  it("marks opportunities without known eligibility rules as unverified", () => {
    const civic = DEMO_INTERNSHIPS.find((item) => item.id === "demo-civic");
    expect(civic).toBeDefined();
    if (civic) expect(getEligibility(profile, civic)).toBe("Eligibility unverified");
  });

  it("reports matching and missing required skills for a selected opportunity", () => {
    const gaps = getSkillGaps(profile, DEMO_INTERNSHIPS[0]);
    expect(gaps.matching).toEqual(["Python", "SQL", "Pandas"]);
    expect(gaps.missing).toEqual(["Excel", "Data Analysis"]);
  });

  it("computes a transparent, weighted compatibility score", () => {
    const recommendation = scoreInternship(profile, DEMO_INTERNSHIPS[0]);
    expect(recommendation.score).toBe(73);
    expect(recommendation.skillsScore).toBe(0.6);
    expect(recommendation.sectorScore).toBe(1);
  });

  it("does not assign a perfect score to preferences the student did not provide", () => {
    const sparseProfile = { ...profile, sector: "", location: "", softSkills: {} };
    const recommendation = scoreInternship(sparseProfile, DEMO_INTERNSHIPS[0]);
    expect(recommendation.score).toBe(60);
    expect(recommendation.sectorScore).toBeNull();
    expect(recommendation.locationScore).toBeNull();
    expect(recommendation.softScore).toBeNull();
  });
});