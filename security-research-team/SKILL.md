---
name: security-research-team
description: >
  Deep-dive security research with validated data and slide generation. Given a specific
  AI security or cybersecurity topic, this skill runs a 3-agent pipeline: (1) a research
  agent that searches the web for recent statistics, frameworks, and primary sources,
  (2) a validator agent that fact-checks every data point against its original source,
  and (3) a presentation agent that produces polished .pptx slides with the validated findings.

  MANDATORY TRIGGERS: Use this skill whenever the user asks to research a security topic
  and produce slides or a briefing, asks for "threat research", "security deep dive",
  "research and validate", or wants a data-backed presentation on any cybersecurity or
  AI security subject. Also trigger when the user mentions wanting validated/fact-checked
  security statistics, or asks to "run the research team" or "research agent".
---

# Security Research Team

A 3-agent pipeline that produces research-backed, fact-checked presentation slides on a given security topic.

## Why this skill exists

Security talks live or die on credible data. The internet is full of aggregator blogs that recycle stats without linking primary sources — and those stats are often wrong. This skill enforces a research → validate → present pipeline so every number on a slide can be traced to its origin.

## The Pipeline

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  1. RESEARCH │ ──► │  2. VALIDATE │ ──► │  3. PRESENT  │
│              │     │              │     │              │
│  Web search  │     │  Trace each  │     │  Build .pptx │
│  for recent  │     │  stat to its │     │  slides with │
│  data, stats │     │  primary src │     │  validated   │
│  & frameworks│     │  and correct │     │  data points │
└─────────────┘     └─────────────┘     └─────────────┘
```

## How to run this skill

### Step 0: Understand the request

Extract from the user's message:
- **Topic**: The specific security subject (e.g., "prompt injection trends", "agentic AI threats", "supply chain attacks on ML pipelines")
- **Audience**: Who will see the slides (default: technical practitioners)
- **Slide count**: How many slides to produce (default: 3–5)
- **Existing deck**: Whether to append to an existing .pptx or create standalone slides
### Step 1: Research Agent

Spawn a subagent (or do inline if subagents aren't available) with this task:

**Goal:** Produce a structured research report on `[TOPIC]` with recent (last 12–18 months) data points, statistics, frameworks, and primary source URLs.

**Instructions for the research agent:**

1. Use WebSearch to find recent reports, threat intelligence publications, and academic papers on the topic. Prioritize:
   - Industry threat reports (IBM X-Force, CrowdStrike, Mandiant, HiddenLayer, etc.)
   - Standards bodies (OWASP, MITRE ATLAS, NIST)
   - Academic research (arXiv, IEEE, ACM)
   - Bug bounty / vulnerability platforms (HackerOne, Bugcrowd)
   - Vendor research with disclosed methodology (surveys with sample sizes)

2. For each data point found, record:
   - The statistic or finding
   - The claimed source
   - The URL where you found it
   - Whether this is a primary source or an aggregator/blog

3. Structure the output as a markdown report with sections:
   - **Headline Numbers**: 6–10 high-impact statistics with sources
   - **Frameworks & Standards**: Relevant taxonomies or classification systems
   - **Key Findings**: Detailed findings organized by sub-topic
   - **Source Index**: Numbered list of all sources with URLs

4. Flag any stat where you could only find it cited by aggregator blogs (not the original report). These are high-priority targets for the validator.

Save the report to: `[workspace]/research_report_draft.md`
### Step 2: Validator Agent

Spawn a second subagent with the research report as input.

**Goal:** Fact-check every quantitative claim in the research report against its primary source. Produce a corrected report with confidence ratings.

**Instructions for the validator agent:**

1. Read the research report from Step 1.

2. For each data point:
   - Follow the cited URL to verify the number matches
   - If the URL is an aggregator (blog post, news article), trace backward to find the original report
   - If the original source gives a different number, **correct it** and note the discrepancy
   - Assign a confidence rating:
     - ✅ **Verified** — Number matches a credible primary source
     - ⚠️ **Verify directly** — Source exists but couldn't be accessed (paywalled, network restricted); recommend manual confirmation
     - ❌ **Unverified** — Could not trace to any primary source; do not use in slides

3. Common traps to watch for:
   - Aggregator blogs that cite each other in circles (look for the original report)
   - Stats that combine or round numbers from multiple sources
   - Year mismatches (e.g., citing a 2024 stat as "2025")
   - Survey stats without sample size or methodology

4. Produce a corrected report with:
   - A **Validation Summary** at the top listing all corrections
   - Each data point annotated with its confidence rating
   - Unverified stats replaced with verified alternatives where possible

Save to: `[workspace]/research_report_validated.md`
### Step 3: Presentation Agent

Build slides using the validated report. There are two paths depending on whether the user has an existing deck.

#### Path A: Adding to an existing deck

If the user has an existing `build_deck.js` or `.pptx`:
1. Read the existing deck script to understand the color palette, helper functions, and slide style
2. Insert new slides at the appropriate location in the script
3. Use the same design language (colors, fonts, card layouts, section dividers)

#### Path B: Standalone slides

If creating from scratch, use the deck template at `scripts/build_deck_template.js`:
1. Copy the template to the workspace
2. Customize the slide content with validated research data
3. Build using: `NODE_PATH=/usr/local/lib/node_modules_global/lib/node_modules node build_deck.js`

#### Slide Design Principles

These come from trial and error building research-backed decks:

- **Stats slides** (dark background): Use a 2×3 or 3×2 grid of cards. Each card has one big number (36pt+), a short label below it (12pt), and a colored accent bar at the top. Include a footer bar with 2–3 additional stats for depth.

- **Framework/taxonomy slides** (light background): Use stacked horizontal bars, one per layer/category. Left side shows the category name and key threats. Right side shows a supporting data point in italic. Include a callout card at the bottom with the key insight.

- **Analysis slides** (light background): Two-column layout. Left column for "the problem" with bold stats. Right column for "the solution" or "prerequisites" as a numbered list. This creates visual tension that drives a narrative.

- **General rules**:
  - Every number on a slide must come from the validated report (✅ or ⚠️ only — never ❌)
  - Include source attribution in speaker notes, not on the slide face
  - Add speaker notes with talking points and source citations for each slide
  - Test that titles fit on one line (reduce font size or widen the text box if they wrap)
### Step 4: Visual QA

After building the deck:
1. Convert to PDF using LibreOffice: `python [pptx-skill-path]/scripts/office/soffice.py --headless --convert-to pdf [output.pptx]`
2. Convert relevant pages to images: `pdftoppm -jpeg -r 150 -f [start] -l [end] [pdf] slide-qa`
3. Read each image and check for:
   - Text overflow or wrapping issues
   - Overlapping elements
   - Low-contrast text
   - Elements too close to slide edges
4. Fix any issues found and rebuild

### Output

Deliver to the user:
1. **Validated research report** (.md) — the fact-checked report with all sources
2. **Presentation deck** (.pptx) — polished slides with research-backed content
3. Brief summary of what was found, any corrections made during validation, and which stats couldn't be verified

## Reference: Color Palette

The default palette used in Ping's deck (override if the user has their own):

```javascript
const C = {
  navy:      "1A1F36",   // dark backgrounds
  darkSlate: "242940",   // dark cards
  teal:      "0891B2",   // primary accent
  mint:      "06D6A0",   // secondary accent
  amber:     "F59E0B",   // warning / highlight
  white:     "FFFFFF",
  offWhite:  "F0F2F8",   // light backgrounds
  lightGray: "B0B8C9",   // secondary text (dark bg)
  midGray:   "6B7394",   // tertiary text
  darkText:  "1E293B",   // primary text (light bg)
  cardBg:    "ECEEF5",   // card backgrounds
};
```

## Reference: pptxgenjs Setup

pptxgenjs is pre-installed at `/usr/local/lib/node_modules_global/lib/node_modules/pptxgenjs`. Always run deck scripts with:

```bash
NODE_PATH=/usr/local/lib/node_modules_global/lib/node_modules node build_deck.js
```

## Troubleshooting

- **npm install 403**: Don't install pptxgenjs via npm — use the pre-installed copy via NODE_PATH
- **LibreOffice not found**: The soffice.py wrapper is in the pptx skill at `mnt/.claude/skills/pptx/scripts/office/soffice.py`
- **Title wraps to two lines**: Reduce fontSize by 2–4pt or widen the text box. Always QA visually after building.
- **Aggregator stat can't be traced**: Replace it with a verified alternative. Never put an ❌ stat on a slide.