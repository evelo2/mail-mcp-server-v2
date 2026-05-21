# Specifications

This directory holds the specification documents that drive development of
`mail-mcp-server-v2`. The project follows **spec-driven development**: a spec is
written and reviewed *before* any tests or implementation code.

## Workflow

1. Copy [`TEMPLATE.md`](./TEMPLATE.md) to a new numbered file, e.g.
   `0001-imap-connection.md`.
2. Fill in the spec and get it reviewed.
3. Write tests against the spec.
4. Implement until tests pass and coverage holds at ~100%.
5. Record the change in [`../CHANGELOG.md`](../CHANGELOG.md).

## Naming

`NNNN-short-slug.md` — zero-padded sequential number, then a kebab-case slug.

## Index

| Spec | Title | Status |
| ---- | ----- | ------ |
| —    | _No specifications yet_ | — |
