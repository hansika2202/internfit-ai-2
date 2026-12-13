
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { PageFrame, PageHeading } from "@/components/app-header";
import { OpportunityGrid } from "@/components/opportunity-card";
import { Button } from "@/components/ui/button";

import {
  getRecommendations,
  readStoredProfile,
  readSavedIds,
  writeSavedIds,
  type StudentProfile,
  type Internship,
  type Recommendation,
} from "@/lib/internfit";

import { getSbertRecommendations } from "@/lib/recommendations.functions";

export const Route = createFileRoute("/recommendations")({
  component: RecommendationsPage,
});

function RecommendationsPage() {
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [ready, setReady] = useState(false);
  const [savedIds, setSavedIds] = useState<string[]>([]);

  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [mlLoading, setMlLoading] = useState(false);
  const [mlError, setMlError] = useState<string | null>(null);

  // Load saved student profile
  useEffect(() => {
    setProfile(readStoredProfile());
    setSavedIds(readSavedIds());
    setReady(true);
  }, []);

  // Get AI recommendations from MLflow + SBERT
  useEffect(() => {
    if (!profile) return;

    let cancelled = false;

    async function loadRecommendations() {
      try {
        setMlLoading(true);
        setMlError(null);
        setRecommendations([]);

        const skills = profile!.skills
          .map((skill) => skill.name)
          .join(" ");

        const result = await getSbertRecommendations({
          data: { skills },
        });

        if (cancelled) return;

        // Keep existing internship data and eligibility information
        const existingRecommendations = getRecommendations(profile!);

        const internshipMap = new Map(
          existingRecommendations.map((item) => [
            item.internship.title.toLowerCase(),
            item,
          ])
        );

        // Replace rule-based scores with actual SBERT scores
        const aiRecommendations: Recommendation[] = result.recommendations
          .map((item) => {
            const match = internshipMap.get(item.title.toLowerCase());

            if (!match) return null;

            return {
              ...match,
              score: Math.max(
                0,
                Math.min(100, Math.round(item.match_score))
              ),
            };
          })
          .filter(
            (item): item is Recommendation => item !== null
          )
          .sort((a, b) => b.score - a.score);

        setRecommendations(aiRecommendations);

      } catch (error) {
        if (!cancelled) {
          setMlError(
            error instanceof Error
              ? error.message
              : "Unable to load AI recommendations."
          );
        }
      } finally {
        if (!cancelled) {
          setMlLoading(false);
        }
      }
    }

    loadRecommendations();

    return () => {
      cancelled = true;
    };
  }, [profile]);

  // Save or remove internships
  function toggleSave(internship: Internship) {
    setSavedIds((old) => {
      const next = old.includes(internship.id)
        ? old.filter((id) => id !== internship.id)
        : [...old, internship.id];

      writeSavedIds(next);
      return next;
    });
  }

  if (!ready) {
    return (
      <PageFrame>
        <p>Loading recommendations...</p>
      </PageFrame>
    );
  }

  if (!profile) {
    return (
      <PageFrame>
        <PageHeading
          eyebrow="Your matches"
          title="Create your profile first"
          description="Complete your profile to see personalized AI recommendations."
        />

        <Button asChild>
          <Link to="/profile">Create profile</Link>
        </Button>
      </PageFrame>
    );
  }

  return (
    <PageFrame>
      <PageHeading
        eyebrow="AI-powered personalized matches"
        title={`Internships for ${profile.fullName}`}
        description="Internship recommendations ranked using SBERT semantic similarity and cosine similarity."
        action={
          <Button asChild variant="outline">
            <Link to="/profile">Edit profile</Link>
          </Button>
        }
      />

      <div className="mb-6 rounded-lg border border-border bg-card p-5">
        <p className="font-semibold">
          {recommendations.length} AI-matched opportunities
        </p>

        <p className="mt-1 text-sm text-muted-foreground">
          Recommendations are generated using your skills and the
          SBERT model registered in MLflow. These are illustrative
          opportunities, not verified live vacancies.
        </p>
      </div>

      {mlLoading && (
        <div className="py-10 text-center">
          <p className="font-semibold text-primary">
            Generating AI recommendations...
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Analyzing your skills using SBERT.
          </p>
        </div>
      )}

      {mlError && (
        <div className="rounded-lg border border-red-300 bg-red-50 p-5 text-red-700">
          <p className="font-semibold">
            Unable to generate AI recommendations.
          </p>
          <p className="mt-2 text-sm">{mlError}</p>
        </div>
      )}

      {!mlLoading && !mlError && recommendations.length > 0 && (
        <OpportunityGrid
          recommendations={recommendations}
          savedIds={savedIds}
          onSave={toggleSave}
        />
      )}

      {!mlLoading && !mlError && recommendations.length === 0 && (
        <p className="py-8 text-center text-muted-foreground">
          No matching opportunities were returned by the AI model.
        </p>
      )}
    </PageFrame>
  );
}
