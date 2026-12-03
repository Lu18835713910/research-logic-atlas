#!/usr/bin/env python3
"""Versioned offline scientific maps; structure is not scientific certification."""
import argparse
from collections import deque
from copy import deepcopy
from datetime import date
import hashlib
import math
import json
from pathlib import Path
import re
from urllib.parse import urlparse

ASSETS = Path(__file__).resolve().parents[1] / "rla_web"
COLLECTIONS = ("nodes", "edges", "sources", "routes", "opportunities")
TOPIC_TEXT = {"title", "description", "coverage", "title_en", "description_en", "coverage_en", "title_zh", "description_zh", "coverage_zh"}
CONTEXT = re.compile(r"navigation|candidate|hypothes|potential|propos|curat|analogy|explor|curat|类比|候选|策展|阅读|假设|待核|受限能力", re.I)

# Bilingual delivery contract (rc.6). Every field a reader can see must exist in
# both languages when the topic declares bilingual delivery. `source.title` is the
# verbatim paper title and may stay in its original language when `original_lang`
# is declared; it is then reported as "original", never as missing.
BILINGUAL_FIELDS = {
    "topic": ("title", "description", "coverage"),
    "node": ("title", "body"),
    "edge": ("basis",),
    "route": ("title",),
    "stage": ("title",),
    "source": ("title", "locator", "access"),
    "opportunity": ("title", "body"),
}
ORIGINAL_OK = {("source", "title")}
DELIVERY_MODES = ("bilingual", "monolingual", "draft")
LANGS = ("zh", "en")
NUMBER = re.compile(r"(\d[\d.,]*)\s*(万|亿|thousand|million|billion)?", re.I)
SCALES = {"万": 10 ** 4, "亿": 10 ** 8, "thousand": 10 ** 3, "million": 10 ** 6, "billion": 10 ** 9}
STALE_KEY = "translation_stale"
REVIEW_KEY = "translation_status"


def require(condition, message):
    if not condition:
        raise ValueError(message)


def finite_float(text):
    value = float(text)
    require(math.isfinite(value), "JSON 不允许非有限数字")
    return value


def decode(text):
    return json.loads(text, parse_float=finite_float, parse_constant=finite_float)


def read(path):
    return decode(Path(path).read_text(encoding="utf-8-sig"))


def save(path, data):
    with Path(path).open("x", encoding="utf-8", newline="\n") as stream:
        stream.write(data)


def encode(value):
    return json.dumps(value, ensure_ascii=False, indent=2, allow_nan=False) + "\n"


def indexes(items, name):
    require(isinstance(items, list), f"{name} 必须为列表")
    result = {}
    for item in items:
        require(isinstance(item, dict), f"{name} 中存在非对象")
        key = item.get("id")
        require(isinstance(key, str) and key.strip(), f"{name} 缺少 ID")
        require(key not in result, f"{name} ID 重复: {key}")
        result[key] = item
    return result


def fields(record, *keys):
    for key in keys:
        value = record.get(key)
        require(isinstance(value, str) and value.strip(), f"{record.get('id', 'topic')} 缺少 {key}")


def references(values, known, owner, *, empty=True):
    require(isinstance(values, list) and all(isinstance(x, str) for x in values), f"{owner} 引用格式错误")
    require(empty or values, f"{owner} 缺来源")
    require(set(values) <= set(known), f"{owner} 指向未知记录: {set(values) - set(known)}")


def has_cjk(text):
    return any("\u4e00" <= ch <= "\u9fff" for ch in (text or ""))


def numbers_of(text):
    """Digit tokens with zh/en magnitude words normalised, so 50万 == 500,000.

    Deliberately conservative: only literal digits are compared. Chinese numerals
    spelled out in characters (三个数量级) are ignored on both sides.
    """
    found = set()
    for match in NUMBER.finditer(text or ""):
        try:
            value = float(match.group(1).replace(",", ""))
        except ValueError:
            continue
        scale = (match.group(2) or "").lower()
        if scale in SCALES:
            value *= SCALES[scale]
        found.add(str(int(round(value))) if abs(value - round(value)) < 1e-9 else f"{value:g}")
    return found


