# CLAUDE.md

Guidance for Claude Code when working in this repository.

## What this is

`mail-mcp-server-v2` — a headerless (no GUI) mail client for local install that
exposes its capabilities over the Model Context Protocol (MCP). Currently an
empty shell scaffolded for spec-driven development.

## Golden rules

1. **Spec first.** Every behavioural change begins with a spec in `specs/`.
   Order of work is always: spec → tests → implementation.
2. **Coverage gate.** Target ~100% coverage. `jest.config.js` enforces 100% for
   branches/functions/lines/statements. Do not lower the threshold to make a
   build pass — write the missing tests or justify an explicit exclusion.
3. **Record changes.** Add an entry to `CHANGELOG.md` under `[Unreleased]`.
4. **Conventional commits.** `feat:`, `fix:`, `docs:`, `test:`, `chore:`, etc.

## Commands

| Command             | Purpose                              |
| ------------------- | ------------------------------------ |
| `npm test`          | Run the suite with the coverage gate |
| `npm run typecheck` | Type-check without emitting          |
| `npm run build`     | Compile to `dist/`                   |
| `npm run dev`       | Run `src/index.ts` directly          |

## Conventions

- TypeScript, ESM (`"type": "module"`). Use `.js` extensions in relative
  imports (NodeNext resolution).
- Keep `src/index.ts` a thin launcher — put testable logic in its own modules.
- Project skills live in `.claude/skills/`, rules in `.claude/rules/`.

## More

- Project rules: `.claude/rules/README.md`
- Spec workflow: `specs/README.md`
