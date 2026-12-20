#!/usr/bin/env python3
"""Crimson Night wiki verisini oyunun kaynak kodundan üretir.

Kullanım:  python3 tools/wiki/build_wiki_data.py <GeceNobeti klasörü> [--commit <kısa hash>]

Okur:  scripts/data/*.gd, scripts/map_event.gd, scripts/autoload/gn_progress.gd,
       translations/en.json (TR -> EN), assets/sprites/*.png
Yazar: lib/wiki/data.json, public/wiki/cn/*.png
Çevirisi en.json'da olmayan metinler tools/wiki/en_overrides.json'dan alınır; hâlâ
eksik olanlar ekrana yazılır (wiki'de Türkçe görünür).
"""
import ast
import json
import re
import shutil
import struct
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT_JSON = ROOT / "lib/wiki/data.json"
OUT_SPRITES = ROOT / "public/wiki/cn"
OVERRIDES = Path(__file__).with_name("en_overrides.json")
# Elle yazılan, oyunda karşılığı olmayan metinler (modlar vb.)
EXTRA = Path(__file__).with_name("extra.json")


# ---------- GDScript sabitlerini Python nesnesine çevir ----------

def strip_comments(src: str) -> str:
    out, i, q = [], 0, None
    while i < len(src):
        c = src[i]
        if q:
            out.append(c)
            if c == "\\":
                out.append(src[i + 1]); i += 2; continue
            if c == q:
                q = None
        elif c in "\"'":
            q = c; out.append(c)
        elif c == "#":
            while i < len(src) and src[i] != "\n":
                i += 1
            continue
        else:
            out.append(c)
        i += 1
    return "".join(out)


def const(src: str, name: str):
    src = strip_comments(src)
    m = re.search(r"^const\s+%s\s*(?::\s*\w+)?\s*:?=\s*" % re.escape(name), src, re.M)
    if not m:
        raise KeyError(name)
    i = m.end()
    if src[i] not in "[{":
        end = src.index("\n", i)
        return conv(src[i:end])
    depth, j, q = 0, i, None
    while True:
        c = src[j]
        if q:
            if c == "\\": j += 1
            elif c == q: q = None
        elif c in "\"'": q = c
        elif c in "[{(": depth += 1
        elif c in "]})":
            depth -= 1
            if depth == 0:
                break
        j += 1
    return conv(src[i:j + 1])


def conv(expr: str):
    expr = re.sub(r"\b(Color|Vector2i|Vector2|Rect2)\(", "(", expr)
    expr = re.sub(r"\btrue\b", "True", expr)
    expr = re.sub(r"\bfalse\b", "False", expr)
    expr = re.sub(r"\bnull\b", "None", expr)
    return ast.literal_eval(expr.strip())


# ---------- yardımcılar ----------

EN: dict = {}
OVR: dict = {}
MISSING: set = set()


def L(s):
    """İki dilli metin."""
    if s is None or s == "":
        return None
    en = OVR.get(s) or EN.get(s)
    if not en:
        MISSING.add(s)
        en = s
    return {"tr": s, "en": en}


def png_size(p: Path):
    d = p.read_bytes()[:24]
    return struct.unpack(">II", d[16:24])


SPR_SRC: Path