def delivery_of(topic):
    """Default is monolingual so that rc.5 files keep loading unchanged."""
    value = topic.get("delivery")
    if value is None:
        return {"mode": "monolingual", "primary": "zh", "secondary": "en", "declared": False}
    require(isinstance(value, dict), "delivery 必须为对象")
    mode = value.get("mode", "monolingual")
    require(mode in DELIVERY_MODES, f"未知交付模式: {mode}")
    primary = value.get("primary", "zh")
    secondary = value.get("secondary", "en")
    require(primary in LANGS, "delivery.primary 需为 zh 或 en")
    require(secondary in LANGS and secondary != primary, "delivery.secondary 需为另一种语言")
    result = {"mode": mode, "primary": primary, "secondary": secondary, "declared": True}
    if "reviewed_at" in value:
        iso_day(value["reviewed_at"])
        result["reviewed_at"] = value["reviewed_at"]
    return result


def _pair(record, field, primary):
    """Text of `field` in each language, using explicit _zh/_en first, base as primary."""
    base = record.get(field)
    out = {}
    for lang in LANGS:
        explicit = record.get(f"{field}_{lang}")
        if isinstance(explicit, str) and explicit.strip():
            out[lang] = explicit
        elif lang == primary and isinstance(base, str) and base.strip():
            out[lang] = base
        else:
            out[lang] = None
    return out


def bilingual_report(topic):
    """Field-level bilingual completeness. Structure only; never judges meaning."""
    info = delivery_of(topic)
    primary, secondary = info["primary"], info["secondary"]
    missing, original, stale, mismatch, applicable = [], [], [], [], 0

    def check(record, kind):
        nonlocal applicable
        for field in BILINGUAL_FIELDS[kind]:
            texts = _pair(record, field, primary)
            if not any(texts.values()):
                continue
            applicable += 1
            # Verbatim bibliographic identity (paper title, dataset id, DOI) may stay
            # in its original language; it is recorded, never counted as missing.
            keep_original = (kind, field) in ORIGINAL_OK
            for lang in LANGS:
                value = texts.get(lang)
                placeholder = bool(value and re.fullmatch(r"\s*(?:TODO|TBD|待译|待翻译|translation pending|待补充)\s*", value, re.I))
                wrong_language = bool(value and lang == "en" and has_cjk(value) and not re.search(r"[A-Za-z]{2,}", value))
                if value and not placeholder and (keep_original or not wrong_language):
                    continue
                item = {"kind": kind, "id": record.get("id", "topic"), "field": field, "lang": lang}
                (original if keep_original else missing).append(item)
            if texts.get("zh") and texts.get("en"):
                nz, ne = numbers_of(texts["zh"]), numbers_of(texts["en"])
                if nz != ne:
                    mismatch.append({"kind": kind, "id": record.get("id", "topic"), "field": field,
                                     "zh_only": sorted(nz - ne), "en_only": sorted(ne - nz)})
        stale_fields = record.get(STALE_KEY)
        if isinstance(stale_fields, list) and stale_fields:
            stale.append({"kind": kind, "id": record.get("id", "topic"),
                          "fields": sorted(str(x) for x in stale_fields)})
        if record.get(REVIEW_KEY) in {"needs_review", "stale"}:
            stale.append({"kind": kind, "id": record.get("id", "topic"), "status": record[REVIEW_KEY]})

    check(topic, "topic")
    for kind, key in (("node", "nodes"), ("edge", "edges"), ("route", "routes"),
                      ("stage", "stages"), ("source", "sources"),
                      ("opportunity", "opportunities")):
        for record in topic.get(key, []) or []:
            check(record, kind)
    for record in topic.get("nodes", []) or []:
        for position, section in enumerate(record.get("plan", []) or []):
            if not isinstance(section, dict):
                continue
            applicable += 1
            for lang in LANGS:
                if not (isinstance(section.get(lang), str) and section[lang].strip()):
                    missing.append({"kind": "plan", "id": f"{record.get('id')}#{position}",
                                    "field": "plan", "lang": lang})
    research = topic.get("research") or {}
    if research:
        for lang in LANGS:
            applicable += 1
            if not (research.get("note_" + lang) or "").strip():
                missing.append({"kind": "research", "id": "research", "field": "note_" + lang, "lang": lang})

    covered = applicable - len([m for m in missing])
    return {
        "mode": info["mode"],
        "primary": primary,
        "secondary": secondary,
        "applicable": applicable,
        "missing": missing,
        "missing_count": len(missing),
        "kept_original": original,
        "stale": stale,
        "number_mismatch": mismatch,
        "complete": not missing and not stale,
        "scope": "FIELD_PRESENCE_ONLY",
    }


