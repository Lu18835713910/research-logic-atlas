


"use strict";
let uiLang="zh";try{uiLang=localStorage.getItem("rla-atlas-maps-language")==="en"?"en":"zh";}catch{}
const UI_TRANSLATIONS={"科研知识地图": "Research Logic Atlas", "科学网络": "Scientific network", "技术网络": "Technology network", "融合网络": "Integrated network", "科研探索": "Research exploration", "浅色": "Light", "深色": "Dark", "全屏": "Fullscreen", "专题": "Topic", "阅读": "View", "路线": "Route", "完整网络": "Full network", "科研快线": "Key route", "详细讲解": "Detailed view", "全部路线": "All routes", "前沿与设想": "Frontiers & ideas", "时间与路径": "Time & paths", "研究阶段": "Research stage", "自选年份": "Custom years", "起年": "From year", "止年": "To year", "不限": "Any", "筛选年份": "Filter years", "重置视图": "Reset view", "关系路径": "Relationship path", "起点 ID": "Start ID", "终点 ID": "End ID", "终点": "End", "查路径": "Find path", "包括导航与候选": "Include reading links and candidates", "主要路线": "Main routes", "证据关系": "Evidence links", "全部关系": "All links", "详情": "Details", "关闭详情 ×": "Close details ×", "阅读路线": "Reading routes", "候选": "Candidate", "适屏": "Fit", "全局概览": "Overview", "从研究问题或技术出发": "Start with a question or technology", "研究问题、目标或技术说明": "Research question, goal or technical description", "读入文本／图谱": "Import text or map", "导出研究任务": "Export research task", "导出完整知识 JSON": "Export knowledge JSON", "可打开 MD、TXT 或符合知识图谱格式的 JSON。调研由智能助手开展。": "Open MD, TXT or compatible knowledge-map JSON. Research is performed by the host assistant.", "从已有知识出发，选择值得进一步验证的问题。": "Use the existing knowledge to identify questions worth investigating.", "研究机会": "Research opportunities", "搜索节点、来源或问题": "Search nodes, sources or questions", "例如，已有技术怎样测量目标现象？哪些读出仍然缺失？": "How can a technique measure the target phenomenon? Which readouts are still missing?", "科研地图": "Research map", "工作区": "Workspace", "地图控件": "Map controls", "搜索知识全图": "Search the knowledge map", "切换深浅色": "Toggle color theme", "全屏或退出": "Toggle fullscreen", "关系显示": "Relationship visibility", "时间从左向右的科研网络。方向键平移，加减号缩放，0 适屏。": "Time runs left to right. Arrow keys pan, plus/minus zoom, 0 fits the map.", "图谱关系": "Map relationships", "缩小": "Zoom out", "放大": "Zoom in", "缩略图，拖动跳转，按回车适屏": "Overview map. Drag to navigate, Enter to fit.", "节点和证据详情": "Node and evidence details", "知识数据含无效数字。": "Knowledge data contains an invalid number.", "知识数据须是 JSON 对象。": "Knowledge data must be a JSON object.", "专题列表格式无效。": "Invalid topic list.", "知识文档格式未知。": "Unknown knowledge document format.", "知识文档版本无效。": "Invalid document revision.", "知识数据没有专题。": "No topics in the document.", "专题必须提供唯一 ID、节点、关系与来源。": "A topic needs a unique ID, nodes, links and sources.", "列表成员须有有效 ID。": "List entries need valid IDs.", "列表存在重复 ID。": "Duplicate IDs in list.", "来源标题、访问范围或定位缺失。": "Missing source title, access scope or locator.", "来源地址格式无效。": "Invalid source URL.", "节点结构或来源不完整。": "Incomplete node structure or sources.", "节点依赖引用无效。": "Invalid node dependency.", "关系端点、方向或来源不完整。": "Incomplete link endpoints, direction or sources.", "路线引用无效。": "Invalid route reference.", "研究阶段起止年无效。": "Invalid stage years.", "科研机会的来源或依赖无效。": "Invalid opportunity source or dependency.", "科研机会资料不完整。": "Incomplete opportunity data.", "地图初始化失败。 ": "Map initialization failed. ", "未来设想": "Future idea", "未定年": "Undated", "已纳入前沿": "Included frontier", "条件性设想": "Conditional idea", "科学": "Science", "技术": "Technology", "共同演进": "Cross-network", "证据与来源": "Evidence & sources", "这条记录没有正式证据链接，请查看其状态和范围。": "No formal evidence link; check the status and scope.", "关系依据": "Relationship basis", "无向": "Undirected", "有向": "Directed", "按登记范围解释": "Interpret within recorded scope", "查看起点": "View start", "查看终点": "View end", "研究范围": "Research scope", "覆盖与证据边界": "Coverage & evidence limits", "覆盖范围未登记。": "Coverage not recorded.", "问题": "Question", "方法": "Method", "观察": "Observation", "研究入口": "Research entry", "科研机会": "Research opportunity", "知识记录": "Knowledge record", "历史研究归纳": "Historical synthesis", "文献支持": "Literature-supported", "查看证据范围": "Check evidence scope", "聚焦相邻": "Focus neighbors", "展开分支": "Expand branch", "折叠分支": "Collapse branch", "设为路径起点": "Set as path start", "设为路径终点": "Set as path end", "关系 · ": "Links · ", "未来 · 未定年": "Future · undated", "背景 · 未定年": "Context · undated", "应用 · 未定年": "Applications · undated", " 个站点 · ": " nodes · ", " 条关系 · 年代间距非比例": " links · non-proportional time", "这个专题没有已明确登记的前沿或未来设想。历史最后一站仍可在网络查看。": "No explicit frontier or future idea is recorded. The last historical node remains available.", "此视图没有匹配节点。调整时间、路线或网络即可返回。": "No matching nodes. Adjust time, route or network.", "已定位 ": "Located ", "。如有筛选，已展开到完整范围。": ". Filters expanded if needed.", "未来": "Future", "请使用当前专题的节点 ID，或从详情设置两端。": "Use node IDs in the current topic or set endpoints in Details.", "未找到符合已登记方向与所选关系范围的路径。": "No path matches the recorded directions and selected link scope.", "找到 ": "Found ", " 条已登记关系。路径本身不证明科学因果。": " recorded links. A path does not establish scientific causality.", "没有匹配节点。": "No matching nodes.", "待复核": "Pending review", "此专题的应用与未来方向": "Applications & future directions", "尚未登记满足研究条件的候选。": "No eligible research candidate has been recorded.", "起年不能晚于止年。": "Start year must not exceed end year.", "已重置筛选。": "Filters reset.", "浏览器拒绝了全屏。可保留当前视图继续查看。": "Fullscreen was denied. Continue in the current view.", "没有读入内容，现有地图已保留。": "No content imported; existing map preserved.", "文件大于 20 MiB，请先检查内容范围。": "File exceeds 20 MiB. Check its scope first.", "文件无有效文本。": "No valid text in the file.", "技术或研究 JSON 已作为任务文本打开。": "Technology or research JSON opened as task text.", "已读入 ": "Imported ", " 个专题。": " topics.", "已打开本地图谱。": "Local map opened.", "本地文本已就绪，可导出给 Agent。此操作不执行科研分析。": "Local text is ready to export to the assistant. No scientific analysis was performed.", "未替换现有资料。 ": "Existing data preserved. ", "请先输入研究问题或技术说明。": "Enter a research question or technology description first.", "已将输入准备为本地任务文件。请核对私有资料后再交给 Agent。": "Local task prepared. Review private material before giving it to the assistant.", "查看证据": "View evidence", "定位到地图": "Locate on map", "知识依据": "Knowledge basis", "待核数据": "Data to verify", "待验证": "To validate", "候选能力匹配": "Candidate capability match", "受限能力匹配": "Limited capability match", "实际技术利用": "Actual use of technology", "实测支撑": "Measurement support", "方法展示": "Method demonstration", "历史研究": "Historical research", "条件性未来": "Conditional future", " 条已显示 / ": " shown / ", " 条关系": " links", " · 年代间距非比例": " · non-proportional time", "研究方向": "Research direction", "全部来源": "All sources", "研究背景": "Research background", "阅读导航": "Navigation", "历史覆盖有限": "Historical partial", "测量": "Measures", "限定": "Qualifies", "支持": "Supports", "相互印证": "Corroborates", "扩展": "Extends", "研究动机": "Motivates", "先于": "Precedes", "复用": "Reuses", "相容": "Consistent with", "数据来源": "Data provenance", "提供数据": "Provides data", "限制": "Limits", "基于": "Builds on", "更新": "Updates", "研究应对": "Addressed by", "关联": "Related to"};
const SEMANTIC={"navigation": "阅读导航", "reading_navigation": "阅读导航", "historical_partial": "历史覆盖有限", "historical_summary": "历史研究归纳", "literature_supported": "文献支持", "conditional_future_scenario": "条件性未来", "candidate": "候选", "unverified": "待验证", "unknown": "待复核", "measures": "测量", "qualifies": "限定", "supports": "支持", "corroborates": "相互印证", "extends": "扩展", "motivates": "研究动机", "precedes": "先于", "reuses": "复用", "consistent_with": "相容", "data_provenance": "数据来源", "used_by": "实际技术利用", "provides_data": "提供数据", "limits": "限制", "potential_match": "候选能力匹配", "builds_on": "基于", "updates": "更新", "addressed_by": "研究应对", "related_to": "关联", "question_context": "问题背景", "proposal_dependency": "设想依赖", "progression": "阶段推进", "combination": "能力组合", "improvement": "方法改进", "documented_use": "文献报告的使用", "shared_data": "共用数据"};
const MORE_STATUS={"observed": ["观察所得", "Observed"], "curated_research_context": ["研究背景归纳", "Curated research context"], "conditional_candidate": ["条件性候选", "Conditional candidate"], "conditional_future_scenario": ["条件性未来设想", "Conditional future idea"], "inferred": ["推断", "Inferred"], "data_gate_pending": ["数据条件待核", "Data check pending"], "proposed": ["已提出", "Proposed"], "candidate_not_validated": ["候选，尚未验证", "Candidate, unvalidated"], "conditional_future": ["条件性未来", "Conditional future"], "candidate_decision": ["候选决策", "Candidate decision"], "conditional_reuse": ["条件性复用", "Conditional reuse"], "reuse_existing_method": ["复用既有方法", "Reuse existing method"], "hypothesis": ["假设", "Hypothesis"], "model": ["模型", "Model"], "indexed": ["已建立索引", "Indexed"], "historical_curation": ["历史策展关系", "Historical curation"], "reported_application": ["文献报告的应用", "Reported application"], "reported_method_use": ["文献报告的方法利用", "Reported method use"], "未来条件性方案": ["未来条件性方案", "Conditional future proposal"], "已有解法／具体资料待查": ["已有解法／具体资料待查", "Existing solution; details to check"], "待核数据": ["待核数据", "Data to verify"]};
Object.assign(UI_TRANSLATIONS,{"已登记证据":"Recorded evidence","包括背景、导航与候选":"Include context, reading links and candidates","关系身份格式无效。":"Invalid relation authority.","辅助阅读":"Context links","完整研究建议":"Full research proposal","选择文件":"Choose file","未选择文件":"No file selected","已选择文件":"File selected","地图详情":"Map details"});
Object.assign(UI_TRANSLATIONS,{"已登记科研关系": "Recorded research relations", "含候选关系": "Include candidate relations", "包括候选关系": "Include candidate relations", "已登记关系": "Recorded relations", "待验证关系": "Unvalidated relations", "专题分支": "Research branch", "全部分支": "All branches", "条已登记科研关系": " recorded research relations", "查看原始知识记录": "Original knowledge record", "知识摘要": "Knowledge summary", "研究内容": "Research context", "关联科研关系": "Research relations", "尚未登记科研关系": "No research relation registered for this node.", "来源定位": "Source location", "原始来源记录": "Original source record", "英文摘要依据现有知识记录整理，完整原始记录保留。": "English summary based on the existing knowledge record; the original record is preserved.", "已登记关系并不代表因果": "Recorded relations do not imply causality", "此专题缺少完整英文知识内容。": "Complete English knowledge content is not available for this imported topic.", "研究档案": "Research record", "待核数据": "Data check pending", "未来条件性方案": "Conditional future plan", "已有解法／具体资料待查": "Existing approach; specific materials pending", "历史覆盖有限": "Partial historical coverage", "展开分支": "Expand branch", "条科研关系": " research relations", "条显示关系": " visible relations"});
Object.assign(UI_TRANSLATIONS,{"问题背景": "Question context", "设想依赖": "Proposal dependency", "阶段推进": "Progression", "能力组合": "Capability combination", "方法改进": "Method improvement", "文献报告的使用": "Documented use", "共用数据": "Shared dataset"});
Object.assign(UI_TRANSLATIONS,{"此条目缺当前语言译文，显示原文": "No translation in the current language; showing the original.", "双语完整度": "Bilingual coverage", "缺译": "missing", "多语言": "Languages", "原文": "original"});
function T(s){return uiLang==="en"?(UI_TRANSLATIONS[s]||s):s;}
function semantic(s){
  if(MORE_STATUS[s])return MORE_STATUS[s][uiLang==="en"?1:0];
  const terms={computed:["计算结果","Computed result"],partial_validation:["部分验证","Partial validation"],
    mechanism_hypothesis:["机制假设","Mechanistic hypothesis"],data_reuse:["复用同一数据","Shared data reuse"],
    insufficient_data:["数据不足","Insufficient data"],narrowed:["范围收窄","Narrowed scope"]};
  if(terms[s])return terms[s][uiLang==="en"?1:0];
  if(SEMANTIC[s])return uiLang==="zh"?SEMANTIC[s]:T(SEMANTIC[s]);
  if(typeof s==="string"&&/^[a-z]+(?:_[a-z0-9]+)+$/.test(s))return uiLang==="zh"?"未译分类 · "+s:"Category · "+s.replaceAll("_"," ");
  return s;
}
Object.assign(UI_TRANSLATIONS,{"方法展示":"Method demonstration","实测支撑":"Measurement evidence","实际技术利用":"Documented method use","候选能力匹配":"Candidate capability match","受限能力匹配":"Limited capability match","相容":"Consistent with","数据来源":"Data provenance","基于":"Builds on","研究应对":"Addresses","提供数据":"Provides data","相互印证":"Corroborates","先于":"Precedes","测量":"Measures","限定":"Qualifies","支持":"Supports","扩展":"Extends","研究动机":"Motivates","复用":"Reuses","限制":"Limits","更新":"Updates","关联":"Related","条件性未来":"Conditional future","候选":"Candidate","待复核":"Pending review","已有应用判断":"Current application assessment","未来条件设想":"Conditional future idea"});
Object.assign(UI_TRANSLATIONS,{"主线与探索支路":"Main & branch paths","不含待验证设想":"Exclude unvalidated proposals","仅主探索线":"Main paths only","主探索线":"Main path","探索支路":"Exploration branch","待验证设想":"Unvalidated proposal","演进归纳":"Research progression (synthesis)","技术改进":"Method improvement","技术组合":"Method combination","已记录使用":"Documented use","共享数据":"Shared data","现有记录归纳，非直接继承证据":"Synthesis of existing records, not evidence of direct lineage","依据既有研究记录，尚未逐条独立复核":"Based on existing research records; independent re-review pending","线型表达主支方向，不代表因果或证据等级":"Line style indicates main or branch direction, not causality or evidence strength"});
Object.assign(SEMANTIC,{progression:"演进归纳",improvement:"技术改进",combination:"技术组合",documented_use:"已记录使用",shared_data:"共享数据",ui4_synthesis:"现有记录归纳，非直接继承证据",ui4_record_basis:"依据既有研究记录，尚未逐条独立复核"});
Object.assign(UI_TRANSLATIONS,{"问题背景（未定年）":"Undated question context","问题背景靠近对应研究，不代表问题最早提出的年代":"Question contexts sit near related research, not at a verified date of origin","独立知识":"Unlinked knowledge","关系未登记":"No relation recorded","关系被筛选隐藏":"Relations hidden by filters","问题背景对应":"Question context","研究方案依赖":"Proposal dependency","原始记录中的问题归纳":"Question formulated from archived research","方案依赖，尚未验证":"Proposal dependency, not validated","查看未连接知识":"View unlinked knowledge","当前视图没有未连接节点。":"No unlinked nodes in this view.","恢复完整网络":"Restore full map","独立节点不等于无价值":"Unlinked does not mean irrelevant","尚未登记可展示的关系。它仍有知识价值；可能需要进一步查证，不能仅为连通而补线。":"No displayable relation has been recorded. The knowledge remains useful; more evidence may be needed. No artificial link is added.","当前筛选隐藏了它的关系。恢复完整网络可查看。":"Its relations are hidden by current filters. Restore the full map to see them.","研究问题":"Research question","为什么值得做":"Why it matters","怎么做":"Approach","看什么结果":"What to measure","需要哪些数据":"Data needed","如何避免误判":"Checks and controls","已有研究与新颖性":"Prior work and novelty","目前进展与限制":"Status and limits","何时不必继续":"When to stop","详细研究条件":"Detailed research conditions","查看原始完整记录":"Full original record","相关知识与关系":"Related knowledge and links","当前节点尚无连线":"No visible links for this node","未连接知识":"Unlinked nodes"});
Object.assign(SEMANTIC,{question_context:"问题背景对应",proposal_dependency:"研究方案依赖",ui5_context:"原始记录中的问题归纳"});
Object.assign(UI_TRANSLATIONS,{"UI6 · 设计预览":"UI6 · Design preview"});
Object.assign(MORE_STATUS,{open:["待研究","Open"],enables:["技术支持","Enables"],corroborates:["相互印证","Corroborates"],quantifies:["量化","Quantifies"],challenges:["质疑","Challenges"],rebuts:["反驳","Rebuts"],constrains:["限制","Constrains"],shows_asymmetry:["揭示不对称","Shows asymmetry"],supports:["支持","Supports"],synthesises:["综合证据","Synthesises"],operationalises:["操作化判据","Operationalises"],instantiates:["实例证据","Instantiates"],bounds:["限定边界","Bounds"],questions:["提出质疑","Questions"],tests:["检验","Tests"],converges_with:["认识趋同","Converges with"],anticipates:["预示","Anticipates"]});
Object.assign(UI_TRANSLATIONS,{"科研地图 · RLA":"Research atlas · RLA","研究分支":"Research branches","关键研究节点":"Key research nodes","地图设置":"Map settings","显示或隐藏导航":"Show or hide navigation","科研地图导航":"Research map navigation","离线科研地图 · 线型不代表因果或证据等级":"Offline research map · Line styles do not indicate causality or evidence strength","年代非比例 · 淡色区域为已登记分支 · 细点线为标注引线":"Non-proportional years · tinted areas show registered branches · dotted label leaders"});
const staticTexts=[];const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(walker.nextNode()){const n=walker.currentNode;if(n.parentElement.closest('script,style')||!UI_TRANSLATIONS[n.textContent.trim()])continue;staticTexts.push([n,n.textContent.trim()]);}
const staticAttrs=[];for(const e of document.querySelectorAll('[placeholder],[aria-label],[title]'))for(const a of ['placeholder','aria-label','title'])if(UI_TRANSLATIONS[e.getAttribute(a)])staticAttrs.push([e,a,e.getAttribute(a)]);
function staticLanguage(){document.documentElement.lang=uiLang==='en'?'en':'zh-CN';for(const [n,v] of staticTexts)n.textContent=T(v);if(document.getElementById("file-caption")?.dataset.filename)document.getElementById("file-caption").textContent=document.getElementById("file-caption").dataset.filename;for(const [e,a,v] of staticAttrs)e.setAttribute(a,T(v));document.getElementById('lang-zh').setAttribute('aria-pressed',String(uiLang==='zh'));document.getElementById('lang-en').setAttribute('aria-pressed',String(uiLang==='en'));document.getElementById('theme').textContent=T(document.body.dataset.theme==='dark'?'浅色':'深色');}

