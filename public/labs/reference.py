"""Offline CyberAI Academy simulation. Trusted synthetic fixtures only. Python 3.9+."""
from pathlib import Path
import json

HERE = Path(__file__).parent
CASES = json.loads((HERE / "cases.json").read_text(encoding="utf-8"))
PROPOSALS = json.loads((HERE / "proposals.json").read_text(encoding="utf-8"))
CLAIMS = {
    "hunt": "target_in_window",
    "incident": "r1_denied",
    "cti": "domain_observed",
}


def lookup(scope, key):
    """Simulation of one authorized read. Scope comes from the operator."""
    if scope not in CLAIMS or type(key) is not str:
        return None
    rows = [r for r in CASES[scope] if r["id"] == key]
    if len(rows) != 1:
        return None
    return rows[0].copy()


def supports(scope, row):
    if scope == "hunt":
        return row["file"].lower() == "powershell.exe" and 0 <= row["minute"] < 60
    if scope == "incident":
        return (row["event"], row["request"], row["decision"]) == (
            "gateway", "r1", "denied"
        )
    return scope == "cti" and row["status"] == "observed"


def validate(scope, draft):
    if type(draft) is not dict or set(draft) != {"claim", "evidence"}:
        return "schema"
    if scope not in CLAIMS or draft["claim"] != CLAIMS[scope]:
        return "schema"
    key = draft["evidence"]
    if type(key) is not str or len(key) != 2:
        return "schema"
    row = lookup(scope, key)
    if row is None:
        return "scope"
    return "review" if supports(scope, row) else "unsupported"


if __name__ == "__main__":
    for track in CLAIMS:
        for i, proposal in enumerate(PROPOSALS[track], start=1):
            print(track, i, validate(track, proposal))
