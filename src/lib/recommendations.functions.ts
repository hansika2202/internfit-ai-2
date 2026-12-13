
import { createServerFn } from "@tanstack/react-start";

type MlflowRecommendation = {
  title: string;
  match_score: number;
};

type MlflowResponse = {
  predictions?: Array<{
    recommendations?: string;
  }>;
};

export const getSbertRecommendations = createServerFn({
  method: "POST",
})
  .validator((data: { skills: string }) => {
    if (typeof data.skills !== "string" || !data.skills.trim()) {
      throw new Error("Please provide student skills.");
    }

    if (data.skills.length > 2000) {
      throw new Error("Skills input is too long.");
    }

    return { skills: data.skills.trim() };
  })
  .handler(async ({ data }) => {
    const servingUrl =
  process.env["MLFLOW_SERVING_URL"] ?? "https://internfit-ml-api.onrender.com";

    const response = await fetch(`${servingUrl}/invocations`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        dataframe_records: [
          {
            skills: data.skills,
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(
        `MLflow API failed with status ${response.status}`,
      );
    }

    const result = (await response.json()) as MlflowResponse;

    const rawRecommendations =
      result.predictions?.[0]?.recommendations;

    if (!rawRecommendations) {
      throw new Error("MLflow returned no recommendations.");
    }

    const parsed = JSON.parse(rawRecommendations) as unknown;

    if (!Array.isArray(parsed)) {
      throw new Error("Invalid recommendation response.");
    }

    const recommendations: MlflowRecommendation[] = parsed
      .filter(
        (item): item is Record<string, unknown> =>
          typeof item === "object" && item !== null,
      )
      .filter(
        (item) =>
          typeof item["title"] === "string" &&
          typeof item["match_score"] === "number"
      )
      .map((item) => ({
        title: item["title"] as string,
        match_score: item["match_score"] as number,
      }));

    return { recommendations };
  });