const $ = id => document.getElementById(id);
const element = (tag, text, css) => {
  const el = document.createElement(tag);
  if (text !== undefined) el.textContent = text;
  if (css) el.className = css;
  return el;
};
const toggle = (id, show) => $(id).hidden = !show;
const trunc = (text, length) => text.length > length ? text.slice(0, length) + "…" : text;
const words = value => Array.isArray(value) ? value.join(" · ") : typeof value === "object" && value ? Object.values(value).filter(x => typeof x === "string").join(" · ") : String(value ?? "");
const status = msg => $("status").textContent = msg;
const parseText=text=>JSON.parse(text,(_,v)=>{
  if(typeof v==="number"&&!Number.isFinite(v))throw new Error(T("知识数据含无效数字。"));
  return v;
});
const parse = value => {
  if (!value || typeof value !== "object") throw new Error(T("知识数据须是 JSON 对象。"));
  if("topics" in value&&!Array.isArray(value.topics))throw new Error(T("专题列表格式无效。"));
  if(value.format!=null&&value.format!=="rla-map/1")throw new Error(T("知识文档格式未知。"));
  if(value.revision!=null&&(!Number.isInteger(value.revision)||value.revision<1))throw new Error(T("知识文档版本无效。"));
  const collection = Array.isArray(value.topics) ? value : {title:value.title, topics:[value]};
  if (!collection.topics.length) throw new Error(T("知识数据没有专题。"));
  const ids = new Set();
  for (const t of collection.topics) {
    t.id ||= "case";
    if (typeof t.id !== "string" || ids.has(t.id) || typeof t.title !== "string" || !t.title.trim() || !Array.isArray(t.nodes) || !t.nodes.length || !Array.isArray(t.edges) || !Array.isArray(t.sources)) throw new Error(T("专题必须提供唯一 ID、节点、关系与来源。"));
    ids.add(t.id);
    const validText = x => typeof x === "string" && !!x.trim();
    const idsOf = xs => {
      if (!Array.isArray(xs) || !xs.every(x=>x && validText(x.id))) throw new Error(T("列表成员须有有效 ID。"));
      const set = new Set(xs.map(x=>x.id));
      if (set.size !== xs.length) throw new Error(T("列表存在重复 ID。"));
      return set;
    };
    const names=idsOf(t.nodes), sources=idsOf(t.sources), edges=idsOf(t.edges);
    const known=new Set([...names,...sources,...edges]);
    const depRefs=xs=>Array.isArray(xs)&&xs.every(id=>known.has(id));
    const sourceRefs = (xs, optional) => Array.isArray(xs) && (optional || xs.length) && xs.every(id=>sources.has(id));
    for (const src of t.sources) {
      if (![src.title,src.locator,src.access].every(validText)) throw new Error(T("来源标题、访问范围或定位缺失。"));
      if(src.url){try{if(!["https:","http:"].includes(new URL(src.url).protocol))throw new Error();}
                  catch{throw new Error(T("来源地址格式无效。"));}}
    }
    for (const n of t.nodes) {
      if (![n.title,n.body,n.kind,n.status].every(validText) || !["science","technology","both"].includes(n.network) ||
          (n.year != null && (!Number.isInteger(n.year) || n.year < -10000 || n.year > 3000)) || (n.future && n.year != null) ||
          !sourceRefs(n.source_ids??[],["unknown","unverified","navigation"].includes(n.status))) throw new Error(T("节点结构或来源不完整。"));
      n.source_ids??=[];
      if(!depRefs(n.depends_on??[]))throw new Error(T("节点依赖引用无效。"));
    }
    for (const edge of t.edges) {
      if(edge.authority!=null&&!["evidence","context","interpretation","proposal","navigation"].includes(edge.authority))throw new Error(T("关系身份格式无效。"));
      if (![edge.type,edge.basis].every(validText)||!names.has(edge.source)||!names.has(edge.target)||
          !["directed","undirected"].includes(edge.direction??"directed")||!sourceRefs(edge.source_ids??[],edge.type==="navigation")) throw new Error(T("关系端点、方向或来源不完整。"));
      edge.source_ids??=[];
    }
    const routes=t.routes??[]; idsOf(routes);
    for(const r of routes) if(!validText(r.title)||!Array.isArray(r.nodes)||!r.nodes.length||!r.nodes.every(id=>names.has(id))) throw new Error(T("路线引用无效。"));
    idsOf(t.stages??[]);
    for(const s of t.stages??[])if(!validText(s.id)||!validText(s.title)||!Number.isInteger(s.start)||!Number.isInteger(s.end)||s.start>s.end)throw new Error(T("研究阶段起止年无效。"));
    const opportunities=t.opportunities??[];idsOf(opportunities);
    for(const o of opportunities)
      if(![o.title,o.body,o.status].every(validText)||!sourceRefs(o.source_ids??[],true)||!depRefs(o.depends_on??[]))
        throw new Error(T("科研机会的来源或依赖无效。"));
    for(const name of ["applications"])
      if(name in t && (!Array.isArray(t[name])||!t[name].every(x=>x&&typeof x==="object"&&!Array.isArray(x))))throw new Error(T("科研机会资料不完整。"));

  }
  return collection;
};
let catalog;
try { catalog = parse(parseText($("rla-data").textContent)); }
catch (e) { status(T("地图初始化失败。 ") + e.message); throw e; }

const state = {view:"both", mode:"full", route:"", start:null, end:null, frontier:false,
  index:0, selected:null, edge:null, path:null, folded:new Set(), x:0, y:0, scale:1};
