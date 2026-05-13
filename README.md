# Tennis Journey

A personal performance system for structured tennis development — built around weekly AI coaching reflections, persistent memory, and honest pattern tracking.

## What This Is

This project is Greg Hermo's tennis performance OS. It exists because raw practice without structured reflection doesn't compound. Questions reveal priorities more honestly than answers do — so the system extracts what was actually asked week-over-week, feeds it to a coaching agent with a direct brief, and saves the output as dated files that future sessions can challenge.

The system is not here to affirm. It's here to notice patterns, surface what's being avoided, and hold open threads accountable over time.

## Architecture

```
tennis-journey/
├── CLAUDE.md                    # Full persistent context — read every session
├── docs/
│   ├── six-weeks-to-peak-tennis-tournament-playbook.md
│   └── the-competitive-tennis-players-sleep.md
└── reflections/                 # Weekly coaching outputs (dated .md files)
```

**CLAUDE.md is the source of truth.** It contains Greg's full player profile, mental cue system, tournament record, training structure, scouting database, and the coaching philosophy that governs how reflections should be written. Read it before any session.

## Reflection System Logic

1. **Extract** — A script reads Claude Code session logs (JSONL) from `~/.claude/projects/` and pulls Greg's prompts from the past two weeks. What was asked, not what was answered.

2. **Coach** — The `/reflect` command feeds the extracted prompts to Claude with a coaching brief that challenges, not summarizes. It references the six open developmental threads, looks for avoidance, and cites specific language as evidence.

3. **Persist** — Reflections are saved to `reflections/YYYY-MM-DD.md` and committed to git. Future reflections explicitly reference prior ones. Patterns become harder to ignore when they're documented.

## Active Developmental Threads

These are tracked in every reflection. Not resolved until the behavior is automated:

1. **The underdog switch** — Greg plays best when hunting, not protecting. Building internally triggered intensity when favored is the frontier.
2. **Pag pipigil (second layer)** — The first layer (withholding the swing) is largely resolved. Hedging on the outcome *during* the swing remains.
3. **Net approach discipline** — Coming forward on neutral balls is the recurring error. "Earned opening" framing is established but needs pressure-testing.
4. **Bounce-Hit as a starting cue** — Must be active from point one, not deployed as a rescue cue.
5. **Self-generated focus when favored** — No formal cue assigned yet. Open item.
6. **Closed-stance forehand/backhand corrections** — Recent Coach Jim corrections (April 2026), not yet automated.

## Player Context

- **Greg Hermo**, 38, Laguna, Philippines
- Club: MAGTEC (Makiling Tennis Club)
- Classification: Lower B1 → targeting A-level by mid-2026
- Competing in: B1 Doubles, B2 Doubles, B2 Singles
- Primary coach: Coach Jim (Monday 5:30am)
- Current tournament: Mason's Cup, May 16 – June 6, 2026

**Recent results:** Match Point Invitational 2026 — B2 Singles Champion, B2 Doubles Champion (with Cris Rellona).

## Coaching Philosophy

Mental performance is the primary lever. Physical capability already exceeds match output. The gap closes through cues, rituals, and identity work — not more technical drilling.

> "Boring beats spectacular." — Controlled, high-percentage tennis is the weapon. Rally mode until a genuine opening.

The Self 1 / Self 2 framework (Gallwey, *The Inner Game of Tennis*) is the mental model. Self 1 gets a legitimate job (tactical observation, opponent reading) so it stops micromanaging mechanics.

## Key Docs

| File | Purpose |
|------|---------|
| `docs/six-weeks-to-peak-tennis-tournament-playbook.md` | Mason's Cup periodization, drills, KB weights, taper protocol |
| `docs/the-competitive-tennis-players-sleep.md` | Full sleep optimization protocol with supplement stack |

---

*Started May 2026. Built in Claude Code.*