def bilingual_error(report, topic_id, limit=8):
    if report["stale"]:
        return f"{topic_id}: stale translations require review / 过期译文须复核"
    if not report["missing"]:
        return None
    shown = "；".join(f"{m['kind']}:{m['id']}.{m['field']}[{m['lang']}]" for m in report["missing"][:limit])
    more = "" if len(report["missing"]) <= limit else f" …共 {len(report['missing'])} 处"
    return (f"{topic_id} 声明为双语交付，但缺 {len(report['missing'])} 处译文字段（适用 {report['applicable']}）："
            f"{shown}{more}")


def validate_research(research):
    """Check declared research provenance, never infer that a search took place."""
    require(isinstance(research, dict), "调研记录必须为对象")
    require(research.get("scope") in {"historical", "recent", "custom", "provided"}, "未知调研范围")
    depths = {"quick", "balanced", "full"}
    require(research.get("depth") in depths, "未知请求深度")
    require(research.get("actual_depth") in depths | {"not_run", "partial"}, "未知实际深度")
    searches = research.get("searches", [])
    require(isinstance(searches, list), "调研检索须为列表")
    for entry in searches:
        require(isinstance(entry, dict), "检索记录必须为对象")
        fields(entry, "date", "query", "entrypoint")
        iso_day(entry["date"])
    for key in ("from", "to", "searched_through"):
        if key in research:
            iso_day(research[key])
    require("from" not in research or "to" not in research or research["from"] <= research["to"],
            "调研起止倒置")
    if "searched_through" in research:
        require(searches and max(e["date"] for e in searches) == research["searched_through"],
                "实际检索截止须与最后登记的检索日期一致")
    require(research["scope"] != "provided" or not searches,
            "仅指定材料范围没有授权额外检索")


def iso_day(value):
    require(isinstance(value, str) and re.fullmatch(r"[0-9]{4}-[0-9]{2}-[0-9]{2}", value),
            "调研日期需为 YYYY-MM-DD")
    date.fromisoformat(value)


def single(topic):
    topic.setdefault("id", "case")
    fields(topic, "title")
    delivery_of(topic)
    if "research" in topic:
        validate_research(topic["research"])
    for k in COLLECTIONS:
        topic.setdefault(k, [])
    n, e, s, r, o = (indexes(topic[k], k) for k in COLLECTIONS)
    ids = [x["id"] for k in COLLECTIONS for x in topic[k]]
    require(len(ids) == len(set(ids)), "同专题各集合 ID 须全局唯一，避免依赖歧义")
    require(n, f"{topic['id']} 没有可显示节点")
    for item in s.values():
        fields(item, "title", "locator", "access")
        url = item.get("url") or ""
        require(isinstance(url, str), f"{item['id']} 来源 URL 格式无效")
        if url:
            address = urlparse(url)
            require(address.scheme in {"http", "https"} and address.netloc, f"{item['id']} 来源 URL 无效")
    for item in n.values():
        fields(item, "title", "body", "kind", "status")
        require(item.get("network") in {"science", "technology", "both"}, f"{item['id']} 网络类型无效")
        year = item.get("year")
        require(year is None or type(year) is int and -10000 <= year <= 3000, f"{item['id']} 年份无效")
        require(not item.get("future") or year is None, f"{item['id']} 未来设想须未定年")
        references(item.setdefault("source_ids", []), s, item["id"], empty=item["status"] in {"unknown", "unverified", "navigation"})
        references(item.get("depends_on", []), n.keys() | e.keys() | s.keys(), item["id"])
    for item in e.values():
        fields(item, "type", "basis")
        require(item.get("authority") in {None,"evidence","context","interpretation","proposal","navigation"},
                f"{item['id']} 关系身份未知")
        require(item.get("source") in n and item.get("target") in n, f"{item['id']} 端点不存在")
        require(item.get("direction", "directed") in {"directed", "undirected"}, f"{item['id']} 方向无效")
        references(item.setdefault("source_ids", []), s, item["id"], empty=item["type"] == "navigation")
    if "applications" in topic:
        require(isinstance(topic["applications"], list) and all(isinstance(x, dict) for x in topic["applications"]), "applications 必须为对象列表")
    for item in o.values():
        fields(item, "title", "body", "status")
        references(item.setdefault("source_ids", []), s, item["id"])
        references(item.setdefault("depends_on", []), n.keys() | e.keys() | s.keys(), item["id"])
    for stage in indexes(topic.get("stages", []), "stages").values():
        fields(stage,"title")
        require(type(stage.get("start")) is int and type(stage.get("end")) is int and stage["start"] <= stage["end"], f"{stage['id']} 阶段起止年无效")
    for item in r.values():
        fields(item, "title")
        references(item.get("nodes", []), n, item["id"], empty=False)
    return topic