const sessions = new Map();
const map = $("map"), cards = $("stations"), canvas = $("lines"), mini = $("mini");
const nodeWidth = 248, nodeHeight = 150, rowHeight = 320, columnWidth = 330;
let colors=[]; let displayedEdges=[]; let edgeMode="all";
let topic, nodeById, sourceById, edgeById, layout, selectedNodes, selectedEdges, renderRequest, miniModel;
let visibleCards = new Map(), palette, drawn = [], expanded = null;
const contextPattern=/navigation|candidate|hypothes|potential|propos|curat|analogy|explor|类比|候选|策展|阅读|假设|待核|受限能力/i;
const nonEvidence=new Set(["context","interpretation","proposal","navigation"]);
function relationAuthority(e){
  if(e.authority) return e.authority;
  if(e.type==="navigation"||e.status==="reading_navigation"||/只作主题导航|仅作主题导航/.test(e.basis||""))return "navigation";
  if(contextPattern.test(e.type+" "+(e.status||"")))return "proposal";
  if(["question_context","precedes","related_to","motivates"].includes(e.type))return "context";
  return ["proposal_dependency","progression","combination","improvement","documented_use","shared_data"].includes(e.type)?"interpretation":"evidence";
}
const isRelation=e=>relationAuthority(e)!=="navigation";
const isCandidate=e=>relationAuthority(e)==="proposal";
const evidencePath=e=>!!e&&!nonEvidence.has(relationAuthority(e))&&e.review!=="needs_recheck_after_update";
const edgeMatches=e=>edgeMode==="all"||(edgeMode==="main"?!branch(e):evidencePath(e));
function revealEdges(edges){
  if(edges.some(e=>!edgeMatches(e))){
    edgeMode="all";
    $("edge-mode").value="all";
  }
}
function showEdge(e, pan=false){
  revealEdges([e]);
  if(pan)showNode(e.target,true);
  state.edge=e.id;
  renderDetail();
  drawSoon();
}
function originalLanguage(record,key){
  if(record.original_lang==="zh"||record.original_lang==="en")return record.original_lang;
  const text=record[key];
  if(typeof text!=="string"||key==="title"||!/[A-Za-z]{3}/.test(text))return "zh";
  return /[\u3400-\u9fff]/.test(text)?"zh":"en";
}
function localized(record,keys){
  const value={...record};
  const review=record.translation_status;
  const stale=new Set(record.translation_stale||[]);
  const missing=[];
  for(const key of keys){
    const translated=key+"_"+uiLang;
    if(record[translated]&&review!=="needs_review"&&!stale.has(translated)
        &&!(uiLang==="en"&&review==="stale"&&!record.translation_stale)){
      value[key]=record[translated];
    }else if(typeof record[key]==="string"&&record[key].trim()&&originalLanguage(record,key)!==uiLang){
      missing.push(key);
      if(!["title","locator","access"].includes(key)){
        value[key]=uiLang==="zh"?"中文内容待补或待复核。见原始记录。":"Current English text unavailable. See the original record.";
      }
    }
  }
  value.languageMissing=missing;
  return value;
}
function bilingualBadge(t){
  const audit=(catalog.bilingualAudit||[]).find(x=>x.topic===t.id);
  if(!audit)return element("span",uiLang==="en"?"Imported data: delivery audit required":"导入数据：须重新检查交付完整性","lang-badge gap");
  const mode=audit.mode||"monolingual";
  if(mode!=="bilingual"&&mode!=="draft")return null;
  const total=audit.applicable||0, miss=audit.missing_count||0, stale=(audit.stale||[]).length;
  const pct=total?Math.round((total-miss)/total*100):100;
  const text=mode==="draft"
    ? T("草稿")+(total?` ${pct}%`:"")
    : (stale?`${uiLang==="en"?"Translations pending review":"译文待复核"} ${stale}`:miss?`${T("缺译")} ${miss}`:`${T("双语完整度")} 100%`);
  const badge=element("span",text,"lang-badge"+(miss||stale?" gap":"")+(mode==="draft"?" draft":""));
  badge.title=[`${T("多语言")}: ${audit.primary} → ${audit.secondary}`,
    `${T("双语完整度")}: ${pct}%`,
    miss?`${T("缺译")}: ${miss} / ${total}`:""].filter(Boolean).join(" · ");
  return badge;
}
function languageGap(record){
  // 仅在标题本身缺当前语言译文时返回实际显示的语言代码；
  // 正文缺译由 details 面板的占位文本自行说明，避免重复标记。
  if(!(record.languageMissing||[]).includes("title"))return null;
  const text=record.rawTitle||record.title||"";
  return /[\u3400-\u9fff]/.test(text)?"zh":"en";
}
function originalNote(record,target,pairs){
  const values=pairs.filter(([key,text])=>record.languageMissing?.includes(key)&&text);
  if(!values.length)return;
  const box=element("details");
  box.append(element("summary",uiLang==="zh"?"译文待补或待复核 · 原文":"Translation pending or under review · Original"));
  for(const [,text] of values)box.append(element("p",text,"summary"));
  target.append(box);
}
function researchNote(t,target){
  const r=t.research;
  if(!r){
    target.append(element("p",uiLang==="zh"?"此专题没有登记本次实际检索记录。":"No search log is recorded for this topic.","muted"));
    return;
  }
  const label=(z,e)=>uiLang==="zh"?z:e;
  const scope={historical:label("完整演进","Full timeline"),recent:label("近期进展","Recent progress"),custom:label("自定范围","Custom dates"),provided:label("仅指定材料","Provided materials only")};
  const depth={quick:label("快速","Quick"),balanced:label("均衡","Balanced"),full:label("深入","Full"),partial:label("部分完成","Partial"),not_run:label("未执行","Not run")};
  target.append(element("p",[scope[r.scope],label("请求","Requested")+" "+depth[r.depth],label("实际","Actual")+" "+depth[r.actual_depth],
    r.searched_through?label("实际检索至","Searched through")+" "+r.searched_through:label("未登记实际检索","No actual search recorded")].join(" · "),"muted"));
  const note=r["note_"+uiLang];
  if(note)target.append(element("p",note,"summary"));
}
function localTopic(t){
  const v=localized(t,["title","description","coverage"]);
  v.nodes=t.nodes.map(n=>{
    const item={...localized(n,["title","body"]),rawBody:n.body,rawTitle:n.title};
    if(uiLang==="zh"&&!n.title_zh)item.title=n.short_title_zh||item.title;
    if(uiLang==="zh"&&!n.body_zh&&n.summary_zh)item.body=n.summary_zh;
    return item;
  });
  v.allEdges=t.edges.map(e=>({...localized(e,["basis"]),rawBasis:e.basis}));
  v.edges=v.allEdges.filter(isRelation);
  v.routes=(t.routes||[]).map(r=>localized(r,["title"]));
  v.stages=(t.stages||[]).map(s=>localized(s,["title"]));
  v.sources=t.sources.map(s=>({...localized(s,["title","locator","access"]),rawSource:s}));
  v.opportunities=(t.opportunities||[]).map(o=>({...localized(o,["title","body"]),rawBody:o.body}));
  return v;
}
let topicCache=null;
const topics=()=>topicCache??=catalog.topics.map(localTopic);
function showPrivateLogo(){const mark=$('brand-mark');mark.textContent='RLA';mark.setAttribute('aria-label','Research Logic Atlas');}




