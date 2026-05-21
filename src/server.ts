/**
 * mail-mcp-server-v2 — server shell.
 *
 * This is an intentionally minimal placeholder. Real capabilities (resources,
 * tools, prompts) are added per the specifications under `specs/` following
 * spec-driven development: write the spec, then the tests, then the code.
 */

/** Static metadata describing this MCP server to connecting clients. */
export interface ServerInfo {
  readonly name: string;
  readonly version: string;
  readonly description: string;
}

export const SERVER_INFO: ServerInfo = {
  name: "mail-mcp-server-v2",
  version: "0.1.0",
  description: "Headerless mail client for local install exposing MCP access.",
};

/**
 * Build the server descriptor. As the project grows this is where the MCP
 * `Server` instance and its registered capabilities will be assembled.
 *
 * @returns the server metadata advertised on connection.
 */
export function createServer(): ServerInfo {
  return SERVER_INFO;
}
