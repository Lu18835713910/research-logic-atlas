# 本地数据与命令

Python 3.10 或更新版本，标准库。浏览器支持 Canvas 和 Pointer Events。示例与研究附件置于 Skill 之外，用户可单独维护。

输入可为单一专题，或一个含 `topics` 的知识文档。每专题含 `id`、`title`、`description`、可选 `coverage`、`nodes`、`edges`、`sources`、可选 `routes` 与 `opportunities`。节点需要 `id/title/body/kind/status/network/year/source_ids`。network 为 science、technology 或 both。year 用整数或 null。明确的未来候选令 `future` 为 true、year 为空。关键节点可给 `key`；真正已核前沿用 `frontier` 及 coverage 注明范围。source 需要 id/title/locator/access，原文地址可空，支持 http/https。关系需要 id/source/target/type/basis/source_ids，默认有向，明确方向后可用 undirected。纯阅读联系用 navigation。路线仅选取已存在节点 ID，路线顺序不生成科学关系。可选 stages 按有说明的研究阶段登记 id/title/start/end。机会条目可给 id/title/body/status、source_ids 和 depends_on。版本化档案直接 render 或 update，build 防止丢失既有改判历史。待证候选也需可回查其依据和缺口。

```text
python scripts/atlas_v1.py build -o collection.json case_a.json case_b.json
python scripts/atlas_v1.py validate collection.json
python scripts/atlas_v1.py render collection.json -o map.html
python scripts/atlas_v1.py path collection.json TOPIC FROM TO
python scripts/atlas_v1.py impact collection.json TOPIC NODE
python scripts/atlas_v1.py update collection.json update.json -o new.json
```

更新输入包含 `base_sha256`、`topic`、`reason` 及追加列表 nodes/edges/sources/routes。对已有记录用 replacements，每项含 collection 和 record，替换 ID 需已存在并保留原记录及变更原因。显式 `depends_on` 及关系与视图引用用于查询影响。patch 只能用于所指字节版本，输出拒绝覆盖。裁决由读者复核，不自动把依赖算为因果。

HTML 可选读入本地 JSON 网络或技术说明文本，普通对象形式的技术 JSON 可以作为任务文本导出。文本导出为宿主 Agent 的任务资料，图谱导出保留原 JSON。离线网页不能检索或自己推断新科学发现。PDF 使用宿主已经具备的解析能力。

## UI5 数据与证据路径

JSON 是正式知识记录。UI5 读取同一份 JSON，导出保留原始记录。用 `title_en`、`body_en` 等可选字段提供经复核翻译。缺译或过期时仍显示并标记原文。关系的可选 `authority` 为 `evidence`、`interpretation`、`context`、`proposal` 或 `navigation`。显式且有效的证据可进入默认路径，未核历史演进、背景、假设与导航只在扩展路径显示。关系更新须同时复核翻译、应用及来源。

增量的可选 `topic_metadata` 更新专题标题、简介和覆盖范围及其英文版本。旧值保存于历史。中文变更后若英文未更新，浏览器回退原文。新专题补丁可设 `review_impact: true`，显式登记受影响关系、建议和翻译。

## 调研与双语

专题可包含 research 对象。scope 为 historical、recent、custom 或 provided；depth 为 quick、balanced、full；actual_depth 另允许 partial、not_run。from/to 是请求的时间界限。searches 每项保存 date、query、entrypoint；只有确有登记时才给 searched_through，并与最后检索日期一致。仅指定材料不扩查时使用空搜索表。用 note_zh / note_en 简述实际覆盖、预算与停点。其余完整证据可放在本地科研日志，并记录版本。完整 research 对象支持同名补丁字段更新并归档旧对象。

翻译可用 _zh 和 _en 对称提供。原始值保留；original_lang 可明确原文语言。技术名称、DOI 和原论文题名可直接保留。translation_stale 表明具体译文字段过期；旧 translation_status=needs_review 仍保留。显式译文变更与原文本改变应一并审阅。结构通过不表示翻译具备科学等价性。

### 双语交付合同（rc.6）

正式交付默认双语。专题用 delivery 声明交付意图：

