<p align="center"><img src="assets/logo.svg" alt="Research Logic Atlas mascot" width="92"></p>

<h1 align="center">Research Logic Atlas</h1>
<p align="center"><strong>Read the logic. Connect the evidence. Explore the next question.</strong></p>
<p align="center">An agent-assisted research skill for turning papers and research questions into reusable scientific knowledge maps.</p>
<p align="center"><a href="README.zh-CN.md">简体中文</a></p>

![Integrated scientific and technological knowledge map](assets/atlas-dark.png)

## Scientific knowledge + technological evolution

Explore both networks together to follow how technical progress changes scientific understanding.

## Why Research Logic Atlas?

Reading a paper is more than collecting its conclusions. Understanding a field means tracing the questions that motivated each study, the methods that made it possible, the observations that changed scientific understanding, and the uncertainties that lead to the next question.

Research Logic Atlas (RLA) helps an AI agent organize this process into a source-linked, evolving knowledge network. Instead of treating literature reviews as disposable answers, it provides a structured research workspace that can be revisited, challenged and updated as evidence changes.

## What can you do with RLA?

| Capability | What it helps you do |
| --- | --- |
| Paper logic distillation | Reconstruct a paper's scientific questions, methods, findings, controls and evidence boundaries. |
| Cross-paper research atlas | Trace the development of a research field, compare competing explanations and connect relevant evidence. |
| Science and technology networks | Explore scientific understanding and enabling technologies separately or in an integrated view. |
| Research exploration | Identify candidate research questions from a knowledge network, or investigate possible uses of a technology you provide. Check prior work, fit, alternatives and validation needs. |
| Incremental research | Add new sources, revisit local branches, trace affected knowledge and recommendations, and retain change history. |
| Offline knowledge map | Browse, search, filter, inspect evidence and import/export structured knowledge in a standalone HTML interface. |

## A map you can actually explore

![English light-mode map](assets/atlas-light.png)

The Atlas Maps interface supports a timeline, research branches, source-linked nodes, science/technology/integrated views, search and zoom, adjustable navigation and reading panels, and Chinese/English and light/dark modes. Route previews help you focus without changing the active filter. Numbered labels at low zoom keep dense areas readable; select a node to read its full content.

![Expanded evidence reading panel](assets/atlas-reading.png)

Map position and visual proximity are navigation aids, not quantitative measures of causality or evidence strength. Bilingual field coverage is not a guarantee of translation accuracy.

## Research at the depth you need

| Mode | Intended use |
| --- | --- |
| Quick | Understand the core question and decisive evidence with a narrower scope. |
| Balanced | Explore major branches, competing explanations and evidence boundaries. |
| Full | Investigate important gaps and counterevidence, with further retrieval and coverage checks when warranted. |

RLA adapts its research guidance to the availability and coverage of reviews and primary research. All three modes share the same accuracy requirements. Depth and time range can be chosen independently. Research may remain partial when access, time or evidence is insufficient; Full does not guarantee exhaustive retrieval.

## Getting started

1. Obtain the Skill ZIP from [v1.0.0 Releases](https://github.com/Lu18835713910/research-logic-atlas/releases/tag/v1.0.0). Extract it to a new directory without overwriting an existing installation.
2. In a compatible agent, select the local `research-logic-atlas` skill if supported. Otherwise ask the agent to read `research-logic-atlas/SKILL.md` and follow its referenced instructions.
3. Provide a paper, a scientific question, a research goal, an existing knowledge JSON, or a technology to investigate. State the desired scope and depth, and whether external retrieval is permitted.
4. Ask the agent to return a source-linked knowledge JSON and a validated offline HTML map. Open the HTML in a modern browser.
5. Keep the JSON and evidence records for future updates; do not treat the rendered map as the only copy of your knowledge.

Example request:

> Use Research Logic Atlas to investigate [research question]. Use Balanced depth, include the important original studies and current developments, preserve conflicting evidence and explicit access limits, and create a bilingual knowledge JSON and offline map. Distinguish established findings from interpretations and hypotheses. Record the actual search scope and remaining gaps.

The core Python CLI requires Python 3.10+ and the standard library. From the extracted parent directory:

```bash
python research-logic-atlas/scripts/atlas_v1.py -h
```

Use the installed version's documented `build`, `validate`, `render`, `path`, `impact` and `update` commands as appropriate. For formal bilingual outputs, run the documented delivery check before rendering. The generated map does not need a live AI service to browse locally. Retrieval, scientific interpretation and research recommendations are performed by the host agent using its available tools; the map itself does not search scholarly databases or run an AI model.

## From knowledge to research questions

![Research exploration workspace](assets/atlas-explore.png)

RLA supports two complementary research workflows: starting from an existing knowledge network to propose research directions, and starting from a technology to identify plausible research applications. A useful proposal needs evidence, a meaningful gap, prior-work checks, suitable readouts and a validation strategy. Sometimes the right outcome is to reject a direction or keep it as an unverified hypothesis.

## Evidence and limitations

- A source link or DOI establishes a route to a publication; it does not independently validate the scientific claim.
- Results depend on the host agent, retrieval access, available primary material and research judgment. Some sources and supplementary data may remain inaccessible.
- Navigation links, reported observations, interpretations and candidate hypotheses must not be confused.
- Automatic skill discovery varies by host. Use the explicit local Skill entry when discovery is unavailable.
- RLA is a research aid, not a systematic-review certification system or a replacement for expert verification. No universal accuracy, completeness or cost-saving guarantee is made.

## License and attribution

Refer to the final repository LICENSE and applicable third-party notices for permitted use. RLA is an independent project; its map-inspired interface is not affiliated with or endorsed by Apple.


License: source-available for personal non-commercial use under [Research Logic Atlas Personal Non-Commercial Use License v1.0](LICENSE); not OSI open source. V1 release suitability is accepted with documented limits; scientific coverage remains partial.


[Download Skill ZIP](https://github.com/Lu18835713910/research-logic-atlas/releases/download/v1.0.0/research-logic-atlas-1.0.0_Skill.zip) · [Install](INSTALL.md) · [Known limits](KNOWN_LIMITATIONS.md)
