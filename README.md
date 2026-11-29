# dsh-plugin-bilingual-readme

**Read-only check of README translation coverage: flags which README files lack a Chinese variant from session metadata.**

This is one of 14 read-only observability plugins for the DSH agent lifecycle (theme: **Bilingual README Check**). It reads only metadata from session events — never prompts, tool bodies, or file contents — and makes no network calls.

## Install

```powershell
dsh plugin --profile web add dsh-plugin-bilingual-readme
```

Requires Node `^22.19.0 || >=24` and DSH `>=0.2.0-rc.2 <0.3.0`.

## 30-second demo

1. Use DSH normally for a few turns.
2. In any session, type `/readme-zh`.
3. You get a compact, read-only report; use `/readme-zh --json` for machine-readable output.

```text
[readme-zh] 0/0 README(s) lack a Chinese variant
  no README file events observed
```

## What it reads

Session event metadata only: event types, tool names, token counts, and route names. Credential-looking values are redacted before display. No file contents or prompts are read, stored, or transmitted.

## License

MIT — SSHOOTING.
