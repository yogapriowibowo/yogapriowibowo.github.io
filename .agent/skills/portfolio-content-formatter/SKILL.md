---
name: portfolio-content-formatter
description: Format and generate game development portfolio case study pages matching the exact layout, section hierarchy, and engineering tone of the Kuliner Nusantara portfolio template. Use when creating or updating portfolio project entries.
---

# Portfolio Case Study Formatter

When the user provides raw project notes, documentation, or asks to create a new portfolio page, structure and refine the content strictly following the blueprint below.

## 1. Content & Tone Guidelines
- **Language:** Professional, natural English (polish grammatical errors from raw notes while preserving exact technical terms, SDK names, and class/method identifiers).
- **Tone:** Engineering-focused, concise, and impact-driven. Highlight architectural decisions, problem-solving on legacy/template codebases, and measurable optimization.
- **Formatting:** Use clean semantic structure matching the existing portfolio React/web components (do not invent new layout sections unless requested).

## 2. Page Structure Blueprint

Follow this exact top-to-bottom hierarchy:

### A. Header & Hero Media
- **Project Title:** `[Game / Project Title]`
- **Subtitle:** `[Studio Name] - [Role]` (e.g., `Komoverse - Game Developer`)
- **Hero Showcase:** Placeholder or asset path for the main composite screenshot (`[image_<project>_1: Home Page, Gameplay, Key Features]`).

### B. Game Overview & Metadata
- **Game Overview:** 1 concise paragraph summarizing the genre, origin (e.g., original IP, reskin, or template extension), core objective, and monetization/business model.
- **Project Metadata Grid:**
  - **Role:** `[e.g., Game Developer]`
  - **Studio:** `[e.g., Komoverse]`
  - **Time On Project:** `[Month Year - Month Year]`
  - **Platform:** `[e.g., Android / iOS / PC]`
  - **Team:** `[e.g., Game Developer / Solo / Cross-functional]`
  - **Focus:** `[3–4 core technical focus areas]`
- **Store / External CTA:** `[Button: Google Play / Demo Link]` (omit if unreleased/internal).

### C. Responsibilities
- Bullet list of 4–6 action-oriented engineering deliverables (start each bullet with a strong verb: *Implemented*, *Integrated*, *Architected*, *Optimized*).

### D. Feature & Technical Breakdown Sections (`>>`)
Create one modular block per major feature, system, or SDK integration. Use the following order of sub-elements inside each block:

1. **Section Heading (`>> [Feature or System Name]`):**
   - Optional feature screenshot/GIF placeholder (`[image_<project>_<index>]`).
   - **Context & Value:** 1–3 short paragraphs explaining what the feature does, the engineering challenge (e.g., extending legacy template code without breaking core loops), and its gameplay or business impact.
2. **Technology (`> Technology`):**
   - Comma-separated list or badges of specific tools, SDKs, and APIs used for this module (e.g., `Cloudflare, Addressables, UnityWebRequest`).
3. **Technical Implementation (`> Technical`) *(Include for complex engineering systems)*:**
   - Step-by-step or bulleted architectural explanation covering:
     - Data pipeline / configuration (e.g., Google Sheets/Spreadsheet → ScriptableObject config, Editor tools).
     - Asset & memory optimization (e.g., Addressables bundles, remote hosting, progressive/threshold-based downloading).
     - Runtime logic & safeguards (e.g., local cache verification, configurable thresholds, clean decoupling).

## 3. Execution Rules
- **Preserve Specifics:** Never generalize technical tools into vague terms (keep `LevelPlay`, `Firebase Analytics`, `Addressables`, `UnityWebRequest`, `ScriptableObject`, etc. explicit).
- **Check Existing Components:** Before writing code, inspect the existing `kuliner-nusantara` portfolio page component in the repository so the generated JSX/TSX, JSON data, or Markdown matches the exact props, CSS classes, and image naming conventions already in use.