def sprite(name: str, frame_w: int | None = None):
    """public/wiki/cn içine kopyalar, {src, frames, w, h} döndürür."""
    p = SPR_SRC / f"{name}.png"
    if not p.exists():
        return None
    w, h = png_size(p)
    fw = frame_w or h
    OUT_SPRITES.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(p, OUT_SPRITES / p.name)
    return {"src": f"/wiki/cn/{p.name}", "frames": max(1, w // fw), "w": fw, "h": h}


def rnd(v):
    if isinstance(v, float):
        return round(v, 3)
    if isinstance(v, (list, tuple)):
        return [rnd(x) for x in v]
    if isinstance(v, dict):
        return {k: rnd(x) for k, x in v.items()}
    return v


# ---------- ana ----------

def main():
    global EN, OVR, SPR_SRC
    args = sys.argv[1:]
    if not args:
        print(__doc__); sys.exit(1)
    game = Path(args[0]).expanduser()
    commit = args[args.index("--commit") + 1] if "--commit" in args else ""
    SPR_SRC = game / "assets/sprites"
    EN = json.loads((game / "translations/en.json").read_text("utf-8"))
    OVR = json.loads(OVERRIDES.read_text("utf-8")) if OVERRIDES.exists() else {}
    extra = json.loads(EXTRA.read_text("utf-8")) if EXTRA.exists() else {}
    d = lambda f: (game / "scripts/data" / f).read_text("utf-8")

    if OUT_SPRITES.exists():
        shutil.rmtree(OUT_SPRITES)

    arenas_src = d("arenas.gd")
    enemies_src = d("enemies.gd")
    weapons_src = d("weapons.gd")
    chars_src = d("characters.gd")

    ENEMIES = const(enemies_src, "ALL")
    AFFIX = const(enemies_src, "ELITE_AFFIXES")
    ELITE = const(enemies_src, "ELITE")
    BEST_ORDER = const(d("bestiary.gd"), "ORDER")
    BEST = const(d("bestiary.gd"), "ENTRIES")
    ARENAS = const(arenas_src, "ALL")
    ARENA_ORDER = const(arenas_src, "ORDER")
    DIFFS = const(arenas_src, "DIFFICULTIES")
    WEAPONS = const(weapons_src, "ALL")
    WMAX = const(weapons_src, "MAX_LEVEL")
    STAT_NAMES = const(weapons_src, "STAT_NAMES")
    CHARS = const(chars_src, "ALL")
    CHAR_ORDER = const(chars_src, "ORDER")
    ABIL = const(chars_src, "ABILITY_VALUES")
    PASSIVES = const(d("passives.gd"), "ALL")
    PMAX = const(d("passives.gd"), "MAX_LEVEL")
    RELICS = const(d("relics.gd"), "ALL")
    RARITY = const(d("relics.gd"), "RARITY")
    META = const(d("meta.gd"), "ALL")
    META_ORDER = const(d("meta.gd"), "ORDER")
    BRANCHES = const(d("skill_tree.gd"), "BRANCHES")
    NODES = const(d("skill_tree.gd"), "NODES")
    CURSE = const(d("curse.gd"), "STAGES")
    COSTUMES = const(d("costumes.gd"), "ALL")
    ev_src = (game / "scripts/map_event.gd").read_text("utf-8")
    MAP_EVENTS = const(ev_src, "EVENTS")
    prog_src = (game / "scripts/autoload/gn_progress.gd").read_text("utf-8")
    DAILY = const(prog_src, "DAILY_MODS")
    ENDLESS = {k: const(d("endless.gd"), k) for k in ("BASE_TIME", "BOSS_EVERY", "EVENT_EVERY", "BOSS_HP_STEP")}

    # Haritalarda kim görünüyor
    where: dict = {}
    for aid in ARENA_ORDER:
        a = ARENAS[aid]
        seen = []
        for seg in a["segments"]:
            for t in seg["types"]:
                if t not in seen: seen.append(t)
        for ev in a["events"]:
            t = ev.get("enemy")
            if t and t not in seen: seen.append(t)
        for t in seen:
            where.setdefault(t, []).append(aid)
        where.setdefault(a["boss"], []).append(aid)

    def first_seen(aid, eid):
        a = ARENAS[aid]
        t0 = 0.0
        for seg in a["segments"]:
            if eid in seg["types"]:
                return t0
            t0 = seg["until"]
        times = [ev["time"] for ev in a["events"] if ev.get("enemy") == eid]
        return min(times) if times else None

    maps = []
    for aid in ARENA_ORDER:
        a = ARENAS[aid]
        en_ids = [e for e in where if aid in where[e] and e != a["boss"]]
        en_ids.sort(key=lambda e: (first_seen(aid, e) if first_seen(aid, e) is not None else 9999))
        unlock = a.get("unlock", "")
        events = []
        for ev in sorted(a["events"], key=lambda e: e["time"]):
            item = {"time": ev["time"], "type": ev["type"]}
            if ev.get("enemy"): item["enemy"] = ev["enemy"]
            if ev.get("event"): item["event"] = ev["event"]
            if ev.get("count"): item["count"] = ev["count"]
            events.append(item)
        maps.append({
            "id": aid, "name": L(a["name"]), "desc": L(a["desc"]), "danger": a["danger"],
            "unlock": unlock.split(":", 1)[1] if unlock.startswith("win:") else None,
            "boss": a["boss"], "bossTime": a["boss_time"],
            "fog": bool(a.get("fog")), "obstacles": a.get("obstacle_count", 0),
            "ground": sprite(a["ground"], png_size(SPR_SRC / f"{a['ground']}.png")[0]) if (SPR_SRC / f"{a['ground']}.png").exists() else None,
            "enemies": en_ids, "events": events,
        })

    def enemy_sprite(eid, e):
        base = e.get("sprite", eid)
        anim = e["anims"][-1] if e.get("behavior") == "statue" else e["anims"][0]
        return sprite(f"{base}_{anim}", e["frame"][0])

    enemies = []
    order = [e for e in BEST_ORDER if e in ENEMIES] + [e for e in ENEMIES if e not in BEST_ORDER]
    for eid in order:
        e = ENEMIES[eid]
        b = BEST.get(eid, {})
        kind = "boss" if e["behavior"] == "boss" else ("miniboss" if eid == "executioner" else "enemy")
        traits = []
        for k in ("split", "scream", "hook", "trail", "death_zone", "enrage", "heal_aura", "buff", "web",
                  "shield_front", "phase_through", "drop_moon", "death_bullets", "knockback_resist", "wake_range"):
            if k in e: traits.append(k)
        item = {
            "id": eid, "kind": kind, "name": L(e["name"]), "behavior": e["behavior"],
            "about": L(b.get("behavior")), "tip": L(b.get("tip")), "drop": L(b.get("drop")),
            "health": e["health"], "speed": e["speed"], "damage": e["damage"], "xp": e["xp"],
            "maps": where.get(eid, []), "sprite": enemy_sprite(eid, e), "traits": traits,
            "inBestiary": eid in BEST_ORDER,
        }
        if eid == "blood_slime_small":
            item["parent"] = "blood_slime"
        if e.get("phases"):
            item["phases"] = [{"at": p["at"], "name": L(p["name"])} for p in e["phases"]]
        if e.get("summon"):
            item["summons"] = sorted({e["summon"]} | {p["summon"] for p in e.get("phases", []) if p.get("summon")})
        enemies.append(rnd(item))

    def stat_label(k):
        return L(STAT_NAMES.get(k, k))

    weapons = []
    starters = {c["weapon"]: cid for cid, c in CHARS.items()}
    for wid, w in WEAPONS.items():
        evo = w.get("evolves_to")
        levels = []
        for i, bonus in enumerate(w["levels"]):
            levels.append({"level": i + 2, "bonus": rnd(bonus)})
        weapons.append(rnd({
            "id": wid, "name": L(w["name"]), "desc": L(w["desc"]), "class": w["class"],
            "evolution": bool(w.get("evolution")), "from": w.get("from"),
            "evolvesTo": evo["weapon"] if evo else None, "needsPassive": evo["passive"] if evo else None,
            "base": {k: v for k, v in w["base"].items() if k not in ("tint", "visual", "homing", "status")},
            "levels": levels, "icon": sprite(w["icon"]) or (sprite(w["fallback_icon"]) if w.get("fallback_icon") else None),
            "starterOf": starters.get(wid),
        }))
    stat_names = {k: L(v) for k, v in STAT_NAMES.items()}
    stat_names["speed"] = L("Mermi hızı")
    stat_names["slow"] = L("Yavaşlatma")
    stat_names["bleed_time"] = L("Kanama süresi")
    stat_names["slow_time"] = L("Yavaşlatma süresi")
    stat_names["burn_time"] = L("Yanma süresi")
    stat_names["explode_mult"] = L("Patlama oranı")
    stat_names["heal_hit"] = L("İsabet başına can")
    stat_names["elite_mult"] = L("Elit çarpanı")
    stat_names["status_power"] = L("Etki gücü")
    stat_names["block_bullets"] = L("Mermi söndürür")
    stat_names["aoe"] = L("Alan hasarı")

    characters = []
    for cid in CHAR_ORDER:
        c = CHARS[cid]
        u = c.get("unlock", {"currency": "free", "amount": 0})
        characters.append(rnd({
            "id": cid, "name": L(c["name"]), "desc": L(c["desc"]), "weapon": c["weapon"],
            "stats": c["stats"], "ability": {"name": L(c["ability"]["name"]), "desc": L(c["ability"]["desc"])},
            "unlock": u, "portrait": sprite(f"portrait_{cid}"), "sprite": sprite(f"{c['sprite']}_idle"),
            "costumes": [{"id": k, "name": L(v["name"])} for k, v in COSTUMES.items() if v["character"] == cid],
        }))

    passives = []
    for pid, p in PASSIVES.items():
        passives.append({"id": pid, "name": L(p["name"]), "category": L(p["category"]), "desc": L(p["desc"]),
                         "icon": sprite(p["icon"]) or sprite(p.get("fallback_icon", "")),
                         "evolves": [w["id"] for w in weapons if w["needsPassive"] == pid]})

    relics = []
    for rid, r in RELICS.items():
        relics.append({"id": rid, "name": L(r["name"]), "rarity": r["rarity"], "category": L(r["category"]),
                       "desc": L(r["desc"]), "drawback": L(r["drawback"]),
                       "icon": sprite(r["icon"]) or sprite(r["fallback_icon"])})
    rarities = {k: {"name": L(v["name"]), "color": "#%02x%02x%02x" % tuple(int(c * 255) for c in v["color"][:3])}
                for k, v in RARITY.items()}

    meta = [{"id": m, "name": L(META[m]["name"]), "desc": L(META[m]["desc"]), "cost": META[m]["cost"],
             "icon": sprite(f"icon_meta_{m}")} for m in META_ORDER]
    tree = [{"id": b["id"], "name": L(b["name"]),
             "color": "#%02x%02x%02x" % tuple(int(c * 255) for c in b["color"][:3]),
             "nodes": [{"id": n, "name": L(NODES[n]["name"]), "desc": L(NODES[n]["desc"]), "max": NODES[n]["max"]}
                       for n in b["nodes"]]} for b in BRANCHES]
    curse = [{"at": s["at"], "name": L(s["name"]),
              "color": "#%02x%02x%02x" % tuple(int(c * 255) for c in s["color"][:3])} for s in CURSE]
    map_events = [{"id": k, "name": L(v["name"]), "desc": L(v["desc"]), "time": v["time"],
                   "color": "#%02x%02x%02x" % tuple(int(c * 255) for c in v["color"][:3])} for k, v in MAP_EVENTS.items()]
    affixes = [{"id": k, "name": L(v["name"]),
                "color": "#%02x%02x%02x" % tuple(int(c * 255) for c in v["color"][:3])} for k, v in AFFIX.items()]
    daily = [{"id": k, "name": L(v["name"]), "desc": L(v["desc"])} for k, v in DAILY.items()]
    diffs = [{"id": k, "name": L(v["name"]), "hp": v["hp"], "damage": v["damage"], "spawn": v["spawn"],
              "reward": v["reward"]} for k, v in DIFFS.items()]

    data = {
        "game": "Crimson Night: Blood Moon",
        "sourceCommit": commit,
        "weaponMaxLevel": WMAX, "passiveMaxLevel": PMAX,
        "elite": ELITE, "endless": ENDLESS,
        "maps": maps, "difficulties": diffs, "enemies": enemies, "characters": characters,
        "weapons": weapons, "statNames": stat_names, "passives": passives, "relics": relics, "rarities": rarities,
        "meta": meta, "skillTree": tree, "curse": curse, "mapEvents": map_events, "eliteAffixes": affixes,
        "dailyMods": daily,
        "modes": extra.get("modes", []),
        "logo": sprite("logo", png_size(SPR_SRC / "logo.png")[0]),
        "chest": sprite("chest_closed", png_size(SPR_SRC / "chest_closed.png")[0]),
    }
    # Arayüzün doğrudan kullandığı ikonlar (Ay Taşı, mod ikonları)
    sprite("icon_moon")
    for m in data["modes"]:
        if m.get("icon"):
            sprite(m["icon"])
    OUT_JSON.parent.mkdir(parents=True, exist_ok=True)
    OUT_JSON.write_text(json.dumps(data, ensure_ascii=False, indent=1), "utf-8")
    print(f"yazıldı: {OUT_JSON.relative_to(ROOT)}  ({len(enemies)} düşman, {len(weapons)} silah, "
          f"{len(characters)} karakter, {len(relics)} relik)")
    if MISSING:
        print(f"\nİngilizcesi eksik {len(MISSING)} metin (tools/wiki/en_overrides.json'a ekle):")
        for s in sorted(MISSING):
            print("  ", json.dumps(s, ensure_ascii=False))


if __name__ == "__main__":
    main()
