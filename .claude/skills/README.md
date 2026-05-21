# Project Skills

Project-level [skills](https://docs.claude.com/en/docs/claude-code/skills) for
`mail-mcp-server-v2`. Each skill lives in its own subdirectory and is invoked
with `/<skill-name>`.

## Layout

```
.claude/skills/
  <skill-name>/
    SKILL.md          # required — frontmatter + instructions
    ...               # optional supporting scripts/templates
```

A `SKILL.md` starts with frontmatter:

```markdown
---
name: example-skill
description: One line describing when to use this skill.
---

Instructions for the skill go here.
```

## Placeholder

No project skills are defined yet. Candidate skills for this project:

- `new-spec` — scaffold a new specification document from the template.
- `verify-coverage` — run the suite and assert the 100% coverage gate.

Delete this note once the first real skill is added.
