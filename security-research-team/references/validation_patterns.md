# Validation Patterns for Security Research

## Table of Contents
1. Common Aggregator Traps
2. Source Hierarchy
3. Correction Protocol
4. Confidence Rating System

---

## 1. Common Aggregator Traps

These are patterns we've seen where stats get distorted as they pass through the blog ecosystem:

### The Telephone Game
A primary source (e.g., IBM Cost of a Data Breach) publishes a number. A blog post rounds it or combines it with another stat. A second blog cites the first blog. By the third hop, the number is wrong and untraceable.

**Example from practice:** "Practical DevSecOps" blog cited $5.72M as AI breach cost. Traced back to IBM, the actual figure was $4.44M.

### Year Drift
A stat from 2024 gets cited in a 2025 article without the year, making it appear current.

### Survey Conflation
Two different surveys measure similar things with different methodologies. An aggregator combines them.

**Example from practice:** "92% concerned about AI agents" was corrected to 76% — the original Darktrace 2026 report had the lower figure.
### Source Reattribution
A stat gets attributed to the wrong company. Especially common when a vendor report cites another vendor's data.

**Example from practice:** Agent visibility stats were attributed to "Agat Software" but actually came from a Gravitee survey of 919 respondents.

## 2. Source Hierarchy

When evaluating a data point, prefer sources in this order:

1. **Primary report with methodology** (IBM Cost of a Data Breach, CrowdStrike Global Threat Report)
2. **Press releases from the research org** (HackerOne annual report press release)
3. **Reputable tech journalism with direct quotes** (Dark Reading, BleepingComputer, The Record)
4. **Vendor blogs with cited sources** (Wiz Research, Cisco Talos)
5. **Aggregator blogs** (Practical DevSecOps, SQ Magazine, misc. Medium posts) — NEVER use as primary source

## 3. Correction Protocol

When a stat doesn't check out:
1. **Try to find the correct number** from the actual primary source
2. **If you can find it:** Replace the stat, note the correction in the Validation Summary
3. **If the primary source is paywalled/inaccessible:** Mark as ⚠️ and recommend manual verification
4. **If no primary source exists:** Mark as ❌ and find an alternative verified stat

## 4. Confidence Rating System

| Rating | Meaning | Use in slides? |
|--------|---------|----------------|
| ✅ Verified | Traced to credible primary source, number matches | Yes |
| ⚠️ Verify directly | Source exists but couldn't be accessed | Yes, with caveat in notes |
| ❌ Unverified | No primary source found | No — find alternative |