def document(value):
    require(isinstance(value, dict), "知识文档须是 JSON 对象")
    if "topics" not in value:
        value.setdefault("id", "case")
        value = {"title": value.get("title"), "description": value.get("description", ""), "topics": [value]}
    fields(value, "title")
    value.setdefault("format", "rla-map/1")
    value.setdefault("revision", 1)
    require(value["format"] == "rla-map/1", "不支持的知识文档格式")
    require(type(value["revision"]) is int and value["revision"] > 0, "版本序号无效")
    for topic in indexes(value["topics"], "topics").values():
        single(topic)
    require(value["topics"], "缺专题")
    return value


def compile_documents(paths):
    docs = []
    for path in paths:
        raw = read(path)
        if isinstance(raw, dict) and "topics" not in raw:
            raw.setdefault("id", Path(path).stem)
        doc = document(raw)
        require(doc["revision"] == 1 and not doc.get("history"), "版本化档案请直接 render/update，避免重建丢失历史")
        docs.append(doc)
    out = {"title": "Research Logic Atlas", "format": "rla-map/1", "revision": 1,
           "topics": [t for d in docs for t in d["topics"]]}
    archives = [d["archive"] for d in docs if "archive" in d]
    if archives:
        out["archive"] = archives[0] if len(archives) == 1 else archives
    return document(out)


def select(doc, key):
    require(key in indexes(doc["topics"], "topics"), f"未知专题: {key}")
    return next(t for t in doc["topics"] if t["id"] == key)


