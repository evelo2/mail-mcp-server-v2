import { describe, expect, it } from "@jest/globals";
import { createServer, SERVER_INFO } from "../src/server.js";

describe("createServer", () => {
  it("returns the canonical server info", () => {
    expect(createServer()).toBe(SERVER_INFO);
  });

  it("advertises a non-empty name, version and description", () => {
    const info = createServer();
    expect(info.name).toBe("mail-mcp-server-v2");
    expect(info.version).toMatch(/^\d+\.\d+\.\d+$/);
    expect(info.description.length).toBeGreaterThan(0);
  });
});
