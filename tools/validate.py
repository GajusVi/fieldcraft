"""Validate FIELDCRAFT rated items.  usage: python3 tools/validate.py items/m01.json [more.json ...]

Checks the schema, then proves every auto-graded item is gradeable:
  py   reference passes all tests, starter fails at least one
  sql  reference runs and returns rows; every `alt` matches it, every `wrong` does not
  out  running `code` prints exactly `a`
  num  `calc` (if given) evaluates to `a` within `tol`
  mcq  answer index in range, options distinct
"""
import json
import os
import signal
import sqlite3
import sys

sys.path.insert(0, os.path.dirname(__file__))
from grade import grade_py, run_out  # noqa: E402

SKILLS = {"py", "sql", "data", "algo", "eng", "ml", "ai", "strat"}
TYPES = {"mcq", "num", "out", "py", "sql", "text"}


class Timeout(Exception):
    pass


def _alarm(*_):
    raise Timeout()


signal.signal(signal.SIGALRM, _alarm)


def norm_val(v):
    if isinstance(v, float):
        r = round(v, 6)
        return int(r) if r == int(r) else r
    return v


def sql_rows(setup, q):
    db = sqlite3.connect(":memory:")
    db.executescript(setup)
    cur = db.execute(q)
    cols = len(cur.description or [])
    rows = [[norm_val(v) for v in r] for r in cur.fetchall()]
    db.close()
    return cols, rows


def same(a, b, ordered):
    (ca, ra), (cb, rb) = a, b
    if ca != cb or len(ra) != len(rb):
        return False
    ka = [json.dumps(r) for r in ra]
    kb = [json.dumps(r) for r in rb]
    return ka == kb if ordered else sorted(ka) == sorted(kb)


def norm_out(s):
    lines = [ln.rstrip() for ln in str(s).strip("\n").split("\n")]
    return "\n".join(lines).strip()


def check(it, seen):
    errs = []
    req = ["id", "m", "sk", "d", "type", "q", "why"]
    for k in req:
        if k not in it:
            errs.append(f"missing {k}")
    if errs:
        return errs
    if it["id"] in seen:
        errs.append("duplicate id")
    seen.add(it["id"])
    if it["sk"] not in SKILLS:
        errs.append(f"bad skill {it['sk']}")
    if it["type"] not in TYPES:
        errs.append(f"bad type {it['type']}")
    if not (600 <= it["d"] <= 2200):
        errs.append(f"difficulty {it['d']} outside 600-2200")
    t = it["type"]
    signal.alarm(20)
    try:
        if t == "mcq":
            o = it.get("opts", [])
            if not (3 <= len(o) <= 5) or len(set(o)) != len(o):
                errs.append("mcq needs 3-5 distinct opts")
            if not isinstance(it.get("a"), int) or not (0 <= it["a"] < len(o)):
                errs.append("mcq answer index out of range")
        elif t == "num":
            if not isinstance(it.get("a"), (int, float)) or not isinstance(it.get("tol"), (int, float)):
                errs.append("num needs numeric a and tol")
            elif "calc" in it:
                v = eval(it["calc"], {})
                if abs(v - it["a"]) > it["tol"]:
                    errs.append(f"calc gives {v}, a is {it['a']}")
        elif t == "out":
            got = norm_out(run_out(it["code"]))
            if got != norm_out(it["a"]):
                errs.append(f"out mismatch: code prints {got!r}, a is {norm_out(it['a'])!r}")
        elif t == "py":
            for k in ("starter", "tests", "ref"):
                if k not in it:
                    errs.append(f"py missing {k}")
            if not errs:
                if len(it["tests"]) < 3:
                    errs.append("py needs at least 3 tests")
                r = grade_py(it["ref"], it.get("setup", ""), it["tests"])
                if r["pass"] != r["total"]:
                    errs.append(f"ref fails: {r['err']}")
                s = grade_py(it["starter"], it.get("setup", ""), it["tests"])
                if s["pass"] == s["total"]:
                    errs.append("starter already passes every test")
        elif t == "sql":
            for k in ("setup", "ref"):
                if k not in it:
                    errs.append(f"sql missing {k}")
            if not errs:
                ref = sql_rows(it["setup"], it["ref"])
                if not ref[1]:
                    errs.append("ref returns no rows")
                for q in it.get("alt", []):
                    if not same(ref, sql_rows(it["setup"], q), it.get("ordered", False)):
                        errs.append(f"alt does not match ref: {q[:60]}")
                for q in it.get("wrong", []):
                    try:
                        if same(ref, sql_rows(it["setup"], q), it.get("ordered", False)):
                            errs.append(f"wrong query matches ref: {q[:60]}")
                    except sqlite3.Error:
                        pass
        elif t == "text":
            if not it.get("rubric") or not it.get("model"):
                errs.append("text needs rubric and model")
    except Timeout:
        errs.append("timed out (20 s)")
    except Exception as e:
        errs.append(f"{type(e).__name__}: {e}")
    finally:
        signal.alarm(0)
    return errs


def main(paths):
    seen, bad, total = set(), 0, 0
    for p in paths:
        items = json.load(open(p))
        types, ds = {}, []
        for it in items:
            total += 1
            e = check(it, seen)
            types[it.get("type")] = types.get(it.get("type"), 0) + 1
            ds.append(it.get("d", 0))
            if e:
                bad += 1
                print(f"FAIL {it.get('id')}: " + "; ".join(e))
        print(f"{p}: {len(items)} items · {types} · d {min(ds)}–{max(ds)}")
    print(f"{total - bad}/{total} items valid")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main(sys.argv[1:])