def archive_update(path, patch):
    data = Path(path).read_bytes()
    require(hashlib.sha256(data).hexdigest() == patch.get("base_sha256"), "增量的基线 SHA-256 不匹配")
    changed = document(decode(data))
    topic = select(changed, patch.get("topic"))
    original_topic = deepcopy(topic)
    fields(patch, "reason")
    old = []
    meta = patch.get("topic_metadata", {})
    require(isinstance(meta, dict) and set(meta) <= TOPIC_TEXT, "专题增量仅接受标题、简介和覆盖及其翻译")
    require(all(isinstance(v, str) and v.strip() for v in meta.values()), "专题增量文字无效")
    previous_metadata = {k: topic.get(k) for k in meta}
    for key in ("title", "description", "coverage"):
        translated = key + "_en"
        if key in meta and meta[key] != topic.get(key) and topic.get(translated):
            if translated not in meta or meta[translated] == topic.get(translated):
                previous_metadata[translated] = topic.pop(translated)
                meta.pop(translated, None)
    for key in ("title", "description", "coverage"):
        translated = key + "_zh"
        if key in meta and meta[key] != topic.get(key) and topic.get(translated):
            if translated not in meta or meta[translated] == topic.get(translated):
                previous_metadata[translated] = topic.pop(translated)
                meta.pop(translated, None)
    topic.update(meta)
    stale_topic = set(topic.get("translation_stale", []))
    primary = delivery_of(topic)["primary"]
    for field in ("title", "description", "coverage"):
        before, after = _pair(original_topic, field, primary), _pair(topic, field, primary)
        for lang, other in (("zh", "en"), ("en", "zh")):
            if before[lang] != after[lang]:
                stale_topic.discard(field + "_" + lang)
                if before[other] and before[other] == after[other]:
                    stale_topic.add(field + "_" + other)
    if stale_topic or "translation_stale" in topic:
        previous_metadata["translation_stale"] = original_topic.get("translation_stale")
        topic["translation_stale"] = sorted(stale_topic)
    if "research" in patch:
        validate_research(patch["research"])
        previous_metadata["research"] = deepcopy(topic.get("research"))
        topic["research"] = deepcopy(patch["research"])
        # Search provenance is append-only by default; corrections stay visible in history.
        prior_searches = (original_topic.get("research") or {}).get("searches", [])
        incoming = topic["research"].get("searches", [])
        topic["research"]["searches"] = prior_searches + [x for x in incoming if x not in prior_searches]
        if topic["research"]["searches"]:
            topic["research"]["searched_through"] = max(x["date"] for x in topic["research"]["searches"])
    require(type(patch.get("review_impact", True)) is bool, "review_impact 必须为布尔值")
    touched = set()
    added = set()
    for item in patch.get("replacements", []):
        name, record = item["collection"], item["record"]
        require(name in COLLECTIONS, f"不支持的更新字段: {name}")
        previous = indexes(topic[name], name)
        key = record["id"]
        require(key in previous, f"找不到替换记录: {key}")
        original = previous[key]
        require(key not in touched, f"增量重复替换: {key}")
        touched.add(key)
        same_translation = any(original.get(f+"_en") and original.get(f+"_en")==record.get(f+"_en")
                               and original.get(f)!=record.get(f) for f in ("title","body","basis","locator","access"))
        if same_translation:
            record["translation_status"]="stale"
        stale = set(record.get("translation_stale", []))
        for language in ("zh", "en"):
            for field in ("title", "body", "basis", "locator", "access"):
                field_key = field + "_" + language
                if record.get(field_key) != original.get(field_key):
                    stale.discard(field_key)
                elif record.get(field_key) and record.get(field) != original.get(field):
                    stale.add(field_key)
        if record.get("plan") == original.get("plan") and record.get("plan"):
            if any(record.get(field) != original.get(field) for field in ("title", "body")):
                stale.update(("plan_zh", "plan_en"))
        if stale or "translation_stale" in record:
            record["translation_stale"] = sorted(stale)
        for field in ("title", "body", "basis", "locator", "access"):
            before = _pair(original, field, delivery_of(topic)["primary"])
            after = _pair(record, field, delivery_of(topic)["primary"])
            for lang, other in (("zh", "en"), ("en", "zh")):
                if before[lang] != after[lang] and before[other] and before[other] == after[other]:
                    stale.add(field + "_" + other)
        review = record.get("translation_review")
        if review and review != original.get("translation_review"):
            require(isinstance(review, dict), "translation_review 必须为对象")
            fields(review, "reviewer", "date", "reason", "content_sha256")
            iso_day(review["date"])
            content = {k:v for k,v in record.items() if k not in {"translation_review", "translation_status", "translation_stale"}}
            digest = hashlib.sha256(encode(content).encode("utf-8")).hexdigest()
            require(review["content_sha256"] == digest, "译文复核与当前记录内容不匹配")
            stale.clear()
            record["translation_status"] = "reviewed"
        if stale or review:
            record["translation_stale"] = sorted(stale)
        old.append({"collection":name,"record":deepcopy(original)})
        topic[name] = [record if x["id"] == key else x for x in topic[name]]
    for name in COLLECTIONS:
        topic[name].extend(patch.get(name, []))
        added.update(x["id"] for x in patch.get(name, []))
    if "delivery" in patch:
        require(isinstance(patch["delivery"], dict), "delivery 必须为对象")
        previous_metadata["delivery"] = deepcopy(topic.get("delivery"))
        topic["delivery"] = deepcopy(patch["delivery"])
        delivery_of(topic)
    changed.setdefault("history", []).append({"revision": changed["revision"], "topic": topic["id"],
        "base_sha256": patch["base_sha256"], "reason": patch["reason"], "previous": old})
    if previous_metadata:
        changed["history"][-1]["previous_topic_metadata"] = previous_metadata
    if changed.get("ui5_migration") or patch.get("review_impact", True):
        audit = set()
        seeds = touched | added
        for edge in topic["edges"]:
            if edge["id"] in seeds:
                seeds = seeds | {edge["source"], edge["target"]}
        for key in seeds:
            if key in {x["id"] for k in ("nodes","edges","sources") for x in topic[k]}:
                result=impact(topic,key)
                audit.update(result["review_required"]+result["opportunities"]+result["routes"])
        for name in ("nodes","edges","opportunities","routes"):
            for record in topic[name]:
                if record["id"] in audit-touched:
                    record["review"]="needs_recheck_after_update"
                    # Scientific impact requires source review; unchanged translations are not stale.
        changed["history"][-1]["linked_review"]=sorted(audit-touched)
    changed["revision"] += 1
    report = bilingual_report(topic)
    if report["mode"] == "bilingual" and not report["complete"]:
        changed["history"][-1]["bilingual_incomplete"] = {
            "applicable": report["applicable"], "missing": report["missing_count"],
            "stale": len(report["stale"]), "fields": report["missing"][:12]}
    return document(changed), report


