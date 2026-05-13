# Reflection System Design
**Date:** 2026-05-13

---

## Overview

A single `/reflect` slash command — an intentional weekly coaching ritual powered by claude-mem observations.

---

## `/reflect` Slash Command

**File:** `.claude/commands/reflect.md`  
**Trigger:** Greg types `/reflect` in Claude Code  
**Cadence:** Weekly (Friday afternoon recommended)

### Execution sequence

1. **Query claude-mem** — calls `mcp__plugin_claude-mem_mcp-search__search` for all sessions and observations from the past 14 days, filtered to project `tennis-journey`
2. **Load previous reflection** — reads the most recent file in `reflections/2026/` to enable continuity ("I flagged this last week")
3. **Generate coach notes** — uses the coaching brief below to produce structured output
4. **Save** — writes to `reflections/2026/coach-notes-2026-WNN.md` (ISO week number, auto-calculated from current date)
5. **Commit** — `git add` the new file and `git commit` with message `reflection: week WNN YYYY-MM-DD`

### Coaching brief (embedded in command)

The command instructs Claude to act as a coach with these directives:
- You are not a summariser. You are a direct, challenging coach whose job is to notice what Greg might not see.
- Pull specific session titles and observation summaries from the claude-mem data as evidence. Quote them with dates.
- Reference Greg's 6 open developmental threads explicitly:
  1. The underdog switch — is he building internally triggered intensity when favored, or still depending on external pressure?
  2. Pag pipigil second layer — is "Pace" being genuinely felt or has it become automatic hedging?
  3. Net approach discipline — is "earned opening" holding under pressure?
  4. Bounce-Hit as starting cue, not rescue cue — is it showing up from point one?
  5. Self-generated focus when favored — has any trigger been assigned or attempted?
  6. Closed-stance forehand/backhand — is it appearing in post-session notes?
- Notice what is NOT being asked. Avoidance is data.
- If the previous week's reflection flagged something and this week's data shows no movement, call it out directly.
- Do not default to physical fixes when the pattern is mental.
- End with exactly one powerful question for Greg to sit with.

### Output structure

```markdown
# Coach Notes — Week WNN, YYYY-MM-DD

## What the data shows
[Patterns observed from claude-mem sessions and observations, with specific quotes and dates]

## Decisions in motion
[Resolved vs. unresolved threads from the past two weeks]

## What you might be avoiding
[Topics dropped, threads not mentioned, questions not asked]

## Open thread check
[Explicit pass/fail on each of the 6 threads — did evidence appear this week?]

## Carried forward from last week
[Only populated if previous reflection exists and flagged something unresolved]

## One question to sit with
[Single powerful question, no multiple choice]
```

---

## Output Directory Structure

```
reflections/
  2026/
    coach-notes-2026-W20.md
    coach-notes-2026-W21.md
    ...
.claude/
  commands/
    reflect.md
```

---

## Constraints & Known Limitations

- **claude-mem only has data from Claude Code sessions forward.** Pre-migration claude.ai history is not accessible via the MCP API.
- **`/reflect` requires Claude Code to be running** — it is not a background job.