function makeOption(select, value, title) {
  const choice = element("option", title);
  choice.value = value;
  select.append(choice);
}
function makeButton(name, action) {
  const button = element("button", name);
  button.type = "button";
  button.addEventListener("click", action);
  return button;
}
function applyPalette() {
  const css = getComputedStyle(document.body);
  palette = {};
  colors=document.body.dataset.theme==="dark"?["#59d6c3","#82aaff","#eab66c","#ba9ef6","#95d687","#ef9fc1","#66c4ee","#e3cf82"]:["#00786b","#2456bd","#b06509","#7641b4","#337c39","#b63271","#006e9a","#8a6900"];
  for (const name of ["text","muted","line","dotted","science","technology","both","active","evidence"]) palette[name] = css.getPropertyValue("--"+name).trim();
}
function formatDate(n) {
  return n.future ? T("未来设想") : n.year == null ? T("未定年") : String(n.year);
}
function role(n) {
  if (n.frontier) return T("已纳入前沿");
  if (n.future) return T("条件性设想");
  return {science:T("科学"),technology:T("技术"),both:T("共同演进")}[n.network];
}
function keyNode(n, deg) {
  return n.key || n.frontier || n.future || /question|route_origin|milestone|breakthrough/.test(n.kind) || deg >= 3;
}
function sourceList(ids, target) {
  target.append(element("h3", T("证据与来源")));
  if (!ids?.length) {
    target.append(element("p", T("这条记录没有正式证据链接，请查看其状态和范围。"), "muted"));
    return;
  }
  for (const id of new Set(ids)) {
    const s = sourceById.get(id);
    if (!s) continue;
    const div = element("div", undefined, "source");
    try {
      const url = new URL(s.url);
      if (!["https:","http:"].includes(url.protocol)) throw new Error();
      const link = element("a", s.title);
      link.href = url.href; link.rel = "noreferrer"; link.target = "_blank";
      div.append(link);
    } catch { div.append(element("strong", s.title)); }
    if(uiLang==='en'&&s.rawSource&&(!s.locator_en||!s.access_en)){div.append(element("p",[s.id,s.year].filter(Boolean).join(" · "),"muted"));const d=element("details");d.append(element("summary","Original source locator and access note"),element("p",words(s.rawSource.locator)+"\n"+words(s.rawSource.access),"summary muted"));div.append(d);}else{div.append(element("p",[words(s.locator),words(s.access)].filter(Boolean).join(" · "),"muted"));if(s.excerpt)div.append(element("p",String(s.excerpt)));}
    originalNote(s,div,[["locator",s.rawSource?.locator],["access",s.rawSource?.access]]);
    target.append(div);
  }
}
function showNode(id, pan = false) {
  state.selected = id; state.edge = null;
  if (pan) locate(id);
  else { openInspector(); renderDetail(); const p=layout.positions.get(id), v=viewport(), drawer=$('inspector').getBoundingClientRect(), mb=map.getBoundingClientRect(); if(p){const cx=state.x+(p.x+nodeWidth/2)*state.scale,cy=state.y+(p.y+nodeHeight/2)*state.scale, limit=drawer.left-mb.left-40; if(cx>limit&&limit>70){ui6Camera(state.x+(Math.max(80,limit*.65)-cx),state.y, state.scale);}} drawSoon(); }
}
function openInspector() {
  $("workspace").classList.remove("inspector-off");
  $("inspector-toggle").setAttribute("aria-expanded","true");
}
function visibleState(n, connected){return connected.has(n.id)?"linked":topic.edges.some(e=>e.source===n.id||e.target===n.id)?"filtered":"isolated";}
function connectedIds(){return new Set(visibleRelationships().flatMap(e=>[e.source,e.target]));}
function isolationNote(n){const mode=visibleState(n,connectedIds());if(mode==='linked')return null;const b=element('div',undefined,'isolation-note');b.append(element('strong',T(mode==='isolated'?'独立知识':'关系被筛选隐藏')),element('p',T(mode==='isolated'?'尚未登记可展示的关系。它仍有知识价值；可能需要进一步查证，不能仅为连通而补线。':'当前筛选隐藏了它的关系。恢复完整网络可查看。')));if(mode==='filtered')b.append(makeButton(T('恢复完整网络'),()=>{edgeMode='all';$('edge-mode').value='all';state.mode='full';locate(n.id);}));return b;}
const planLabels=["研究问题","为什么值得做","怎么做","看什么结果","需要哪些数据","如何避免误判","已有研究与新颖性","目前进展与限制","何时不必继续"];
function renderPlan(target,n,compact=false){const plan=n.plan;if(!Array.isArray(plan)||!plan.length)return false;const lang=uiLang==='en'?'en':'zh';
 const block=element('section',undefined,'plan-content');
 function section(i,root){const item=plan.find(x=>x.section===i);if(!item)return;const div=element('div',undefined,'plan-section'+(i===7?' plan-limit':''));div.append(element('h3',T(planLabels[i])),element('p',(n.translation_status==="needs_review"||n.translation_stale?.includes("plan_"+lang)||lang==="en"&&n.translation_status==="stale")
      ?(lang==="zh"?"中文方案待复核。":"English plan requires review.")
      :item[lang]||(lang==="zh"?"中文译文待补。":"Translation unavailable.")));if(!item[lang]||n.translation_status==="needs_review"||n.translation_stale?.includes("plan_"+lang)){const original=item[lang==="zh"?"en":"zh"]||item[lang];if(original)originalNote({languageMissing:["plan"]},div,[["plan",original]]);}root.append(div);}
 for(const i of [0,1,7,2,3])section(i,block);
 const detail=element('details',undefined,'plan-more');detail.append(element('summary',T('详细研究条件')));for(const i of [4,5,6,8])section(i,detail);block.append(detail);target.append(block);return true;
}
function readableBody(target,body){const clean=String(body||'').split(/\n+/).map(x=>x.trim()).filter(Boolean);const used=new Set();for(const p of clean){const m=p.match(/^([^：:　]{1,12})[：:　]\s*(.+)$/);const val=m?m[2]:p;const key=val.replace(/[。.!\s]+$/g,'');if(used.has(key))continue;used.add(key);if(m){const block=element('div',undefined,'plan-section');block.append(element('h3',m[1]),element('p',val));target.append(block);}else target.append(element('p',p,'summary readable-paragraph'));}}
function renderDetail() {
  const panel = $("inspector-content");
  panel.replaceChildren();
  const edge = edgeById.get(state.edge);
  if (edge) {
    panel.append(element("span", semantic(edge.type)+" · "+T(isCandidate(edge)?"待验证设想":branch(edge)?"探索支路":"主探索线"), "badge"), element("h2",T("关系依据")),
      element("p", edge.basis,"summary"));
    panel.append(element("p", (edge.direction === "undirected" ? T("无向") : T("有向")) + " · " + (edge.status ? semantic(edge.status) : T("按登记范围解释")), "muted"));
    const actions = element("div",undefined,"detail-actions");
    actions.append(makeButton(T("查看起点"),()=>showNode(edge.source,true)),makeButton(T("查看终点"),()=>showNode(edge.target,true)));
    panel.append(actions); sourceList(edge.source_ids,panel);
    return;
  }
  const n = nodeById.get(state.selected);
  if (!n) {
    panel.append(element("span",T("研究范围"),"badge"),element("h2",topic.title),
      element("p",words(topic.description),"summary"),element("h3",T("覆盖与证据边界")),
      element("p",(typeof topic.coverage==="string"?topic.coverage:words({...topic.coverage,status:semantic(topic.coverage?.status)}))||T("覆盖范围未登记。"),"summary muted"));
    researchNote(topic,panel);
    return;
  }
  panel.append(element("span",n.plan?(uiLang==="en"?"Research proposal · not validated":"候选研究 · 尚未验证"):formatDate(n)+" · "+role(n),"badge"),element("h2",n.title));
  const note=isolationNote(n);if(note)panel.append(note);
  if(!renderPlan(panel,n))readableBody(panel,n.body);
  if(uiLang==="en"&&n.rawBody)panel.append(element("p",T("英文摘要依据现有知识记录整理，完整原始记录保留。"),"reading-note"));
  if(n.rawBody&&(n.rawBody!==n.body||n.plan)){const d=element("details");d.append(element("summary",uiLang==="en"?"Original record (Chinese)":T("查看原始知识记录")),element("p",n.rawBody,"summary"));panel.append(d);}
  const actions = element("div",undefined,"detail-actions");
  actions.append(makeButton(T("聚焦相邻"),()=>{ expanded = expanded === n.id ? null : n.id; refresh(false); }),
    makeButton(state.folded.has(n.id)?T("展开分支"):T("折叠分支"),()=>{
      if(state.folded.has(n.id)) state.folded.delete(n.id); else state.folded.add(n.id); refresh(false);
    }),
    makeButton(T("设为路径起点"),()=>setPathEndpoint(n.id,"path-from")),
    makeButton(T("设为路径终点"),()=>setPathEndpoint(n.id,"path-to")));
  panel.append(actions);
  const sourcePanel=element('details',undefined,'source-fold');sourcePanel.append(element('summary',T('证据与来源')+' · '+n.source_ids.length));sourceList(n.source_ids,sourcePanel);panel.append(sourcePanel);
  const related = topic.edges.filter(e=>(e.source===n.id||e.target===n.id));
  if(related.length) panel.append(element("h3",T("关联科研关系")+" · "+related.length));else if(!note)panel.append(element("p",T("尚未登记科研关系"),"reading-note"));
  for (const e of related) {
    const other = nodeById.get(e.source===n.id?e.target:e.source);
    const item = element("div",undefined,"relation");
    item.append(makeButton(semantic(e.type)+" · "+trunc(other.title,39),()=>showEdge(e)));
    panel.append(item);
  }
}
function saveSession() {
  sessions.set(state.index, {...state, folded:new Set(state.folded), expanded});
}
function changeTopic(index, remember = true) {
  ui6CancelCamera();
  $("unlinked-list").dataset.signature="";
  if (remember && topic) saveSession();
  cards.replaceChildren(); visibleCards.clear();
  const previous = sessions.get(index);
  Object.assign(state, previous || {index, view:state.view, mode:"full", route:"", start:null, end:null,
    frontier:false, selected:null, edge:null, path:null, folded:new Set()});
  expanded = previous?.expanded || null;
  topic = topics()[index];
  nodeById = new Map(topic.nodes.map(n=>[n.id,n]));
  sourceById = new Map(topic.sources.map(n=>[n.id,n]));
  edgeById = new Map((topic.allEdges||topic.edges).map(e=>[e.id,e]));
  $("topic").value = index;
  $("route").replaceChildren(); makeOption($("route"),"",T("全部分支"));
  for (const route of topic.routes || []) makeOption($("route"),route.id,localized(route,["title"]).title);
  $("stage").replaceChildren();makeOption($("stage"),"",T("自选年份"));
  for(const entry of topic.stages||[])makeOption($("stage"),entry.id,localized(entry,["title"]).title);
  layout = layoutTopic(topic);
  refresh(!previous);
}
function layoutTopic(t) {
  const links = new Map(t.nodes.map(n=>[n.id,new Set()]));
  for (const e of t.edges) {
    links.get(e.source).add(e.target); links.get(e.target).add(e.source);
  }
  const years = [...new Set(t.nodes.filter(n=>n.year!=null).map(n=>n.year))].sort((a,b)=>a-b);
  const undatedApp=n=>n.year==null&&!n.future&&/application|opportunit|research_task|decision/.test(n.kind);
  // Undated question contexts sit beside the recorded event; this is placement, not a historical date assertion.
  const eventById=new Map(t.nodes.map(n=>[n.id,n]));const contextLinks=new Map(t.edges.filter(e=>e.type==='question_context').map(e=>[e.source,e.target]));
  const columnFor=n=>n.future?"future":undatedApp(n)?"application":n.year??eventById.get(contextLinks.get(n.id))?.year??null;
  const columns = [...(t.nodes.some(n=>columnFor(n)===null)?[null]:[]), ...years,...(t.nodes.some(undatedApp)?["application"]:[]),
    ...(t.nodes.some(n=>n.future)?["future"]:[])];
  const grouped = new Map(columns.map(key=>[key,[]]));
  for (const n of t.nodes) grouped.get(columnFor(n)).push(n);
  const membership = new Map();
  for (const [i,r] of (t.routes||[]).entries()) for(const id of r.nodes) if(!membership.has(id)) membership.set(id,i);
  const byCol=new Map();
  for(const [i,year] of columns.entries())for(const n of grouped.get(year))byCol.set(n.id,i);
  const intervals=[], edgeLane=new Map();
  const long=(t.allEdges||t.edges).filter(e=>Math.abs(byCol.get(e.source)-byCol.get(e.target))>1)
    .sort((a,b)=>Number(dashed(a))-Number(dashed(b))||Math.abs(byCol.get(b.source)-byCol.get(b.target))-Math.abs(byCol.get(a.source)-byCol.get(a.target)));
  for(const e of long){
    const pair=[byCol.get(e.source),byCol.get(e.target)].sort((a,b)=>a-b);
    let index=intervals.findIndex(used=>used.every(([a,b])=>b<pair[0]||a>pair[1]));
    if(index<0)index=intervals.length;
    (intervals[index]??=[]).push(pair);
    edgeLane.set(e.id,index);
  }
  const top=72;
  const positions = new Map(), times = [];
  const primary = t.nodes.filter(n=>keyNode(n,links.get(n.id).size));
  const keys = new Set((primary.length ? primary : [t.nodes[0]]).map(n=>n.id));
  let maxY=0;
  for(const [i,year] of columns.entries()){
    const x=36+i*columnWidth;
    times.push({x,label:year==="future"?T("未来 · 未定年"):year==="application"?T("应用 · 未定年"):year==null?T("背景 · 未定年"):String(year)});
    const occupied = new Set();
    const group=grouped.get(year);
    group.sort((a,b)=>Number(contextLinks.has(a.id))-Number(contextLinks.has(b.id))||(membership.get(a.id)??99)-(membership.get(b.id)??99) || Number(keys.has(b.id))-Number(keys.has(a.id)));
    for(const n of group){
      const nearby=[...links.get(n.id)].map(id=>positions.get(id)).filter(Boolean);
      const preferred=membership.get(n.id)??(nearby[0]?.row??0);
      const anchor=positions.get(contextLinks.get(n.id));const align=anchor?anchor.row+1:nearby.length?0.28*nearby.reduce((v,p)=>v+p.row,0)/nearby.length+0.72*Math.min(preferred,12):Math.min(preferred,12);
      let row=Math.round(align), delta=0;
      while(occupied.has(row)) {delta++; row=Math.round(align)+(delta%2?Math.ceil(delta/2):-Math.ceil(delta/2)); if(row<0)row=0;}
      occupied.add(row);
      const y=top+row*rowHeight;
      positions.set(n.id,{x,y,row,col:i,key:keys.has(n.id),membership:membership.get(n.id)});
      maxY=Math.max(maxY,y+nodeHeight+55);
    }
  }
  const geometries = new Map();
  for(const [i,e] of (t.allEdges||t.edges).entries()){
    const a=positions.get(e.source),b=positions.get(e.target), dir=a.x<=b.x?1:-1;
    const y1=a.y+66+(i%5)*6, y2=b.y+82-(i%5)*5;
    const u=a.x+(dir>0?nodeWidth:0), v=b.x+(dir>0?0:nodeWidth);
    const offset=14+(i%5)*5;
    if(a.col===b.col){
      const cx=a.x+nodeWidth+offset;
      geometries.set(e.id,[[a.x+nodeWidth,y1],[cx,y1],[cx,y2],[b.x+nodeWidth,y2]]);
    }else if(Math.abs(a.col-b.col)===1){
      const mid=u+dir*offset;
      geometries.set(e.id,[[u,y1],[mid,y1],[mid,y2],[v,y2]]);
    }else{
      const lane=42+(edgeLane.get(e.id)%28)*5, enter=u+dir*offset, leave=v-dir*offset;
      geometries.set(e.id,[[u,y1],[enter,y1],[enter,lane],[leave,lane],[leave,y2],[v,y2]]);
    }
  }
  return {positions,times,geometries,width:Math.max(520,76+columns.length*columnWidth),height:Math.max(350,maxY)};
}
function foldSet(){
  const removed=new Set();
  for(const id of state.folded){
    const draft=new Set(), waiting=[id];
    while(waiting.length) {
      const active=waiting.shift();
      for(const e of topic.edges){
        if(e.type==="navigation"||e.source!==active||e.target===id||draft.has(e.target)) continue;
        draft.add(e.target); waiting.push(e.target);
      }
    }
    let revised = true;
    while(revised){
      revised=false;
      for(const e of topic.edges){
        if(e.type!=="navigation"&&draft.has(e.target)&&e.source!==id&&!draft.has(e.source)){
          draft.delete(e.target); revised=true;
        }
      }
    }
    for(const key of draft) removed.add(key);
  }
  return removed;
}

