"""Rebuild roster.json for Where They Stand from congress-legislators.

usage: python3 build_roster.py legislators-current.json [previous roster.json] > roster.json
Prints a change summary to stderr.
"""
import json, sys, datetime

def d(s): return datetime.date.fromisoformat(s)

L = json.load(open(sys.argv[1]))
prev = json.load(open(sys.argv[2])) if len(sys.argv) > 2 else None
members = []
for m in L:
    t = m["terms"]; cur = t[-1]; ch = cur["type"]
    i = len(t) - 1
    while i > 0 and t[i-1]["type"] == ch and (d(t[i]["start"]) - d(t[i-1]["end"])).days <= 40:
        i -= 1
    n = m["name"]
    members.append(dict(id=m["id"]["bioguide"], n=n.get("official_full") or f"{n['first']} {n['last']}",
        l=n["last"], p=cur["party"][0], s=cur["state"], c=ch, dist=cur.get("district"),
        since=t[i]["start"], end=cur["end"], ph=cur.get("phone"), url=cur.get("url"), cf=cur.get("contact_form")))

left, joined = [], []
if prev:
    old = {x["id"]: x for x in prev["members"]}
    new = {x["id"] for x in members}
    left = [dict(n=x["n"], p=x["p"], s=x["s"], c=x["c"], dist=x.get("dist")) for x in prev["members"] if x["id"] not in new]
    joined = [x["id"] for x in members if x["id"] not in old]
    # keep departures recorded earlier, newest first, de-duplicated
    seen = {(x["n"], x["s"]) for x in left}
    left += [x for x in prev.get("left", []) if (x["n"], x["s"]) not in seen]

out = dict(updated=datetime.date.today().isoformat(),
           source="https://github.com/unitedstates/congress-legislators",
           left=left, members=members)
json.dump(out, sys.stdout, separators=(",", ":"))
sen = sum(1 for x in members if x["c"] == "sen")
new27 = sum(1 for x in members if x["since"] >= "2027-01-03")
print(f"members={len(members)} senators={sen} sworn_in_since_2027-01-03={new27} "
      f"joined_since_last={len(joined)} left_since_last={len(left) if prev else 0}", file=sys.stderr)
