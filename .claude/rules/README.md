# Project Rules

Standing rules and conventions for `mail-mcp-server-v2`. These are guidelines
that any contributor — human or agent — should follow. Add one Markdown file
per rule (or per topic) alongside this README.

## Active rules

### 1. Spec-driven development
Every behavioural change starts with a specification under [`specs/`](../../specs/).
Order of work: **spec → tests → implementation**. No feature code lands without
a corresponding spec document.

### 2. Test coverage
The project targets **as close to 100% coverage as possible**. The coverage
gate in `jest.config.js` is set to 100% for branches, functions, lines and
statements. If a line genuinely cannot be covered, exclude it explicitly and
justify the exclusion in the PR / change history.

### 3. Change history
Every meaningful change is recorded in [`CHANGELOG.md`](../../CHANGELOG.md)
under the `Unreleased` heading, following Keep a Changelog format.

### 4. Conventional commits
Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/):
`feat:`, `fix:`, `docs:`, `test:`, `chore:`, `refactor:`, etc.

## Placeholder

Refine, split, or extend these rules as the project matures. Each rule may
graduate into its own file (e.g. `coverage.md`, `commits.md`).
