# Install and use

Download the v1.0.0 Skill ZIP from Releases and extract to a new directory. Python 3.10+ and its standard library are required. In your agent, explicitly load `research-logic-atlas/SKILL.md` or use its supported local Skill entry; automatic discovery is host-dependent.

From the extracted parent directory:
```sh
python research-logic-atlas/scripts/atlas_v1.py validate knowledge.json --delivery-check
python research-logic-atlas/scripts/atlas_v1.py render knowledge.json -o map.html
```
Open map.html locally in Edge or Chrome. Keep the JSON for future updates. Outputs must not already exist. See SKILL.md and references for update, impact and evidence workflows.
