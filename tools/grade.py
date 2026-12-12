"""FIELDCRAFT grading harness. The same code runs in the browser (Pyodide) and in tools/validate.js.

grade_py: run an answer, then evaluate each test expression in the answer's namespace.
run_out:  run a snippet and return what it printed.
"""
import contextlib
import io


def grade_py(code, setup, tests):
    ns = {"__name__": "__main__"}
    out = io.StringIO()
    try:
        with contextlib.redirect_stdout(out):
            exec(compile(code, "<answer>", "exec"), ns)
            if setup:
                exec(compile(setup, "<setup>", "exec"), ns)
    except Exception as e:  # the answer itself failed to run
        return {"pass": 0, "total": len(tests), "res": [False] * len(tests),
                "err": f"{type(e).__name__}: {e}", "out": out.getvalue()[-2000:]}
    res, err = [], None
    for t in tests:
        try:
            with contextlib.redirect_stdout(out):
                ok = bool(eval(compile(t, "<test>", "eval"), ns))
        except Exception as e:
            ok = False
            err = err or f"{t}  →  {type(e).__name__}: {e}"
        res.append(ok)
        if not ok and err is None:
            err = f"{t}  →  False"
    return {"pass": sum(res), "total": len(tests), "res": res, "err": err, "out": out.getvalue()[-2000:]}


def run_safe(code):
    """Run learner code for the Run button: return printed output and the error, if any."""
    out = io.StringIO()
    err = None
    try:
        with contextlib.redirect_stdout(out):
            exec(compile(code, "<answer>", "exec"), {"__name__": "__main__"})
    except Exception as e:
        err = f"{type(e).__name__}: {e}"
    return {"out": out.getvalue()[-4000:], "err": err}


def run_out(code):
    out = io.StringIO()
    with contextlib.redirect_stdout(out):
        exec(compile(code, "<snippet>", "exec"), {"__name__": "__main__"})
    return out.getvalue()
