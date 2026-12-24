// WebMCP is still experimental, so TypeScript doesn't know about it yet.
// This describes only the parts this site uses.
interface WebMCPTool {
  name: string;
  title?: string;
  description: string;
  inputSchema: object;
  annotations?: { readOnlyHint?: boolean };
  execute(input: Record<string, unknown>): unknown;
}

interface Document {
  readonly modelContext?: {
    registerTool(tool: WebMCPTool): Promise<void>;
    waitForToolsUntil?(ready: Promise<unknown>): void;
  };
}
