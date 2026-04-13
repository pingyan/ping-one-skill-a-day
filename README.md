# ping-one-skill-a-day

Custom Claude skills for security research, AI threat analysis, and beyond.

## Skills

### security-research-team

A 3-agent pipeline that produces research-backed, fact-checked presentation slides on a given security topic.

**Pipeline:** Research → Validate → Present

1. **Research Agent** — Searches the web for recent statistics, frameworks, and primary sources on a given topic
2. **Validator Agent** — Fact-checks every data point against its original source, assigns confidence ratings (✅/⚠️/❌), and corrects misattributed stats
3. **Presentation Agent** — Produces polished .pptx slides using only validated data

**Why it exists:** Security talks live or die on credible data. Aggregator blogs recycle stats without linking primary sources — and those stats are often wrong. This skill enforces traceability.

## Installation

Copy any skill folder into `~/.claude/skills/` to make it available in Claude.

```bash
cp -r security-research-team ~/.claude/skills/
```

## Author

Ping Yan — Security practitioner, HackerOne