```json
"delivery": {"mode": "bilingual", "primary": "zh", "secondary": "en", "reviewed_at": "2026-12-02"}
```

mode 为 bilingual、monolingual 或 draft。缺失 delivery 视为 monolingual，旧文件照常读取。bilingual 表示两种语言均须齐备并位于同一批科研事实上；monolingual 表示用户明确只要单语言；draft 允许未完成，但校验会明确报告未完成。primary 与 secondary 必须是 zh、en 两种不同语言。

适用字段（每次校验逐条检查，缺失报出专题、对象 ID 与字段）：

- 专题 title、description、coverage
- 节点 title、body，以及 plan 各节的 zh 与 en
- 关系 basis
- 分支 route 与阶段 stage 的 title
- 来源 locator、access（以及 title，见下）
- 科研机会 opportunity 的 title、body
- research 的 note_zh 与 note_en

来源 title 是文献身份，可只保留原文语言；这类情况记入 kept_original，不记为缺译。DOI、数据集标识、基因与试剂名、标准缩写同样保留原文。除此之外不得以原文代替译文。

双语同一性：两种语言必须来自同一批证据与同一组数字。校验会比对两侧的数字串（含百分号与倍数），不一致时列为 number_mismatch 供人工复核；但程序只能查字段齐备与数字字面一致，不能判断语义等价，语义一致性仍须 Agent 依原文核对并在 reviewed_at 记录复核日期。

增量规则：向 bilingual 专题追加节点、关系、来源或建议时，必须同时提交两种语言。update 会返回本次的 missing 清单，并把未齐备情况写入 history 的 bilingual_incomplete，不阻断保存草稿，但 validate 会以非零退出。replacements 修改任一语言的正文时，另一语言必须同批提交；只改一侧会被记为 translation_stale 或 needs_review。补丁可用 delivery 字段切换交付模式，旧值存入 history。

单语言交付：显式写 mode=monolingual 即可，校验不再要求另一语言。从 bilingual 退回 monolingual 是有信息损失的操作，需在 reason 中说明。

校验与放行：validate 默认对 mode=bilingual 的专题执行严格检查，未齐备即退出码 2，并列出前若干处缺译。查看草稿可用 --allow-incomplete。validate 输出的 scope 为 STRUCTURE_ONLY，双语报告 scope 为 FIELD_PRESENCE_ONLY，两者都不代表科学正确。

### 写入 JSON 的两种入口

单专题原稿可直接以专题对象为根，例如根有 id、title、nodes、edges、sources。若使用 topics 包装，文档根也须有非空 title；只在 topics 内给 title 会被拒绝。两种入口都支持专题自身的 research。research.from、research.to、research.searched_through 与 searches[].date 均用 YYYY-MM-DD（例如 2025-01-01），年份不能单独填入日期字段。只有已知年份且精确日期没有科学意义时，建议省略日期边界，并用 note_zh/note_en 说明时间精度。

## RC6 诊断候选交付闸门
历史 validate 保持可读兼容；新正式成果必须运行 validate --delivery-check，省略 delivery 或 draft 将拒绝。用户可明确选择 monolingual，默认新成果 bilingual。结构和双语覆盖不是科学翻译认证。显式单侧译文修改也会使另一侧进入复核；先核事实再补译。review_impact 默认开启；来源变更只标记依赖传播范围，标记不等于完成科学复核。

## 内容绑定复核与检索历史
update 保留旧 research.searches 并附加不重复的新查询，纠错原因与旧值保存在 history。科研来源状态和翻译复核分别记录，不能互相替代。
译文修订后如需解除原有 stale，replacement 附 translation_review：reviewer、date、reason、content_sha256。哈希为 atlas_v1.encode(record 去除 translation_review/translation_status/translation_stale) 的 UTF-8 SHA256。该记录绑定本次内容；只代表具名操作者实际复核，不代表人类专家或翻译质量认证。未绑定当前内容的复核拒绝，不允许仅清标记获得放行。
正式地图始终对应同一JSON哈希和源码树身份。草稿、单语与缺译地图的完整度不代表正式双语交付；导入新JSON后需重新运行CLI正式交付检查并重新渲染。
