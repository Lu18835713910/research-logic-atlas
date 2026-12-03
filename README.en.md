<div align="center">

<img src="assets/logo.svg" alt="RLA wordmark" width="92">

# Research Logic Atlas

**Scientific Knowledge + Technological Evolution**

**Two Networks. One Integrated Research Atlas.**

Trace how scientific understanding evolves alongside technological progress.

An agent-assisted research skill for distilling paper logic and connecting evidence across publications.

**[Download v1.0.0](https://github.com/Lu18835713910/research-logic-atlas/releases/download/v1.0.0/research-logic-atlas-1.0.0_Skill.zip) · [Release](https://github.com/Lu18835713910/research-logic-atlas/releases/tag/v1.0.0) · [简体中文](README.md) · [Install](INSTALL.md)**

</div>

<a href="assets/spatial-en-dark.webp"><img src="assets/spatial-en-dark.webp" alt="Spatial omics: integrated scientific and technology networks, English dark mode" width="100%"></a>

*Actual spatial-omics case: 67 nodes, 191 relations and 51 source records from a historical research atlas, displayed with the v1.0.0 renderer. The research coverage is partial; this is not a certified systematic review. [Provenance and limits](assets/SPATIAL_DEMO_PROVENANCE.md). Click any image to enlarge.*

## Why Research Logic Atlas?

Reading a paper is more than collecting its conclusions. Understanding a field means tracing the questions that motivated each study, the methods that made it possible, the observations that changed scientific understanding, and the uncertainties that lead to the next question.

RLA helps an AI agent organize paper reading, cross-paper research and exploration into a source-linked, evolving knowledge network that can be revisited, challenged and updated as evidence changes.

## Two networks, two ways to explore research

| Capability | What it helps you do |
| --- | --- |
| Scientific knowledge network | Trace questions, methods, findings, competing explanations and evidence boundaries. |
| Technology evolution network | Explore the history, capabilities, applicability and limitations of enabling technologies. |
| Integrated networks | Browse both networks separately or together to understand how scientific and technological developments relate. |
| Research direction exploration | Identify candidate research questions from knowledge gaps; assess prior work, significance, feasibility and validation needs. |
| Technology application analysis | Start from a technology you provide and examine plausible research applications, added value, fit and alternatives. |

### From knowledge to questions, from technology to applications

<table>
<tr>
<td align="center" width="50%"><a href="assets/spatial-research-direction.webp"><img src="assets/spatial-research-direction.webp" alt="Research direction: sampling design and uncertainty (Chinese)" width="100%"></a><br><strong>Research direction: sampling design and uncertainty (Chinese)</strong></td>
<td align="center" width="50%"><a href="assets/spatial-technology-application.webp"><img src="assets/spatial-technology-application.webp" alt="Candidate application: cortical layer boundary fidelity in virtual sections (Chinese)" width="100%"></a><br><strong>Candidate application: cortical layer boundary fidelity in virtual sections (Chinese)</strong></td>
</tr>
</table>

These are actual detail views of two historical candidate nodes in the spatial-omics atlas, not validated discoveries or newly executed independent recommendation tests. Both exploration workflows require evidence, prior-work checks, applicability and validation. Sometimes the right outcome is to reject a direction or keep it as an unverified hypothesis.

## A map you can actually explore

<table>
<tr>
<td align="center" width="50%"><a href="assets/spatial-zh-dark.webp"><img src="assets/spatial-zh-dark.webp" alt="简体中文 · Dark" width="100%"></a><br><strong>简体中文 · Dark</strong></td>
<td align="center" width="50%"><a href="assets/spatial-en-light.webp"><img src="assets/spatial-en-light.webp" alt="English · Light" width="100%"></a><br><strong>English · Light</strong></td>
</tr>
</table>

<table>
<tr>
<td align="center" width="50%"><a href="assets/spatial-zh-light.webp"><img src="assets/spatial-zh-light.webp" alt="简体中文 · Light" width="100%"></a><br><strong>简体中文 · Light</strong></td>
<td align="center" width="50%"><a href="assets/spatial-en-dark.webp"><img src="assets/spatial-en-dark.webp" alt="English · Dark" width="100%"></a><br><strong>English · Dark</strong></td>
</tr>
</table>

The same spatial-omics topic supports Chinese/English and light/dark modes, science/technology/integrated views, a timeline, branch navigation, search, zoom and adjustable navigation and reading panels. Route previews focus without changing the active filter; numbered labels at low zoom remain selectable for full details.

Map position and visual proximity are navigation aids, not quantitative measures of causality or evidence strength. Bilingual field coverage is not a guarantee of translation accuracy.

## Additional research capabilities

| Capability | What it helps you do |
| --- | --- |
| Paper logic distillation | Reconstruct questions, methods, controls, findings and evidence boundaries. |
| Cross-paper evidence networks | Connect the development of a field, important research branches, competing explanations and relevant evidence. |
| Incremental research | Add sources, revisit branches, trace affected knowledge and recommendations, and retain change history. |
| Offline knowledge map | Browse, search, filter, inspect sources and import/export knowledge JSON in standalone HTML. |

## Research at the depth you need

| Mode | Intended use |
| --- | --- |
| Quick | Understand the core question and decisive evidence with a narrower scope. |
| Balanced | Explore major branches, competing explanations and evidence boundaries. |
| Full | Investigate important gaps and counterevidence, with further retrieval and coverage checks when warranted. |

RLA adapts its research guidance to available reviews and primary research. All three modes share the same accuracy requirements. Depth and time range can be chosen independently. Research may remain partial when access, time or evidence is insufficient; Full does not guarantee exhaustive retrieval.

## Getting started

1. Obtain the [Skill ZIP](https://github.com/Lu18835713910/research-logic-atlas/releases/download/v1.0.0/research-logic-atlas-1.0.0_Skill.zip) from [v1.0.0 Releases](https://github.com/Lu18835713910/research-logic-atlas/releases/tag/v1.0.0). Extract it to a new directory without overwriting an existing installation.
2. In a compatible agent, select the local `research-logic-atlas` skill if supported. Otherwise ask the agent to read `research-logic-atlas/SKILL.md` and its required references.
3. Provide a paper, a scientific question, a research goal, an existing knowledge JSON, or a technology. State the desired scope and depth and whether external retrieval is permitted.
4. Ask the agent to return a source-linked knowledge JSON and a validated offline HTML map. Open the HTML in a modern browser.
5. Keep the JSON and evidence records for future updates.

Example request:

> Use Research Logic Atlas to investigate [research question]. Use Balanced depth, include important original studies and current developments, preserve conflicting evidence and explicit access limits, and create bilingual scientific and technology networks, knowledge JSON and an offline map. Distinguish established findings from interpretations and hypotheses; record actual coverage and remaining gaps, and explore research directions supported by the evidence.

The core Python CLI requires Python 3.10+ and the standard library. From the extracted parent directory:

```bash
python research-logic-atlas/scripts/atlas_v1.py -h
```

Use the installed version's documented `build`, `validate`, `render`, `path`, `impact` and `update` commands as appropriate. For formal bilingual outputs, run the documented delivery check before rendering.

The generated map does not need a live AI service to browse locally. Retrieval, scientific interpretation and research recommendations are performed by the host agent using its available tools; the map itself does not search scholarly databases or run an AI model.

## Evidence and limitations

- A DOI or source link establishes a route to a publication; it does not independently validate a scientific claim.
- Results depend on the host agent, retrieval access, available primary material and research judgment.
- Navigation links, reported observations, interpretations and candidate hypotheses must not be confused.
- Automatic skill discovery varies by host. Use the explicit local Skill entry when discovery is unavailable.
- RLA is a research aid, not a systematic-review certification system or a replacement for expert verification. No universal accuracy, completeness or cost-saving guarantee is made.
- V1 release suitability is accepted with documented limits; scientific coverage remains partial. See [known limitations](KNOWN_LIMITATIONS.md).

## License and attribution

Source-available for personal non-commercial use under [Research Logic Atlas Personal Non-Commercial Use License v1.0](LICENSE); not OSI open source. Third-party papers and datasets retain their own rights; see [third-party notices](THIRD_PARTY_NOTICES.md). RLA is independent and not affiliated with or endorsed by Apple.

[Download Skill ZIP](https://github.com/Lu18835713910/research-logic-atlas/releases/download/v1.0.0/research-logic-atlas-1.0.0_Skill.zip) · [Install](INSTALL.md) · [Release notes](RELEASE_NOTES.md) · [Changelog](CHANGELOG.md) · [简体中文](README.md)
