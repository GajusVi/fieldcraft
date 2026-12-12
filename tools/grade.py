"""FIELDCRAFT grading harness. The same code runs in the browser (Pyodide) and in tools/validate.py.

grade_py:   run an answer, then check each test expression against the answer's namespace.
run_safe:   run learner code for the Run button and return what it printed.
run_out:    run a snippet and return what it printed (validator only).
grade_json / run_json: JSON-in, JSON-out wrappers the browser worker calls through references it keeps,
            so an answer can't swap them out.

One interpreter serves every item in a session, so the harness guards against answers that leak into later
items or game the checks: built-ins are restored before and after each run, tests can't see names an answer
used to shadow built-ins, `==` checks against plain expected values require a plain result (no objects
whose __eq__ always says yes), and SystemExit and friends count as failures. Everything lives in a closure,
not in module globals. This is a self-study grader, not a sandbox: someone set on cheating can still do it.
"""


def _make():
    import ast
    import builtins
    import contextlib
    import io
    import json
    import sys

    B = dict(builtins.__dict__)
    _bool, _type, _compile, _exec, _eval, _len = bool, type, compile, exec, eval, len
    _dumps, _loads = json.dumps, json.loads
    limit = sys.getrecursionlimit()
    PLAIN = {int, float, complex, str, bytes, bool, type(None), list, tuple, dict, set, frozenset}
    CONTAINERS = {list, tuple, set, frozenset}

    def restore():
        d = builtins.__dict__
        for k in [k for k in d if k not in B]:
            del d[k]
        for k, v in B.items():
            if d.get(k) is not v:
                d[k] = v
        sys.setrecursionlimit(limit)

    def plain(x, depth=0, budget=None):
        budget = budget if budget is not None else [20000]
        budget[0] -= 1
        if budget[0] < 0 or depth > 40:
            return True  # too big to inspect fully; don't fail honest answers on size
        t = _type(x)
        if t.__module__ == "numpy" and hasattr(x, "item"):
            return True  # numpy scalars (pandas aggregates return these)
        if t not in PLAIN:
            return False
        if t in CONTAINERS:
            return all(plain(v, depth + 1, budget) for v in x)
        if t is dict:
            return all(plain(k, depth + 1, budget) and plain(v, depth + 1, budget) for k, v in x.items())
        return True

    def ev(node, ns):
        return _eval(_compile(ast.fix_missing_locations(ast.Expression(node)), "<test>", "eval"), ns)

    def check(node, ns):
        if isinstance(node, ast.BoolOp):
            vals = (check(v, ns) for v in node.values)
            return all(vals) if isinstance(node.op, ast.And) else any(vals)
        if isinstance(node, ast.Compare) and _len(node.ops) == 1 and isinstance(node.ops[0], ast.Eq):
            a, b = ev(node.left, ns), ev(node.comparators[0], ns)
            if plain(a) != plain(b):
                return False
            return _bool(a == b)
        return _bool(ev(node, ns))

    def grade_py(code, setup, tests):
        restore()
        ns = {"__name__": "__main__"}
        out = io.StringIO()
        try:
            with contextlib.redirect_stdout(out):
                _exec(_compile(code, "<answer>", "exec"), ns)
                if setup:
                    _exec(_compile(setup, "<setup>", "exec"), ns)
        except BaseException as e:  # the answer itself failed to run (SystemExit included)
            restore()
            return {"pass": 0, "total": _len(tests), "res": [False] * _len(tests),
                    "err": f"{_type(e).__name__}: {e}", "out": out.getvalue()[-2000:]}
        restore()
        tns = {k: v for k, v in ns.items() if not (k in B and v is not B[k])}
        tns["__builtins__"] = dict(B)
        res, err = [], None
        for t in tests:
            try:
                with contextlib.redirect_stdout(out):
                    ok = check(ast.parse(t, mode="eval").body, tns)
            except BaseException as e:
                ok = False
                err = err or f"{t}  →  {_type(e).__name__}: {e}"
            restore()
            res.append(ok)
            if not ok and err is None:
                err = f"{t}  →  False"
        return {"pass": sum(1 for r in res if r), "total": _len(tests), "res": res, "err": err,
                "out": out.getvalue()[-2000:]}

    def run_safe(code):
        restore()
        out = io.StringIO()
        err = None
        try:
            with contextlib.redirect_stdout(out):
                _exec(_compile(code, "<answer>", "exec"), {"__name__": "__main__"})
        except BaseException as e:
            err = f"{_type(e).__name__}: {e}"
        restore()
        return {"out": out.getvalue()[-4000:], "err": err}

    def run_out(code):
        out = io.StringIO()
        with contextlib.redirect_stdout(out):
            _exec(_compile(code, "<snippet>", "exec"), {"__name__": "__main__"})
        return out.getvalue()

    def grade_json(payload):
        a = _loads(payload)
        return _dumps(grade_py(a["code"], a.get("setup") or "", a["tests"]))

    def run_json(payload):
        return _dumps(run_safe(_loads(payload)["code"]))

    return grade_py, run_safe, run_out, grade_json, run_json


grade_py, run_safe, run_out, grade_json, run_json = _make()
del _make