let routePreviewId='';
function atlasTimeline(){const el=$('atlas-timeline');const label=(zh,en)=>uiLang==='en'?en:zh;const stages=topic.stages||[];el.hidden=!stages.length||state.view==='explore';el.setAttribute('aria-label',label('研究阶段','Research stages'));const sig=[uiLang,topic.id,state.start,state.end,state.view].join('|');if(el.dataset.sig===sig)return;el.dataset.sig=sig;el.replaceChildren();for(const st of stages){const active=state.start===st.start&&state.end===st.end;const btn=element('button',undefined,'atlas-stage');btn.type='button';btn.setAttribute('aria-pressed',String(active));btn.title=st.title;btn.append(element('small',st.start+' – '+st.end),element('strong',st.title));btn.onclick=()=>{$('stage').value=active?'':st.id;$('stage').dispatchEvent(new Event('change',{bubbles:true}));};el.append(btn);}const clear=element('button',label('全部','All'),'stage-all');clear.setAttribute('aria-pressed',String(state.start==null&&state.end==null));clear.onclick=()=>{$('stage').value='';$('stage').dispatchEvent(new Event('change',{bubbles:true}));};el.append(clear);}
function mapsSidebar(){
 atlasTimeline();
 const routes=document.querySelector('.route-stack'),keys=document.querySelector('.key-stack');
 const signature=[state.index,uiLang,state.view,state.route,state.selected,state.start,state.end,document.body.dataset.theme,topic.nodes.length,topic.edges.length].join('|');
 if(routes.dataset.signature===signature)return;setRoutePreview('');routes.dataset.signature=signature;routes.replaceChildren();keys.replaceChildren();
 const label=(zh,en)=>uiLang==='en'?en:zh;
 const cap=document.querySelector('.side-routes .side-caption');cap.textContent=label('研究分支','Research branches');cap.append(element('span',label('悬停预览 · 点击筛选','Hover to preview · Click to filter'),'route-hint'));
 $('map-title').title=topic.title;
 const routeRow=(id,title,count,color)=>{const b=element('button',undefined,'route-item');b.type='button';b.dataset.routeId=id;b.title=title;b.setAttribute('aria-pressed',String(state.route===id));b.style.setProperty('--route',color);b.append(element('i',undefined,'route-dot'),element('span',title,'route-label'),element('small',String(count)));b.onclick=()=>{if(state.view==='explore'){state.view='both';refresh(false);} $('route').value=id;$('route').dispatchEvent(new Event('change',{bubbles:true}));};if(id){b.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch'&&state.view!=='explore'&&!state.route)setRoutePreview(id);});b.addEventListener('pointerleave',()=>setRoutePreview(''));b.addEventListener('focus',()=>{if(state.view!=='explore'&&!state.route)setRoutePreview(id);});b.addEventListener('blur',()=>setRoutePreview(''));}routes.append(b);};
 routeRow('',label('全部知识','All knowledge'),topic.nodes.length,palette.active);
 for(const [i,r] of (topic.routes||[]).entries())routeRow(r.id,r.title,r.nodes.length,colors[i%colors.length]);
 const ns=topic.nodes.filter(n=>n.key||n.frontier||n.milestone||n.future).sort((a,b)=>(a.year??9999)-(b.year??9999));
 for(const n of (ns.length?ns:topic.nodes.slice(0,10))){const b=element('button',undefined,'key-item');b.type='button';b.setAttribute('aria-current',String(state.selected===n.id));b.style.setProperty('--route',routeColor(n));b.append(element('i',undefined,'key-dot'),element('span',n.title,'key-label'),element('small',formatDate(n)));b.onclick=()=>showNode(n.id,true);keys.append(b);}
 document.querySelector('.map-surface').classList.toggle('exploring',state.view==='explore');
}

function refresh(reset=false){
  ui6CancelCamera();
  const begin=performance.now();
  const folded=state.folded.size?foldSet():new Set();
  const route=(topic.routes||[]).find(r=>r.id===state.route);
  const spotlight = expanded ? new Set([expanded,...topic.edges.filter(e=>e.source===expanded||e.target===expanded).map(e=>e.source===expanded?e.target:e.source)]) : null;
  const quick = new Set((topic.routes||[]).flatMap(r=>r.nodes.slice(0,4)));
  const picks = new Set(state.path?.nodes||[]);
  selectedNodes=topic.nodes.filter(n=>{
    if(picks.has(n.id)||n.id===state.selected) return true;
    if(state.view!=="both"&&state.view!=="explore"&&n.network!=="both"&&n.network!==state.view)return false;
    if(state.frontier&&!n.frontier&&!n.future) return false;
    if((state.start!=null||state.end!=null)&&(n.year==null||state.start!=null&&n.year<state.start||state.end!=null&&n.year>state.end)) return false;
    if(folded.has(n.id)||route&&!route.nodes.includes(n.id)||spotlight&&!spotlight.has(n.id))return false;
    return true;
  });
  if(state.mode==="quick"){
    const chosen=selectedNodes.filter(n=>quick.has(n.id)||layout.positions.get(n.id).key||n.id===state.selected||picks.has(n.id));
    if(chosen.length)selectedNodes=chosen;
  }
  const kept=new Set(selectedNodes.map(n=>n.id));
  selectedEdges=(state.path ? [...topic.edges,...topic.allEdges.filter(e=>!isRelation(e)&&state.path.edges.includes(e.id))] : topic.edges).filter(e=>kept.has(e.source)&&kept.has(e.target));
  $("map-title").textContent=topic.title;
  {const gap=languageGap(topic);if(gap){const flag=element("i",gap.toUpperCase(),"lang-flag title-flag");flag.title=T("此条目缺当前语言译文，显示原文");$("map-title").append(" ",flag);}}
  $("map-sub").textContent=selectedNodes.length+T(" 个站点 · ")+selectedEdges.length+T(" 条关系 · 年代间距非比例");
  $("empty").textContent=state.frontier?(uiLang==="en"?"No explicitly registered frontiers or future proposals in this topic.":"这个专题没有已明确登记的前沿或未来设想。历史最后一站仍可在网络查看。"):T("此视图没有匹配节点。调整时间、路线或网络即可返回。");
  $("mode").value=state.mode; $("route").value=state.route;
  $("stage").value=(topic.stages||[]).find(s=>s.start===state.start&&s.end===state.end)?.id||"";
  $("start-year").value=state.start??""; $("end-year").value=state.end??"";
  $("front").setAttribute("aria-pressed",String(state.frontier));
  for(const item of $("tabs").querySelectorAll("button")) item.setAttribute("aria-pressed",String(item.dataset.network===state.view));
  toggle("workspace",state.view!=="explore"); toggle("explorer",state.view==="explore");
  renderDetail(); renderOpportunities(); mapsSidebar();
  if(reset&&state.view!=="explore") fit();
  window.rlaMetrics={...window.rlaMetrics, refreshMs:performance.now()-begin, nodes:selectedNodes.length, edges:selectedEdges.length};
  drawSoon();
}
function viewport(){
  return {w:map.clientWidth,h:map.clientHeight};
}
let ui6CameraFrame=0;
function ui6CancelCamera(){if(ui6CameraFrame){cancelAnimationFrame(ui6CameraFrame);ui6CameraFrame=0;}}
function ui6Camera(x,y,scale){ui6CancelCamera();if(matchMedia('(prefers-reduced-motion: reduce)').matches){Object.assign(state,{x,y,scale});drawSoon();return;}const target={x,y,scale},v={x:0,y:0,scale:0};let last=performance.now(),elapsed=0;function frame(now){const dt=Math.min(.032,Math.max(.001,(now-last)/1000));last=now;elapsed+=dt;const k=420,c=2*Math.sqrt(k);for(const key of ['x','y','scale']){v[key]+=(k*(target[key]-state[key])-c*v[key])*dt;state[key]+=v[key]*dt;}state.scale=Math.max(.015,Math.min(2,state.scale));const done=elapsed>.55||(Math.abs(state.x-x)<.5&&Math.abs(state.y-y)<.5&&Math.abs(state.scale-scale)<.001);if(done)Object.assign(state,target);drawSoon();ui6CameraFrame=done?0:requestAnimationFrame(frame);}ui6CameraFrame=requestAnimationFrame(frame);}
function fit(){ui6CancelCamera();
  const {w,h}=viewport(); if(!w||!h)return;
  const refs=selectedNodes.length?selectedNodes.map(n=>layout.positions.get(n.id)):[];
  const [minX,maxX,minY,maxY]=refs.length?[Math.min(...refs.map(p=>p.x))-24,Math.max(...refs.map(p=>p.x))+nodeWidth+24,Math.min(0,Math.min(...refs.map(p=>p.y))-58),Math.max(...refs.map(p=>p.y))+nodeHeight+20]:[0,layout.width,0,layout.height];
  const s=Math.min(.95,(w-Math.min(210,w*.26))/(maxX-minX),(h-Math.min(270,h*.40))/(maxY-minY));
  state.scale=Math.max(.015,s);
  state.x=(w-(maxX-minX)*state.scale)/2-minX*state.scale;
  state.y=152+(h-260-(maxY-minY)*state.scale)/2-minY*state.scale;
  drawSoon();
}
function zoom(factor, x, y){
  ui6CancelCamera();
  const v=viewport(); x??=v.w/2; y??=v.h/2;
  const next=Math.min(2,Math.max(.015,state.scale*factor));
  state.x=x-(x-state.x)*next/state.scale; state.y=y-(y-state.y)*next/state.scale; state.scale=next;
  drawSoon();
}
function locate(id){
  const p=layout.positions.get(id); if(!p)return;
  const n=nodeById.get(id);
  if(state.view==="explore"||state.view!=="both"&&n.network!==state.view&&n.network!=="both") state.view="both";
  state.start=null; state.end=null; state.frontier=false; state.route=""; state.folded.clear(); expanded=null;
  status(T("已定位 ")+n.title+T("。如有筛选，已展开到完整范围。"));
  openInspector(); refresh(false);
  const v=viewport(), nextScale=Math.max(.73,state.scale), drawer=$("inspector").getBoundingClientRect();
  const usable=v.w-Math.min(drawer.width+85,v.w*.65);
  ui6Camera(Math.max(usable/2,70)-(p.x+nodeWidth/2)*nextScale,v.h/2-(p.y+nodeHeight/2)*nextScale,nextScale);
}
function drawSoon(){ if(!renderRequest)renderRequest=requestAnimationFrame(draw); }
function plane(c,w,h){
  const ratio=Math.min(devicePixelRatio||1,2);
  if(c.width!==Math.round(w*ratio)||c.height!==Math.round(h*ratio)){c.width=Math.round(w*ratio);c.height=Math.round(h*ratio);}
  const ctx=c.getContext("2d");ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,w,h);return ctx;
}
function branch(e){return isCandidate(e)||relationAuthority(e)==="navigation"||e.line_role==="branch"||(!e.line_role&&/qualifies|limits|corroborates|consistent_with|data_provenance/.test(e.type));}
function dashed(e){return branch(e);}

function routeColor(n){const p=layout.positions.get(n.id);return colors[(p.membership??(n.network==='science'?0:n.network==='technology'?1:2))%colors.length];}
function visibleRelationships(){return selectedEdges.filter(edgeMatches);}
function overviewGeometry(e){
 layout.overviewCache??=new Map();if(layout.overviewCache.has(e.id))return layout.overviewCache.get(e.id);
 const a=layout.positions.get(e.source),b=layout.positions.get(e.target),ax=a.x+nodeWidth/2,ay=a.y+nodeHeight/2,bx=b.x+nodeWidth/2,by=b.y+nodeHeight/2;
 const dir=ax<=bx?1:-1, ux=ax+dir*54,vx=bx-dir*54;
 const nodes=[];for(const [id,p] of layout.positions)if(id!==e.source&&id!==e.target&&p.x>=Math.min(a.x,b.x)-columnWidth&&p.x<=Math.max(a.x,b.x)+columnWidth)nodes.push([p.x+nodeWidth/2,p.y+nodeHeight/2]);
 function crossings(x1,y1,x2,y2){let n=0;for(const [px,py] of nodes){if(x1===x2){if(Math.abs(px-x1)<31&&py>Math.min(y1,y2)-26&&py<Math.max(y1,y2)+26)n++;}else if(Math.abs(py-y1)<26&&px>Math.min(x1,x2)-28&&px<Math.max(x1,x2)+28)n++;}return n;}
 function score(path){let cost=0;for(let j=1;j<path.length;j++){let [x,y]=path[j-1],[xx,yy]=path[j];cost+=Math.abs(x-xx)+Math.abs(y-yy)+crossings(x,y,xx,yy)*18000;}return cost+path.length*20;}
 let paths=[];if(ax===bx){for(const off of [62,-62,112,-112])paths.push([[ax,ay],[ax+off,ay],[ax+off,by],[bx,by]]);}else{
 if(ay===by)paths.push([[ax,ay],[bx,by]]);
 for(const x of [(ax+bx)/2,ux,vx,ax+dir*columnWidth*.5,bx-dir*columnWidth*.5])paths.push([[ax,ay],[x,ay],[x,by],[bx,by]]);
 for(const cy of [ay+rowHeight*.47,ay-rowHeight*.47,by+rowHeight*.47,by-rowHeight*.47,(ay+by)/2])paths.push([[ax,ay],[ux,ay],[ux,cy],[vx,cy],[vx,by],[bx,by]]);
 }
 const best=paths.reduce((best,p)=>score(p)<score(best)?p:best,paths[0]);layout.overviewCache.set(e.id,best);return best;
}
function draw(){
  renderRequest=null;
  const begin=performance.now(), {w,h}=viewport(); if(!w||!h)return;
  const s=state.scale, edgeCtx=plane(canvas,w,h);
  const project=([x,y])=>[state.x+s*x,state.y+s*y];
  const prevMode=layout.lod||"overview";const mode=(prevMode==='overview'?s<.49:s<.42)?'overview':((state.mode==='detail'&&s>=.73)||(prevMode==='detail'?s>.96:s>1.08)?'detail':'normal');layout.lod=mode;
  const keySet=new Set(selectedNodes.filter(n=>layout.positions.get(n.id).key||n.id===state.selected).map(n=>n.id));
  drawn=[];
  const pathSet=new Set(state.path?.edges||[]);
 const previewNodes=routePreviewId?new Set(topic.routes?.find(r=>r.id===routePreviewId)?.nodes||[]):null;
  // Geography is a visual analogy: regions derive only from registered route membership.
  const dark=document.body.dataset.theme==='dark';
  edgeCtx.save();
  const selectedIds=new Set(selectedNodes.map(n=>n.id));
  for(const [i,r] of (topic.routes||[]).entries()){
    const members=r.nodes.filter(id=>selectedIds.has(id)).map(id=>layout.positions.get(id)).filter(Boolean);
    if(!members.length)continue;
    edgeCtx.globalAlpha=previewNodes && r.id!==routePreviewId ? .1 : 1;
    const color=colors[i%colors.length];
    // Soft local zones around registered members; no inferred topographic distance or new links.
    for(const p of members){const [cx,cy]=project([p.x+nodeWidth/2,p.y+nodeHeight/2]);const radius=Math.max(38,Math.min(112,150*s+33));if(cx+radius<0||cx-radius>w||cy+radius<0||cy-radius>h)continue;
      const grad=edgeCtx.createRadialGradient(cx,cy,0,cx,cy,radius);grad.addColorStop(0,color+(dark?'24':'1f'));grad.addColorStop(.48,color+(dark?'10':'10'));grad.addColorStop(1,color+'00');edgeCtx.fillStyle=grad;edgeCtx.fillRect(cx-radius,cy-radius,radius*2,radius*2);}
  }
  edgeCtx.globalAlpha=1;
  edgeCtx.font='500 11px system-ui,"Noto Sans CJK SC",sans-serif';
  // Quiet year ruler. Chronological columns are ordinal, not proportional time.
  let lastTick=-80;
  for(const time of layout.times){const [x]=project([time.x+nodeWidth/2,0]);const tw=edgeCtx.measureText(time.label).width;if(x<12||x>w-20||x<lastTick+12)continue;lastTick=x+tw/2;
    edgeCtx.strokeStyle=palette.dotted;edgeCtx.globalAlpha=.6;edgeCtx.lineWidth=1;edgeCtx.setLineDash([1,6]);edgeCtx.beginPath();edgeCtx.moveTo(x,157);edgeCtx.lineTo(x,h-85);edgeCtx.stroke();edgeCtx.setLineDash([]);edgeCtx.globalAlpha=1;edgeCtx.fillStyle=palette.muted;edgeCtx.textAlign='center';edgeCtx.fillText(time.label,x,153);}
  edgeCtx.restore();
  displayedEdges=visibleRelationships();
  const connected=new Set(displayedEdges.flatMap(e=>[e.source,e.target]));
  const unlinked=selectedNodes.filter(n=>!connected.has(n.id));
  const truly=unlinked.filter(n=>visibleState(n,connected)==='isolated');
  const isoBtn=$('unlinked-toggle');isoBtn.textContent=T('未连接知识')+' '+unlinked.length;isoBtn.setAttribute('aria-label',T('查看未连接知识')+' '+unlinked.length);
  for(const e of displayedEdges){
    let raw=overviewGeometry(e);
    const points=raw.map(project);
    if(points.every(p=>p[0]<-10)||points.every(p=>p[0]>w+10)||points.every(p=>p[1]<-10)||points.every(p=>p[1]>h+10))continue;
    const highlighted=state.edge===e.id||pathSet.has(e.id)||state.selected===e.source||state.selected===e.target;
    const net=nodeById.get(e.source).network===nodeById.get(e.target).network?nodeById.get(e.source).network:"both";
    const rc=routeColor(nodeById.get(e.source)),nav=e.type==="navigation",candidate=isCandidate(e),isBranch=branch(e);
    edgeCtx.strokeStyle=highlighted?palette.active:candidate?palette.both:rc;
    edgeCtx.globalAlpha=highlighted?1:state.selected?.22:e.type==="proposal_dependency"?.58:e.type==="question_context"?.73:candidate?.78:isBranch?.88:.97;
    if(previewNodes&&!highlighted){edgeCtx.globalAlpha*=previewNodes.has(e.source)&&previewNodes.has(e.target)?1:.16;}
    edgeCtx.lineWidth=highlighted?3.4:e.type==="proposal_dependency"?1.35:candidate?1.6:isBranch?1.9:2.55;edgeCtx.setLineDash(candidate?[2,5]:isBranch?[7,4]:[]);edgeCtx.lineJoin="round";edgeCtx.lineCap="round";
    const trace=()=>{edgeCtx.beginPath();edgeCtx.moveTo(...points[0]);for(let k=1;k<points.length-1;k++){const p=points[k],a=points[k-1],b=points[k+1],r=Math.min(10,Math.hypot(p[0]-a[0],p[1]-a[1])*.42,Math.hypot(p[0]-b[0],p[1]-b[1])*.42);edgeCtx.arcTo(p[0],p[1],b[0],b[1],r);}edgeCtx.lineTo(...points.at(-1));};
    const stroke=edgeCtx.strokeStyle,lw=edgeCtx.lineWidth,alpha=edgeCtx.globalAlpha;
    if(!candidate&&!isBranch){edgeCtx.strokeStyle=dark?'#101b29':'#f3f7f5';edgeCtx.lineWidth=lw+2.2;edgeCtx.globalAlpha=alpha*.73;trace();edgeCtx.stroke();}
    edgeCtx.strokeStyle=stroke;edgeCtx.lineWidth=lw;edgeCtx.globalAlpha=alpha;trace();edgeCtx.stroke();
    if(e.direction!=="undirected"){
      const b=points.at(-1),a=[...points.slice(0,-1)].reverse().find(p=>Math.hypot(p[0]-b[0],p[1]-b[1])>1);
      if(a){const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len,off=mode==="overview"?10:Math.min(len*.65,(Math.abs(ux)*nodeWidth+Math.abs(uy)*nodeHeight)*s/2+3),tx=b[0]-ux*off,ty=b[1]-uy*off;
      if(len>off+6){edgeCtx.setLineDash([]);edgeCtx.beginPath();edgeCtx.moveTo(tx-ux*5-uy*3,ty-uy*5+ux*3);edgeCtx.lineTo(tx,ty);edgeCtx.lineTo(tx-ux*5+uy*3,ty-uy*5-ux*3);edgeCtx.stroke();}}
    }
    drawn.push({id:e.id,points});
  }
  edgeCtx.globalAlpha=1;
  const next=new Map();
  const priority=n=>n.id===state.selected?120:n.milestone?110:n.future?100:n.frontier?95:n.key?85:keySet.has(n.id)?60:0;
  const order=[...selectedNodes].sort((a,b)=>priority(b)-priority(a)||a.id.localeCompare(b.id));
  const labelKey=[uiLang,w,h,s.toFixed(5),Math.round(state.x/12),Math.round(state.y/12),state.selected,selectedNodes.map(n=>n.id).join('|')].join('~');
  if(mode==='overview'&&layout.labelKey!==labelKey){
    layout.labelKey=labelKey;layout.labelPlan=new Map();const occupied=[];
    const dots=selectedNodes.map(n=>{const p=layout.positions.get(n.id);return {id:n.id,x:s*(p.x+nodeWidth/2),y:s*(p.y+nodeHeight/2)};});
    edgeCtx.font='600 12.5px system-ui,"Noto Sans CJK SC",sans-serif';
    const minX=Math.min(...dots.map(d=>d.x)),maxX=Math.max(...dots.map(d=>d.x)),minY=Math.min(...dots.map(d=>d.y)),maxY=Math.max(...dots.map(d=>d.y));
    for(const n of order){const p=layout.positions.get(n.id),cx=s*(p.x+nodeWidth/2),cy=s*(p.y+nodeHeight/2);if(selectedNodes.length>120&&(cx+state.x<-180||cx+state.x>w+180||cy+state.y<-180||cy+state.y>h+180))continue;let lines=[],line='';
      // At overview scale, retain complete short titles and wrap longer English labels.
      const chunks=uiLang==='en'?n.title.split(/(?<=\s)/):Array.from(n.title);
      for(const ch of chunks){if(edgeCtx.measureText(line+ch).width>160&&line){lines.push(line.trim());line=ch;}else line+=ch;}if(line)lines.push(line.trim());
      if(lines.length>3){lines=lines.slice(0,3);lines[2]+='…';}
      const tw=Math.ceil(Math.max(...lines.map(t=>edgeCtx.measureText(t).width)))+18,th=lines.length*16+10;
      const opts=[];for(const d of [10,18,30,44,62,84,110])opts.push([cx-tw/2,cy-th-d],[cx-tw/2,cy+d],[cx+d,cy-th/2],[cx-tw-d,cy-th/2]);
      const boundsCost=r=>Math.max(0,minX-75-r[0])+Math.max(0,r[2]-maxX-75)+Math.max(0,minY-35-r[1])+Math.max(0,r[3]-maxY-35)+8*(Math.max(0,8-r[0]-state.x)+Math.max(0,r[2]+state.x-w+64)+Math.max(0,174-r[1]-state.y)+Math.max(0,r[3]+state.y-h+100));
      const lineCost=r=>{if(selectedNodes.length>120||drawn.length>180)return 0;let cost=0;const [x1,y1,x2,y2]=[r[0]+state.x+5,r[1]+state.y+4,r[2]+state.x-5,r[3]+state.y-4];for(const e of drawn){for(let i=1;i<e.points.length;i++){const a=e.points[i-1],b=e.points[i];if(Math.max(a[0],b[0])<x1||Math.min(a[0],b[0])>x2||Math.max(a[1],b[1])<y1||Math.min(a[1],b[1])>y2)continue;cost+=24;}}return cost;};
      const r=opts.map(([x,y])=>[x,y,x+tw,y+th]).map(r=>({r,cost:boundsCost(r)+lineCost(r)})).sort((a,b)=>a.cost-b.cost).map(v=>v.r).find(r=>((cx+state.x<0||cx+state.x>w||cy+state.y<174||cy+state.y>h-100)||(r[0]+state.x>=6&&r[2]+state.x<=w-64&&r[1]+state.y>=174&&r[3]+state.y<=h-100))&&!occupied.some(z=>r[0]<z[2]+4&&r[2]+4>z[0]&&r[1]<z[3]+4&&r[3]+4>z[1])&&!dots.some(d=>d.x>r[0]-6&&d.x<r[2]+6&&d.y>r[1]-6&&d.y<r[3]+6));
      if(r){occupied.push(r);layout.labelPlan.set(n.id,{text:lines.join('\n'),left:r[0]-cx+9,top:r[1]-cy+9,w:tw,h:th});}
    }
  }
  if(mode==='overview'){
    edgeCtx.save();edgeCtx.strokeStyle=palette.muted;edgeCtx.lineWidth=.65;edgeCtx.globalAlpha=.56;edgeCtx.setLineDash([1,3]);
    for(const n of order){const q=layout.labelPlan.get(n.id);if(!q)continue;const p=layout.positions.get(n.id),[cx,cy]=project([p.x+nodeWidth/2,p.y+nodeHeight/2]);const l=cx+q.left-9,t=cy+q.top-9,r=l+q.w,b=t+q.h;const ex=Math.max(l,Math.min(r,cx)),ey=Math.max(t,Math.min(b,cy)),d=Math.hypot(ex-cx,ey-cy);if(d<27)continue;edgeCtx.beginPath();edgeCtx.moveTo(cx+(ex-cx)*8/d,cy+(ey-cy)*8/d);edgeCtx.lineTo(ex,ey);edgeCtx.stroke();}edgeCtx.restore();
  }
  for(const n of order){
    const p=layout.positions.get(n.id), [positionX,positionY]=project([p.x,p.y]);
    const x=mode==="overview"?positionX+nodeWidth*s/2-9:positionX,y=mode==="overview"?positionY+nodeHeight*s/2-9:positionY;
    // Keep a generous offscreen buffer; never cull a label at the edge of the viewport.
    if(x < -nodeWidth*s-260 || x>w+260 || y < -nodeHeight*s-220 || y>h+220)continue;
    const width=mode==="overview"?18:nodeWidth,height=mode==="overview"?18:mode==="detail"?nodeHeight:150;
    let card=visibleCards.get(n.id);if(!card){card=makeButton(n.title,()=>showNode(n.id));cards.append(card);}
    const linkState=visibleState(n,connected);
    card.className="station "+mode+(n.id===state.selected?" selected":"")+(mode==="overview"&&priority(n)>=60?" major":"")+(n.future?" future":"")+" "+linkState+(n.original?.event_id&&n.year==null?" question-context":"");
    card.classList.toggle('route-muted',!!previewNodes&&!previewNodes.has(n.id)&&n.id!==state.selected);card.classList.toggle('route-focus',!!previewNodes&&previewNodes.has(n.id));
    card.style.setProperty("--node",routeColor(n));card.dataset.net=n.network;card.dataset.node=n.id;card.dataset.frontier=String(!!n.frontier);card.title=n.title+(n.original?.event_id&&n.year==null? (uiLang==="en"?" · Undated question context; positioned by its research event":" · 问题背景（未定年），靠近对应研究") : "")+(linkState==='linked'?'':' · '+T(linkState==='isolated'?'关系未登记':'关系被筛选隐藏'));card.setAttribute('aria-label',card.title);
    const key=(mode==='overview'?labelKey:mode+'|'+uiLang)+'|'+linkState;
    if(card.dataset.renderKey!==key){card.dataset.renderKey=key;card.dataset.mode=mode;
      if(mode==='overview'){card.replaceChildren(element('i',undefined,'point'));const q=layout.labelPlan.get(n.id);if(q){const tag=element('strong',q.text,'placed');Object.assign(tag.style,{left:q.left+'px',top:q.top+'px',width:q.w+'px',height:q.h+'px',transform:'none'});card.append(tag);}else{const tag=element('strong',String(selectedNodes.findIndex(x=>x.id===n.id)+1),'collapsed-label');tag.title=uiLang==='en'?'Label collapsed; hover or select to read':'标签已折叠；悬停或选中阅读';card.append(tag);}}
      else{card.replaceChildren(element('small',formatDate(n)+' · '+role(n)+(linkState==='linked'?'':' · '+T(linkState==='isolated'?'独立知识':'关系被筛选隐藏'))),element('b',n.title));if(mode==='detail')card.append(element('span',trunc(n.body,135)));
        const gap=languageGap(n);if(gap){const flag=element('i',gap.toUpperCase(),'lang-flag');flag.title=T("此条目缺当前语言译文，显示原文");card.append(flag);}}
    }
    card.style.width=width+'px';card.style.height=height+'px';card.style.setProperty('--title-size',Math.max(16,12/s)+'px');card.style.setProperty('--body-size',Math.max(13,11/s)+'px');card.style.transform='translate('+x+'px,'+y+'px)'+(mode==='overview'?'':' scale('+s+')');next.set(n.id,card);
  }
  for(const [id,card] of visibleCards) if(!next.has(id))card.remove();
  visibleCards=next; $("scale").value=Math.round(s*100)+"%";const lod=$("lod-caption");if(lod)lod.textContent=uiLang==="en"?({overview:"Overview",normal:"Titles",detail:"Details"}[mode]):({overview:"概览",normal:"节点",detail:"详情"}[mode]);toggle("empty",!selectedNodes.length);
  $("map-sub").textContent=uiLang==="en"?`${selectedNodes.length} nodes · ${displayedEdges.length} relations · ${displayedEdges.filter(e=>!branch(e)).length} main / ${displayedEdges.filter(branch).length} branch · line style ≠ evidence strength`:`${selectedNodes.length} 个知识节点 · ${displayedEdges.length} 条关系 · ${displayedEdges.filter(e=>!branch(e)).length} 主线 / ${displayedEdges.filter(branch).length} 支路 · 线型不代表证据等级`;
  {const badge=bilingualBadge(topic);if(badge)$("map-sub").append("  ",badge);const count=selectedNodes.filter(n=>!layout.labelPlan?.has(n.id)).length;if(mode==='overview'&&count)$("map-sub").append(uiLang==='en'?` · ${count} numbered labels; hover or select to read`:` · ${count} 个编号折叠标签；悬停或选中阅读`);}
  if(!$('unlinked-list').hidden){const signature=uiLang+'|'+unlinked.map(n=>n.id+visibleState(n,connected)).join('|');if($('unlinked-list').dataset.signature!==signature){const list=$('unlinked-list');list.dataset.signature=signature;list.replaceChildren(element('h3',T('未连接知识')+' · '+unlinked.length),element('p',T('独立节点不等于无价值'),'muted'));for(const n of unlinked){const b=makeButton(n.title,()=>{$('unlinked-list').hidden=true;$('unlinked-toggle').setAttribute('aria-expanded','false');showNode(n.id,true);});b.append(element('small',T(visibleState(n,connected)==='isolated'?'关系未登记':'关系被筛选隐藏')));list.append(b);}if(!unlinked.length)list.append(element('p',T('当前视图没有未连接节点。')));}}
  drawMini(w,h);mapsSidebar();
  window.rlaMetrics={...window.rlaMetrics,paintMs:performance.now()-begin,drawnCards:next.size,scale:s,camera:{x:state.x,y:state.y}};
}
function drawMini(w,h){
  const mw=mini.clientWidth,mh=mini.clientHeight; if(!mw||!mh)return;
  const ctx=plane(mini,mw,mh);
  const scale=Math.min((mw-12)/layout.width,(mh-10)/layout.height);
  const x=(mw-layout.width*scale)/2,y=(mh-layout.height*scale)/2;
  miniModel={scale,x,y};
  for(const e of displayedEdges){const ps=overviewGeometry(e);const net=nodeById.get(e.source).network===nodeById.get(e.target).network?nodeById.get(e.source).network:"both";ctx.strokeStyle=isCandidate(e)?palette.both:routeColor(nodeById.get(e.source));ctx.setLineDash(branch(e)?[2,2]:[]);ctx.globalAlpha=.82;ctx.lineWidth=branch(e)?.85:1.2;ctx.beginPath();ps.forEach(([px,py],i)=>i?ctx.lineTo(x+px*scale,y+py*scale):ctx.moveTo(x+px*scale,y+py*scale));ctx.stroke();}ctx.globalAlpha=1;ctx.setLineDash([]);
  for(const n of selectedNodes){const p=layout.positions.get(n.id);ctx.fillStyle=routeColor(n);ctx.beginPath();ctx.arc(x+(p.x+nodeWidth/2)*scale,y+(p.y+nodeHeight/2)*scale,1.3,0,Math.PI*2);ctx.fill();}
  ctx.strokeStyle=palette.active;ctx.lineWidth=1.5;
  ctx.strokeRect(x-state.x/state.scale*scale,y-state.y/state.scale*scale,w/state.scale*scale,h/state.scale*scale);
}
function miniMove(e){
  ui6CancelCamera();
  const v=viewport(), b=mini.getBoundingClientRect(),m=miniModel;
  if(!m)return;
  const x=(e.clientX-b.left-m.x)/m.scale,y=(e.clientY-b.top-m.y)/m.scale;
  state.x=v.w/2-x*state.scale;state.y=v.h/2-y*state.scale;drawSoon();
}
function hitEdge(x,y){
  let choice, shortest=8;
  for(const {id,points} of drawn) for(let i=1;i<points.length;i++){
    const [a,b]=[points[i-1],points[i]];
    const d=a[0]===b[0]?(y>=Math.min(a[1],b[1])&&y<=Math.max(a[1],b[1])?Math.abs(x-a[0]):Infinity)
      :(x>=Math.min(a[0],b[0])&&x<=Math.max(a[0],b[0])?Math.abs(y-a[1]):Infinity);
    if(d<shortest){shortest=d;choice=id;}
  }
  return choice;
}
function setPathEndpoint(id, field){
  toggle("time-panel",true); $("filters").setAttribute("aria-expanded","true"); $(field).value=id;
}
function pathBetween(a,b){
  if(!nodeById.has(a)||!nodeById.has(b)){status(T("请使用当前专题的节点 ID，或从详情设置两端。"));return;}
  const adj=new Map(topic.nodes.map(n=>[n.id,[]]));
  for(const e of (topic.allEdges||topic.edges)){
    if(!evidencePath(e)&&!$("path-context").checked)continue;
    adj.get(e.source).push([e.target,e.id]);
    if(e.direction==="undirected")adj.get(e.target).push([e.source,e.id]);
  }
  const waiting=[a], seen=new Map([[a,[null,null]]]);
  for(let i=0;i<waiting.length&&!seen.has(b);i++)for(const [next,id] of adj.get(waiting[i]))
    if(!seen.has(next)){seen.set(next,[waiting[i],id]);waiting.push(next);}
  if(!seen.has(b)){state.path=null;refresh(false);status(T("未找到符合已登记方向与所选关系范围的路径。"));return;}
  const nodes=[b],edges=[];
  let current=b;
  while(current!==a){const [prior,id]=seen.get(current);nodes.push(prior);edges.push(id);current=prior;}
  revealEdges(edges.map(id=>edgeById.get(id)));state.path={nodes,edges};state.selected=b;state.edge=null;
  refresh(true);status(T("找到 ")+edges.length+T(" 条已登记关系。路径本身不证明科学因果。"));
}
function search(){
  const q=$("search").value.toLowerCase().trim(), list=$("results");
  list.replaceChildren(); if(!q){toggle("results",false);return;}
  const candidates=[];
  for(const [i,t] of topics().entries()) {
    const sources=new Map(t.sources.map(s=>[s.id,s.title]));
    for(const n of t.nodes){
      const priority=(n.id+" "+n.title+" "+(n.rawTitle||"")).toLowerCase().includes(q);
      if(priority||(n.body+" "+(n.rawBody||"")+" "+n.source_ids.map(id=>sources.get(id)).join(" ")).toLowerCase().includes(q)) candidates.push({i,n,priority});
    }
  }
  candidates.sort((a,b)=>Number(b.priority)-Number(a.priority)||Number(b.i===state.index)-Number(a.i===state.index));
  for(const {i,n} of candidates.slice(0,14)){
    const button=makeButton(n.title,()=>{
      if(i!==state.index)changeTopic(i);
      toggle("results",false);$("search").value=n.title;showNode(n.id,true);
    });
    button.append(element("small",topics()[i].title+" · "+formatDate(n)));
    list.append(button);
  }
  if(!candidates.length)list.append(element("p",T("没有匹配节点。"),"muted"));
  toggle("results",true);
}
function download(name,text,mime){
  const a=element("a"),url=URL.createObjectURL(new Blob([text],{type:mime}));
  a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function renderOpportunities(){
 const pane=$("opportunities");pane.replaceChildren();
 const records=topic.opportunities?.length?topic.opportunities:topic.applications?.length?topic.applications:topic.nodes.filter(n=>n.future||/application|opportunit|research_task/.test(n.kind));
 for(const [i,item] of records.entries()){
   const post=element('article',undefined,item.future?'future':'');const header=element('div');header.append(element('span',String(i+1).padStart(2,'0'),'opp-num'),element('span',semantic(words(item.status)||T('待复核')),'badge'));
   const full=words(item.body||item.summary||item.action), paragraphs=full.split(/\n+/).filter(Boolean);const first=paragraphs[0]||full;const stop=first.search(/[。！？]/);let summary=stop>=0?first.slice(0,stop+1):first; if(summary.length>210)summary=summary.slice(0,210)+'…';
   post.append(header,element('h2',words(item.title||item.question)));
   if(!renderPlan(post,item,true)){post.append(element('p',summary,'opp-text'));
   if(summary!==full){const detail=element('details');detail.append(element('summary',T('完整研究建议')));for(const line of paragraphs){let p=element('p',line,'opp-paragraph');detail.append(p);}post.append(detail);}}
   originalNote(item,post,[["body",item.rawBody]]);
   if(item.source_ids?.length){const details=element('details');details.append(element('summary',T('查看证据')+' · '+item.source_ids.length));sourceList(item.source_ids,details);post.append(details);}
   const buttons=element('div',undefined,'opp-footer');
   if(nodeById.has(item.id))buttons.append(makeButton(T('定位到地图'),()=>showNode(item.id,true)));
   for(const id of item.depends_on||[]){
     const node=nodeById.get(id), edge=edgeById.get(id);
     if(node)buttons.append(makeButton(node.title,()=>showNode(id,true)));
     else if(edge&&isRelation(edge)){
       const a=nodeById.get(edge.source), b=nodeById.get(edge.target);
       buttons.append(makeButton(trunc(a.title+" → "+b.title,66),()=>showEdge(edge,true)));
     }
   }
   if(buttons.childElementCount)post.append(buttons);pane.append(post);
 }
 if(!pane.childElementCount){const box=element('article');box.append(element('p',T('尚未登记满足研究条件的候选。'),'muted'));pane.append(box);}
}
function installTopics(){
  $("topic").replaceChildren();
  topics().forEach((t,i)=>makeOption($("topic"),i,localized(t,["title"]).title));
}
$("topic").addEventListener("change",e=>changeTopic(Number(e.target.value)));
$("tabs").addEventListener("click",e=>{
  const tab=e.target.closest("[data-network]"); if(!tab)return;
  state.view=tab.dataset.network; state.path=null;state.selected=null;state.edge=null;refresh(false);
});
$("mode").addEventListener("change",e=>{state.mode=e.target.value;refresh(false);if(state.mode==="detail"&&state.scale<.76)zoom(.76/state.scale);});
$("route").addEventListener("change",e=>{state.route=e.target.value;state.selected=null;state.path=null;expanded=null;refresh(true);});
$("front").addEventListener("click",()=>{
  state.frontier=!state.frontier;state.selected=null;state.path=null;refresh(true);
});
$("filters").addEventListener("click",()=>{
  const show=$("time-panel").hidden;toggle("time-panel",show);$("filters").setAttribute("aria-expanded",String(show));
});
$("stage").addEventListener("change",e=>{
  const range=(topic.stages||[]).find(s=>s.id===e.target.value);
  state.start=range?.start??null;state.end=range?.end??null;state.selected=null;state.path=null;refresh(true);
});
$("time").addEventListener("click",()=>{
  const start=$("start-year").value,end=$("end-year").value;
  if(start&&end&&Number(start)>Number(end)){status(T("起年不能晚于止年。"));return;}
  state.start=start?Number(start):null;state.end=end?Number(end):null;state.selected=null;state.path=null;refresh(true);
});
$("reset").addEventListener("click",()=>{
  Object.assign(state,{route:"",start:null,end:null,frontier:false,selected:null,edge:null,path:null,folded:new Set()});
  expanded=null;refresh(true);status(T("已重置筛选。"));
});
$("time-panel").addEventListener("submit",e=>{e.preventDefault();pathBetween($("path-from").value.trim(),$("path-to").value.trim());});
$("search").addEventListener("input",search);
$("search").addEventListener("keydown",e=>{
  if(e.key==="Escape")toggle("results",false);
  if(e.key==="Enter")$("results").querySelector("button")?.click();
});
document.addEventListener("click",e=>{if(!e.target.closest(".search"))toggle("results",false);});
$("fit").onclick=fit;$("plus").onclick=()=>zoom(1.2);$("minus").onclick=()=>zoom(1/1.2);
$("inspector-toggle").onclick=()=>{
  const off=$("workspace").classList.toggle("inspector-off");
  $("inspector-toggle").setAttribute("aria-expanded",String(!off));if(off){state.selected=null;state.edge=null;renderDetail();}drawSoon();
};
$("drawer-close").onclick=()=>{$("workspace").classList.add("inspector-off");$("inspector-toggle").setAttribute("aria-expanded","false");state.selected=null;state.edge=null;renderDetail();drawSoon();};
$("theme").onclick=()=>{
  const dark=document.body.dataset.theme!=="dark";document.body.dataset.theme=dark?"dark":"light";
  $("theme").textContent=T(dark?"浅色":"深色");
  try{localStorage.setItem("rla-atlas-maps-theme",document.body.dataset.theme);}catch{}
  applyPalette();drawSoon();
};
$("full").onclick=async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}
  catch{status(T("浏览器拒绝了全屏。可保留当前视图继续查看。"));}
};
let drag;
map.addEventListener("pointerdown",e=>{
  ui6CancelCamera();
  if(e.target.closest(".station,#unlinked-list")||e.button!==0)return;
  drag={x:e.clientX,y:e.clientY,oldX:state.x,oldY:state.y,id:e.pointerId};
  map.setPointerCapture(e.pointerId);map.classList.add("dragging");
});
map.addEventListener("pointermove",e=>{
  if(drag?.id!==e.pointerId)return;
  state.x=drag.oldX+e.clientX-drag.x;state.y=drag.oldY+e.clientY-drag.y;drawSoon();
});
map.addEventListener("pointerup",e=>{
  if(drag?.id!==e.pointerId)return;
  if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<4){
    const b=map.getBoundingClientRect(),id=hitEdge(e.clientX-b.left,e.clientY-b.top);
    if(id){state.edge=id;state.selected=null;openInspector();renderDetail();drawSoon();}else if(state.selected||state.edge||state.path){state.selected=null;state.edge=null;state.path=null;$("workspace").classList.add("inspector-off");$("inspector-toggle").setAttribute("aria-expanded","false");renderDetail();drawSoon();}
  }
  drag=null;map.classList.remove("dragging");
});
map.addEventListener("pointercancel",()=>{drag=null;map.classList.remove("dragging");});
map.addEventListener("wheel",e=>{
  if(e.target.closest("#unlinked-list"))return; e.preventDefault();const b=map.getBoundingClientRect();zoom(Math.exp(-e.deltaY*.0014),e.clientX-b.left,e.clientY-b.top);
},{passive:false});
map.addEventListener("keydown",e=>{
  ui6CancelCamera();
  if(e.target!==map)return;
  const offsets={ArrowRight:[-45,0],ArrowLeft:[45,0],ArrowDown:[0,-45],ArrowUp:[0,45]};
  if(offsets[e.key]){e.preventDefault();state.x+=offsets[e.key][0];state.y+=offsets[e.key][1];drawSoon();}
  if(["+","="].includes(e.key))zoom(1.2);
  if(e.key==="-")zoom(1/1.2);
  if(e.key==="0")fit();
});
mini.addEventListener("pointerdown",e=>{mini.setPointerCapture(e.pointerId);miniMove(e);});
mini.addEventListener("pointermove",e=>{if(mini.hasPointerCapture(e.pointerId))miniMove(e);});
mini.addEventListener("keydown",e=>{if(e.key==="Enter")fit();});
$("import").addEventListener("change",async e=>{
  const file=e.target.files[0];
  $("file-caption").dataset.filename=file?.name||"";$("file-caption").textContent=file?.name||T("未选择文件");
  if(!file||!file.size){$("import-status").textContent=T("没有读入内容，现有地图已保留。");return;}
  try{
    if(file.size>20*1024*1024)throw new Error(T("文件大于 20 MiB，请先检查内容范围。"));
    const body=await file.text();
    if(!body.trim())throw new Error(T("文件无有效文本。"));
    if(file.name.toLowerCase().endsWith(".json")){
      const input=parseText(body);
      if(input&&typeof input==="object"&&!Array.isArray(input)&&!("topics" in input)&&!("nodes" in input)){
        $("research-input").value=body;
        $("import-status").textContent=T("技术或研究 JSON 已作为任务文本打开。");
        return;
      }
      const data=parse(input);
      delete data.bilingualAudit;catalog=data;showPrivateLogo();topicCache=null;sessions.clear();installTopics();state.view="both";changeTopic(0,false);
      $("import-status").textContent=T("已读入 ")+data.topics.length+T(" 个专题。");
      status(T("已打开本地图谱。"));
    }else{
      $("research-input").value=body;$("import-status").textContent=T("本地文本已就绪，可导出给 Agent。此操作不执行科研分析。");
    }
  }catch(error){$("import-status").textContent=T("未替换现有资料。 ")+error.message;}
  finally{e.target.value="";}
});
$("task-export").onclick=()=>{
  const input=$("research-input").value.trim();
  if(!input){$("import-status").textContent=T("请先输入研究问题或技术说明。");return;}
  download("rla-agent-task.md","# RLA 科研探索输入\n\n"+input+"\n\n## 期望交付\n\n请使用 Research Logic Atlas Skill，先拆实际目标、能力与读出，查来源，分别构建科学和技术网络，提出决策与停止条件，并保存可复核 JSON。当前专题："+topic.title+"\n专题 ID："+topic.id+"\n图谱修订："+catalog.revision+"\n\n如仅从既有网络出发，执行 A（未来研究方向）。若输入了新技术，执行 B（先登记核实能力与冻结网络，再独立匹配后核查作者建议）。\n","text/markdown;charset=utf-8");
  $("import-status").textContent=T("已将输入准备为本地任务文件。请核对私有资料后再交给 Agent。");
};
$("graph-export").onclick=()=>download("rla-research-map.json",JSON.stringify(catalog,null,2)+"\n","application/json");
try{if(localStorage.getItem("rla-atlas-maps-theme")==="light"){document.body.dataset.theme="light";}}catch{}
const sessionKey=()=>["rla-map-atlas-maps-preview",catalog.title,catalog.revision,topics()[0].id].join(":");
let resumeIndex=0;
try{
  const saved=JSON.parse(localStorage.getItem(sessionKey()));
  if(saved && topics()[saved.index]){
    resumeIndex=saved.index;
    sessions.set(resumeIndex,{...saved, folded:new Set(saved.folded)});
  }
}catch{}
addEventListener("pagehide",()=>{
  try{localStorage.setItem(sessionKey(),JSON.stringify({...state,folded:[...state.folded],expanded}));}catch{}
});

