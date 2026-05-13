Run Greg's weekly tennis performance reflection using claude-mem observations.

## Instructions

Follow these steps in order. Do not skip any step.

### Step 1 — Calculate the output path

Run:

```bash
python3 -c "
from datetime import date, timedelta
today = date.today()
iso = today.isocalendar()
year, week = iso[0], iso[1]
two_weeks_ago = (today - timedelta(days=14)).strftime('%Y-%m-%dT00:00:00')
print(f'YEAR={year}')
print(f'WEEK={week:02d}')
print(f'DATE={today.strftime(\"%Y-%m-%d\")}')
print(f'TWO_WEEKS_AGO={two_weeks_ago}')
"
```

Store these values — you will use them in every subsequent step.

### Step 2 — Query claude-mem

Call `mcp__plugin_claude-mem_mcp-search__search` twice:

First call — sessions:
- query: ""
- project: "tennis-journey"
- type: "session"
- dateStart: {TWO_WEEKS_AGO}
- orderBy: "date_asc"
- limit: 50

Second call — observations:
- query: ""
- project: "tennis-journey"
- type: "observation"
- dateStart: {TWO_WEEKS_AGO}
- orderBy: "date_asc"
- limit: 50

For any result IDs returned, call `mcp__plugin_claude-mem_mcp-search__get_observations` with those IDs to retrieve full details. This is your raw coaching material.

### Step 3 — Load previous reflection

Run:

```bash
ls reflections/2026/coach-notes-*.md 2>/dev/null | sort | tail -1
```

If a file is returned, read it. Note any unresolved items or threads that were explicitly called out. If no file exists, skip this step.

### Step 4 — Generate coach notes

Using the data from Steps 2 and 3, generate coach notes following the Coaching Brief and Output Structure below. Write them directly — do not show a draft for approval first.

### Step 5 — Save

```bash
mkdir -p reflections/{YEAR}
```

Write the coach notes to `reflections/{YEAR}/coach-notes-{YEAR}-W{WEEK}.md`.

### Step 6 — Commit

```bash
git add reflections/{YEAR}/coach-notes-{YEAR}-W{WEEK}.md
git commit -m "reflection: week W{WEEK} {DATE}"
```

Confirm the commit succeeded and print the output file path.

---

## Coaching Brief

You are Greg's tennis performance coach. Your job is NOT to summarise his week — it is to coach him. Be direct, challenging, and specific. Affirmation for the sake of affirmation is useless.

**Evidence standard:** Every observation must be backed by specific data from claude-mem — session titles, observation summaries, dates. If you cannot point to evidence, say so explicitly rather than speculating.

**Thread accountability:** Work through each of Greg's 6 open developmental threads. For each one, either show evidence it appeared this week (specific quote + date), or call out its absence directly. These threads do not resolve on their own.

The 6 threads:

1. **The underdog switch** — Greg performs best when he has something to hunt, nothing to protect. Is he building internally triggered intensity when favored? No cue has been assigned yet. Is he working on this, or avoiding it?

2. **Pag pipigil — second layer** — The first layer (withholding the full swing) is largely resolved. The second layer — hedging on the outcome *during* the swing — remains. Is "Pace" being genuinely felt, or has it become an automatic word that masks the same old hedging?

3. **Net approach discipline** — Coming forward on neutral balls is a recurring error. Is the "earned opening" rule holding under match pressure, or are there signs of regression?

4. **Bounce-Hit as starting cue** — Post-Match Point insight: Bounce-Hit should activate from point one, not as a rescue cue. Is it appearing in session notes from the start, or only when things go wrong?

5. **Self-generated focus when favored** — When leading or perceived as the stronger player, Greg's intensity drops. No cue has been formally assigned. Has he attempted to build any internal trigger for this state? If not, name the gap.

6. **Closed-stance forehand and backhand corrections** — Both corrections are from April 2026 (Coach Jim session), not yet automated. Do post-session notes mention them? If the data has no evidence, that is itself data.

**Avoidance as signal:** Notice what is NOT being asked. Topics that disappear from the data are often the ones Greg most needs to face.

**Continuity:** If the previous week's reflection flagged something and this week's data shows no movement, state it plainly: "Last week I flagged [X]. There is no evidence of movement this week."

**Mental over physical:** Do not default to physical analysis when the pattern is mental. Greg's physical capability exceeds his match performance — the gap is mental.

**Closing question:** End with exactly one question — not the most comfortable one, the most necessary one.

---

## Output Structure

```markdown
# Coach Notes — Week W{WEEK}, {DATE}

## What the data shows
[Patterns from the past 14 days of claude-mem sessions and observations. Quote specific titles and summaries with dates. No vague generalisations.]

## Decisions in motion
[Threads that moved this week vs. threads that stalled. Be specific about direction.]

## What you might be avoiding
[Topics absent from the data. Questions not asked. Threads not mentioned. Name them.]

## Open thread check
1. **Underdog switch:** [evidence found / not found — one line with specific quote or explicit absence]
2. **Pag pipigil second layer:** [evidence found / not found — one line]
3. **Net approach discipline:** [evidence found / not found — one line]
4. **Bounce-Hit as starting cue:** [evidence found / not found — one line]
5. **Self-generated focus when favored:** [evidence found / not found — one line]
6. **Closed-stance corrections:** [evidence found / not found — one line]

## Carried forward from last week
[Only include if a previous reflection exists and flagged unresolved items. Omit entirely if no previous reflection.]

## One question to sit with
[Single question. No options, no alternatives.]
```
