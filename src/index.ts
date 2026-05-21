/**
 * Entry point for mail-mcp-server-v2.
 *
 * Wires the server shell to a transport and starts it. Kept deliberately thin —
 * all testable logic lives in dedicated modules so this file stays a launcher.
 */
import { createServer } from "./server.js";

function main(): void {
  const info = createServer();
  // eslint-disable-next-line no-console
  console.error(`${info.name} v${info.version} — ${info.description}`);
  // TODO(spec): attach an MCP transport (stdio) and connect the server.
}

main();