function setRoutePreview(id){
 if(id && !topic.routes?.some(r=>r.id===id))id='';
 if(routePreviewId===id)return;
 routePreviewId=id;const route=topic.routes?.find(r=>r.id===id);const el=$('route-preview-label');
 el.hidden=!route||state.view==='explore';el.textContent=route?(uiLang==='en'?'Preview · ':'预览 · ')+route.title:'';
 for(const b of document.querySelectorAll('.route-item'))b.classList.toggle('previewing',!!id&&b.dataset.routeId===id);
 drawSoon();
}
function installResizableSidebar(){
 const main=document.querySelector('main'),handle=$('side-resizer');let preferred=310,dragSide=null;
 try{const v=Number(localStorage.getItem('rla-atlas-sidebar-width'));if(v>=220&&v<=560)preferred=v;}catch{}
 const bounds=()=>({min:220,max:Math.max(220,Math.min(560,Math.floor(innerWidth*.48),innerWidth-465))});
 function applyWidth(value,keepCenter=true,save=false){
  const {min,max}=bounds(),w=Math.max(min,Math.min(max,Math.round(value))),old=map.clientWidth;
  if(keepCenter)ui6CancelCamera();
  main.style.setProperty('--sidebar-width',w+'px');
  const next=map.clientWidth;if(keepCenter&&old&&next&&old!==next){state.x+=(next-old)/2;drawSoon();}
  handle.setAttribute('aria-valuemin',String(min));handle.setAttribute('aria-valuemax',String(max));handle.setAttribute('aria-valuenow',String(w));
  handle.setAttribute('aria-valuetext',w+(uiLang==='en'?' pixels':' 像素'));
  if(save){preferred=w;try{localStorage.setItem('rla-atlas-sidebar-width',String(w));}catch{}}
  return w;
 }
 function lang(){const t=uiLang==='en'?'Resize navigation. Drag, use arrow keys, or double-click to reset.':'调整导航宽度：拖动、方向键调整，双击恢复默认。';handle.title=t;handle.setAttribute('aria-label',t);handle.setAttribute('aria-valuetext',handle.getAttribute('aria-valuenow')+(uiLang==='en'?' pixels':' 像素'));}
 applyWidth(preferred,false);lang();fit();
 handle.addEventListener('pointerdown',e=>{if(e.button!==0||innerWidth<=720)return;e.preventDefault();setRoutePreview('');handle.focus({preventScroll:true});dragSide={id:e.pointerId,x:e.clientX,w:Number(handle.getAttribute('aria-valuenow'))};handle.setPointerCapture(e.pointerId);main.classList.add('resizing');});
 handle.addEventListener('pointermove',e=>{if(dragSide?.id!==e.pointerId)return;applyWidth(dragSide.w+e.clientX-dragSide.x);});
 function finish(e){if(dragSide?.id!==e.pointerId)return;dragSide=null;main.classList.remove('resizing');applyWidth(Number(handle.getAttribute('aria-valuenow')),true,true);}
 handle.addEventListener('pointerup',finish);handle.addEventListener('pointercancel',finish);handle.addEventListener('lostpointercapture',finish);
 handle.addEventListener('dblclick',e=>{e.preventDefault();applyWidth(310,true,true);});
 handle.addEventListener('keydown',e=>{const w=Number(handle.getAttribute('aria-valuenow'));let next;switch(e.key){case 'ArrowLeft':next=w-(e.shiftKey?48:16);break;case 'ArrowRight':next=w+(e.shiftKey?48:16);break;case 'Home':next=bounds().min;break;case 'End':next=bounds().max;break;case 'Enter':next=310;break;default:return;}e.preventDefault();applyWidth(next,true,true);});
 addEventListener('resize',()=>applyWidth(preferred));
 $('lang-zh').addEventListener('click',lang);$('lang-en').addEventListener('click',lang);
}

