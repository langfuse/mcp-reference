export const TOOLSETS_SERVER_ID = "langfuse-cloud";

export const PROJECT_API_KEY_PERMISSIONS_URL =
  "https://langfuse.com/docs/administration/rbac#api-key-permissions";

export interface ToolsetReference {
  name: string;
  covers: string;
}

export const MCP_TOOLSETS: readonly ToolsetReference[] = [
  { name: "alerts", covers: "Alerts" },
  { name: "annotation_queues", covers: "Annotation queues, items, and assignments" },
  { name: "apps", covers: "Inline chart rendering (MCP Apps)" },
  { name: "comments", covers: "Comments" },
  { name: "dashboards", covers: "Dashboards, widgets, and chart/Markdown authoring" },
  { name: "datasets", covers: "Datasets, items, runs, and run items" },
  {
    name: "evaluators",
    covers: "Evaluators, evaluation rules, default model, and batch evaluations",
  },
  { name: "experiments", covers: "Experiments and experiment items" },
  { name: "media", covers: "Media assets" },
  { name: "metrics", covers: "Usage, quality, cost, and performance metrics" },
  { name: "models", covers: "Model definitions and LLM connections" },
  { name: "observations", covers: "Traces, generations, spans, and other observations" },
  {
    name: "platform",
    covers: "Health checks, feedback, v4 migration checks, and external media storage",
  },
  { name: "projects", covers: "`listProjects` for organization API keys" },
  { name: "prompts", covers: "Prompts, versions, and labels" },
  { name: "scores", covers: "Scores and score configurations" },
  { name: "skills", covers: "Skills, manifests, versions, and resources" },
  { name: "topics", covers: "Live maps, snapshots, facets, topics, and topic assignments" },
];
