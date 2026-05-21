# mail-mcp-server-v2

> Headerless mail client for local install exposing MCP access.

A local-install mail client with no GUI ("headerless") that exposes its
capabilities through the [Model Context Protocol](https://modelcontextprotocol.io/),
so MCP-aware clients (such as Claude) can read and act on mail.

This repository is currently an **empty shell** set up for
[spec-driven development](./specs/README.md).

## Status

Pre-alpha — project scaffolding only. No mail functionality is implemented yet.

## Requirements

- Node.js >= 22

## Getting started

```bash
npm install        # install dependencies
npm test           # run the test suite (100% coverage gate)
npm run typecheck  # type-check without emitting
npm run build      # compile to dist/
npm run dev        # run the entry point directly from source
```

## Project layout

```
mail-mcp-server-v2/
├── .claude/
│   ├── skills/      # project-level Claude Code skills (placeholder)
│   └── rules/       # project conventions / standing rules (placeholder)
├── specs/           # specification documents (spec-driven development)
│   └── TEMPLATE.md  # spec template
├── src/             # source code
│   ├── index.ts     # entry point (thin launcher)
│   └── server.ts    # server shell
├── tests/           # test suite
├── CHANGELOG.md     # change history (Keep a Changelog)
└── ...
```

## Development workflow

1. Write or update a spec under [`specs/`](./specs/README.md).
2. Write tests covering the spec, including failure paths.
3. Implement until tests pass and coverage stays at ~100%.
4. Record the change in [`CHANGELOG.md`](./CHANGELOG.md).

See [`.claude/rules/README.md`](./.claude/rules/README.md) for the full set of
project rules.

## License

MIT