staticLanguage();showPrivateLogo();applyPalette();installTopics();changeTopic(resumeIndex,false);
$("edge-mode").value=edgeMode;$("edge-mode").addEventListener("change",e=>{edgeMode=e.target.value;renderDetail();drawSoon();});
$('unlinked-toggle').onclick=()=>{const el=$('unlinked-list');el.hidden=!el.hidden;$('unlinked-toggle').setAttribute('aria-expanded',String(!el.hidden));drawSoon();};
document.addEventListener('click',e=>{if(!e.target.closest('#unlinked-list,#unlinked-toggle')){$('unlinked-list').hidden=true;$('unlinked-toggle').setAttribute('aria-expanded','false');}});
function changeLanguage(lang){uiLang=lang;try{localStorage.setItem('rla-atlas-maps-language',lang);}catch{}staticLanguage();topicCache=null;const index=state.index,stage=$('stage').value;installTopics();changeTopic(index,true);$('stage').value=stage;for(const card of visibleCards.values())card.dataset.renderKey='';refresh(false);$('status').textContent='';$('import-status').textContent=T('可打开 MD、TXT 或符合知识图谱格式的 JSON。调研由智能助手开展。');if($('search').value)search();}
$("lang-zh").onclick=()=>changeLanguage('zh');$("lang-en").onclick=()=>changeLanguage('en');
new ResizeObserver(drawSoon).observe(map);

