import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ReferencePage } from "@/components/reference-page";
import { MCP_TOOLSETS, PROJECT_API_KEY_PERMISSIONS_URL } from "@/lib/toolsets";
import type { GeneratedReference } from "@/lib/types";

afterEach(cleanup);

describe("ReferencePage", () => {
  it("renders server navigation, setup snippets, toolsets guidance, tool schemas, and header artifact buttons", () => {
    render(<ReferencePage markdown="# Ref" snapshot={reference} />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Generated Test MCP Reference",
      }),
    ).toBeTruthy();
    expect(screen.getAllByText("Langfuse Cloud MCP").length).toBeGreaterThan(0);
    expect(screen.getByText("API stability")).toBeTruthy();
    expect(screen.getByText(/Clients should dynamically inspect available tools and schemas/)).toBeTruthy();
    expect(screen.getByText("Cursor mcp.json")).toBeTruthy();
    expect(screen.getByText("Organization keys take a projectId argument.")).toBeTruthy();
    expect(
      screen.getByRole("heading", {
        level: 3,
        name: "Limit listed tools by toolset",
      }),
    ).toBeTruthy();
    expect(screen.getByText(/is for context management, not security/)).toBeTruthy();
    expect(
      screen.getByText("Toolset names have no stability guarantees and may change."),
    ).toBeTruthy();
    expect(
      screen.getByRole("link", { name: "project API key permissions" }).getAttribute("href"),
    ).toBe(PROJECT_API_KEY_PERMISSIONS_URL);
    const availableToolsetsDetails = screen.getByText("Available toolsets").closest("details");
    expect(availableToolsetsDetails?.hasAttribute("open")).toBe(false);
    expect(availableToolsetsDetails).toBeTruthy();
    const toolsetsTable = within(availableToolsetsDetails!).getByRole("table", { hidden: true });
    for (const toolset of MCP_TOOLSETS) {
      expect(within(toolsetsTable).getByText(toolset.name)).toBeTruthy();
    }
    expect(screen.getAllByText("search").length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: "Requires v4" }).getAttribute("href")).toBe(
      "https://langfuse.com/docs/v4",
    );
    expect(
      screen
        .getAllByRole("link", { name: /JSON/i })
        .some(
          (link) =>
            link.getAttribute("href") === "/generated/mcp-reference.json",
        ),
    ).toBe(true);
  });

  it("omits toolsets guidance for servers other than langfuse-cloud", () => {
    const docsOnlyReference: GeneratedReference = {
      ...reference,
      servers: [
        {
          ...reference.servers[0],
          id: "langfuse-docs",
          name: "Langfuse Docs MCP",
          auth: { type: "none" },
        },
      ],
    };

    render(<ReferencePage markdown="# Ref" snapshot={docsOnlyReference} />);

    expect(
      screen.queryByRole("heading", {
        level: 3,
        name: "Limit listed tools by toolset",
      }),
    ).toBeNull();
  });
});

const reference: GeneratedReference = {
  schemaVersion: "1.0",
  title: "Generated Test MCP Reference",
  description: "Generated test description.",
  build: {
    generatedAt: "2026-05-15T12:00:00.000Z",
    generator: "test",
    sourceConfig: "mcp-reference.config.json",
    serverCount: 1,
    toolCount: 1,
  },
  servers: [
    {
      id: "langfuse-cloud",
      name: "Langfuse Cloud MCP",
      description: "Cloud server",
      canonicalUrl: "https://cloud.langfuse.com/api/public/mcp",
      auth: {
        type: "bearer",
        tokenEnv: "LANGFUSE_SECRET_KEY",
        note: "Organization keys take a projectId argument.",
      },
      variants: [],
      discovery: { discoveredAt: "2026-05-15T12:00:00.000Z" },
      resources: [],
      prompts: [],
      setupSnippets: [
        {
          id: "cursor",
          client: "Cursor",
          title: "Cursor mcp.json",
          language: "json",
          code: "{}",
        },
      ],
      tools: [
        {
          name: "search",
          requiresV4: true,
          description: "Search docs",
          inputSchema: {
            type: "object",
            properties: { query: { type: "string" } },
          },
          exampleRequest: {
            jsonrpc: "2.0",
            id: 1,
            method: "tools/call",
            params: { name: "search", arguments: { query: "string" } },
          },
        },
      ],
    },
  ],
};