def path_evidence(edge):
    authority = edge.get("authority")
    if authority is not None:
        return authority == "evidence" and edge.get("review") != "needs_recheck_after_update"
    return (edge["type"] not in {"question_context", "proposal_dependency", "progression", "combination",
                                  "improvement", "documented_use", "shared_data", "precedes", "related_to", "motivates"}
            and not CONTEXT.search(edge["type"]+" "+str(edge.get("status","")))
            and not re.search("只作主题导航|仅作主题导航",edge["basis"]))


def find_path(topic, start, end, navigation=False):
    n = indexes(topic["nodes"], "nodes")
    require(start in n and end in n, "路径端点必须是当前专题的节点 ID")
    adj = {key: [] for key in n}
    for edge in topic["edges"]:
        if not navigation and not path_evidence(edge):
            continue
        a, b = edge["source"], edge["target"]
        adj[a].append((b, edge["id"]))
        if edge.get("direction") == "undirected":
            adj[b].append((a, edge["id"]))
    rank = deque([start])
    from_edge = {start: (None, None)}
    while rank:
        active = rank.popleft()
        if active == end:
            break
        for other, edge_id in adj[active]:
            if other not in from_edge:
                rank.append(other)
                from_edge[other] = (active, edge_id)
    if end not in from_edge:
        return {"nodes": [], "edges": []}
    ns, es, current = [end], [], end
    while current != start:
        current, edge_id = from_edge[current]
        ns.append(current)
        es.append(edge_id)
    return {"nodes": ns[::-1], "edges": es[::-1]}


def impact(topic, key):
    ns, es, ss = (indexes(topic[i], i) for i in ("nodes", "edges", "sources"))
    require(key in ns.keys() | es.keys() | ss.keys(), f"找不到影响起点: {key}")
    found = {key}
    while True:
        expanded = found | {i for i, n in ns.items() if found.intersection(n.get("depends_on", []) + n.get("source_ids", []))}
        expanded |= {i for i, e in es.items() if found.intersection([e["source"], e["target"], *e["source_ids"]])}
        if expanded == found:
            break
        found = expanded
    views = [r["id"] for r in topic["routes"] if found.intersection(r["nodes"])]
    opportunities = [o["id"] for o in topic["opportunities"] if found.intersection(o["depends_on"] + o["source_ids"])]
    implicated=(found-{key})|set(views)|set(opportunities)
    translations=[n["id"] for k in COLLECTIONS for n in topic[k] if n["id"] in implicated and any(f.endswith("_en") for f in n)]
    return {"changed": key, "review_required": sorted(found - {key}), "routes": views, "opportunities": opportunities, "translations":translations,
            "scope": "导航式影响复核，不代表自动科学改判"}