function installDetailResizer(){
 const main=document.querySelector('main'),ws=$('workspace'),panel=$('inspector');
 const handle=element('div');handle.id='detail-resizer';handle.tabIndex=0;handle.setAttribute('role','separator');handle.setAttribute('aria-orientation','vertical');handle.setAttribute('aria-controls','inspector');ws.append(handle);
 const lod=element('div');lod.id='lod-caption';document.querySelector('.scale-tools').append(lod);
 let preferred=420,d=null;try{const v=Number(localStorage.getItem('rla-atlas-detail-width'));if(v>=260&&v<=680)preferred=v;}catch{}
 const bounds=()=>({min:Math.min(300,Math.max(220,ws.clientWidth-92)),max:Math.max(300,Math.min(680,ws.clientWidth-180))});
 function apply(v,save=false){const {min,max}=bounds(),width=Math.max(min,Math.min(max,Math.round(v)));main.style.setProperty('--inspector-width',width+'px');if(!ws.classList.contains('inspector-off')&&state.selected&&layout.positions.has(state.selected)){const p=layout.positions.get(state.selected),limit=panel.getBoundingClientRect().left-map.getBoundingClientRect().left-36;const right=state.x+(p.x+nodeWidth)*state.scale;if(limit>100&&right>limit){state.x-=right-limit;drawSoon();}}handle.setAttribute('aria-valuemin',String(min));handle.setAttribute('aria-valuemax',String(max));handle.setAttribute('aria-valuenow',String(width));if(save){preferred=width;try{localStorage.setItem('rla-atlas-detail-width',String(width));}catch{}}return width;}
 function lang(){const t=uiLang==='en'?'Resize details: drag, arrow keys, double-click to reset.':'调整详情宽度：拖动、方向键调整，双击恢复。';handle.title=t;handle.setAttribute('aria-label',t);}
 apply(preferred);lang();
 handle.addEventListener('pointerdown',e=>{if(e.button!==0||innerWidth<=720)return;e.preventDefault();ui6CancelCamera();d={id:e.pointerId,x:e.clientX,w:panel.clientWidth};handle.setPointerCapture(e.pointerId);main.classList.add('resizing-detail');});
 handle.addEventListener('pointermove',e=>{if(d?.id===e.pointerId)apply(d.w+d.x-e.clientX);});
 function finish(e){if(d?.id!==e.pointerId)return;d=null;main.classList.remove('resizing-detail');apply(Number(handle.getAttribute('aria-valuenow')),true);}
 for(const name of ['pointerup','pointercancel','lostpointercapture'])handle.addEventListener(name,finish);
 handle.addEventListener('dblclick',()=>apply(420,true));handle.addEventListener('keydown',e=>{const w=Number(handle.getAttribute('aria-valuenow'));const next={ArrowLeft:w+16,ArrowRight:w-16,Enter:420,Home:bounds().min,End:bounds().max}[e.key];if(next!==undefined){e.preventDefault();apply(next,true);}});
 new ResizeObserver(()=>{if(!d)apply(preferred);}).observe(ws);$('lang-en').addEventListener('click',lang);$('lang-zh').addEventListener('click',lang);
 // Platform-independent search shortcut, with no external dependencies.
 document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(main.classList.contains('side-hidden'))$('side-toggle').click();$('search').focus();}});
}

installResizableSidebar();
installDetailResizer();
window.rlaMetrics={...window.rlaMetrics, ready:true, startMs:performance.now()};



