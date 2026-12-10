"""Build data.js for the spelling game from common.txt / difficult.txt."""
import json, random, sys

out = sys.argv[1]
rng = random.Random(2026)

def load(path, level):
    items = []
    for line in open(path, encoding="utf-8").read().strip().split("\n"):
        parts = line.split("|")
        items.append({
            "w": parts[0], "s": parts[1], "m": parts[2].split(","),
            "h": len(parts) > 3 and parts[3] == "H", "l": level,
        })
    return items

common = load("common.txt", "C")
difficult = load("difficult.txt", "D")
rng.shuffle(common)
rng.shuffle(difficult)
order = common + difficult  # Common first, then Difficult
assert len(order) == 791

# Day sizes: days 1-10 = 20 new; 11-31 = 20 new + 1 review; 32-40 = 19 new + 1 review
sizes = [20] * 31 + [19] * 9
review_days = set(range(11, 41))
assert sum(sizes) == 791 and len(review_days) == 30

# Words that commonly trip up young spellers (fallback review words)
TRICKY = """because friend said could would should people their they're two here which where
were whose though thought although enough cough laugh beautiful February different favourite
probably surprise library business especially necessary disappear disappointed receive weird
separate tomorrow together believe answer knowledge government interrupt dessert desert
breathless guess actually definitely immediately rhythm queue women written""".split()

days, pos = [], 0
for d, n in enumerate(sizes, start=1):
    words = order[pos:pos + n]
    pos += n
    # assign question types: homophone items must be sentence-based
    free = [w for w in words if not w["h"]]
    fixed = [w for w in words if w["h"]]
    rng.shuffle(free)
    target_fill = max(0, round(n * 0.33) - len(fixed))
    n_spot = round(n * 0.30)
    for i, w in enumerate(free):
        w["t"] = "fill" if i < target_fill else ("spot" if i < target_fill + n_spot else "choose")
    for w in fixed:
        w["t"] = "fill"
    grp = {"choose": 0, "fill": 1, "spot": 2}
    words.sort(key=lambda w: grp[w["t"]])
    fallback = None
    if d in review_days:
        earlier = [w["w"] for day in days for w in day["q"]]
        pool = [w for w in earlier if w in TRICKY] or earlier
        used = {day.get("fb") for day in days}
        pool2 = [w for w in pool if w not in used] or pool
        fallback = pool2[rng.randrange(len(pool2))]
    days.append({"day": d, "q": words, "review": d in review_days, "fb": fallback})

# lookup of every word (for review questions)
bank = {w["w"]: dict({k: w[k] for k in ("s", "m", "l")}, **({"h": 1} if w["h"] else {})) for w in order}
for day in days:
    for w in day["q"]:
        del w["h"]

with open(out, "w", encoding="utf-8") as f:
    f.write("// Generated from the spelling reference list (Common + Difficult). Do not edit by hand.\n")
    f.write("window.SPELL_DAYS = " + json.dumps(days, ensure_ascii=False, separators=(",", ":")) + ";\n")
    f.write("window.SPELL_BANK = " + json.dumps(bank, ensure_ascii=False, separators=(",", ":")) + ";\n")

total = sum(len(d["q"]) + (1 if d["review"] else 0) for d in days)
types = {}
for d in days:
    for w in d["q"]:
        types[w["t"]] = types.get(w["t"], 0) + 1
print("days", len(days), "total questions", total, types)
print("fallback review words:", [d["fb"] for d in days if d["fb"]])