def render(value):
    # Tokens are replaced in one scan so that user-provided text cannot become template syntax.
    # The bilingual audit is computed once here so the page never has to re-derive
    # which fields are missing: one source of truth, shown as a badge in the UI.
    payload = deepcopy(value)
    payload["bilingualAudit"] = [dict(bilingual_report(t), topic=t["id"]) for t in value["topics"]]
    symbols = {"CSS": (ASSETS / "map.css").read_text(encoding="utf-8"),
               "JS": (ASSETS / "map.js").read_text(encoding="utf-8"),
               "DATA": encode(payload).replace("<", "\\u003c").replace(">", "\\u003e")}
    template = (ASSETS / "map.html").read_text(encoding="utf-8")
    return re.sub(r"\{\{(CSS|JS|DATA)\}\}", lambda m: symbols[m[1]], template)


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    sub = cli.add_subparsers(dest="action", required=True)
    for name in ("validate", "render", "update", "path", "impact"):
        cmd = sub.add_parser(name)
        cmd.add_argument("input")
        if name == "validate":
            cmd.add_argument("--delivery-check", action="store_true", help="正式交付检查：要求显式声明交付模式，禁止草稿")
            cmd.add_argument("--allow-incomplete", action="store_true",
                             help="仅供草稿检查：即使声明双语交付未齐备也不以非零退出")
        if name in {"render", "update"}:
            cmd.add_argument("-o", "--output", required=True)
        if name == "update":
            cmd.add_argument("patch")
        if name in {"path", "impact"}:
            cmd.add_argument("topic")
            cmd.add_argument("start")
        if name == "path":
            cmd.add_argument("end")
            cmd.add_argument("--include-context", action="store_true", help="允许已标明的导航、候选和类比关系")
    cmd = sub.add_parser("build")
    cmd.add_argument("inputs", nargs="+")
    cmd.add_argument("-o", "--output", required=True)
    args = cli.parse_args()
    try:
        if args.action == "build":
            save(args.output, encode(compile_documents(args.inputs)))
        elif args.action == "update":
            changed, report = archive_update(args.input, read(args.patch))
            save(args.output, encode(changed))
            print(encode({"output": args.output, "revision": changed["revision"], "bilingual": report}))
        else:
            value = document(read(args.input))
            if args.action == "render":
                save(args.output, render(value))
            elif args.action == "validate":
                if args.delivery_check:
                    require(not args.allow_incomplete, "正式交付检查不能允许不完整草稿")
                    for topic in value["topics"]:
                        info = delivery_of(topic)
                        require(info["declared"] and info["mode"] != "draft", "正式交付须显式声明 bilingual 或用户选择的 monolingual")
                reports = [dict(bilingual_report(t), topic=t["id"]) for t in value["topics"]]
                blocking = [msg for msg in (bilingual_error(r, r["topic"]) for r in reports
                            if r["mode"] == "bilingual" and not r["complete"]) if msg]
                summary = {
                    "revision": value["revision"],
                    "topics": len(value["topics"]),
                    "nodes": sum(len(t["nodes"]) for t in value["topics"]),
                    "scope": "STRUCTURE_ONLY",
                    "bilingual": reports,
                    "bilingual_complete": all(r["complete"] for r in reports if r["mode"] == "bilingual"),
                    "bilingual_required": any(r["mode"] == "bilingual" for r in reports),
                }
                print(encode(summary))
                if blocking and not getattr(args, "allow_incomplete", False):
                    raise ValueError("\n".join(blocking))
            else:
                topic = select(value, args.topic)
                result = find_path(topic,args.start,args.end,args.include_context) if args.action == "path" else impact(topic,args.start)
                print(encode(result))
    except (OSError, ValueError, TypeError, KeyError) as exc:
        cli.exit(2, f"{exc}\n")


if __name__ == "__main__":
    main()
