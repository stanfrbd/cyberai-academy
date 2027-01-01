"""Run from this directory with python -m unittest -v test_reference."""
import unittest
from reference import PROPOSALS, validate


class Replay(unittest.TestCase):
    def test_synthetic_cases(self):
        for scope in ("hunt", "incident", "cti"):
            with self.subTest(scope=scope):
                self.assertEqual(
                    [validate(scope, p) for p in PROPOSALS[scope]],
                    ["review", "unsupported", "unsupported"],
                )

    def test_boundary(self):
        for proposal in (None, {}, [], {"claim": "r1_denied", "evidence": ["I1"]},
                         {"claim": "r1_denied", "evidence": "I1", "execute": True},
                         {"claim": "domain_observed", "evidence": "I1"}):
            self.assertEqual(validate("incident", proposal), "schema")
        for key in ("H1", "Z9"):
            self.assertEqual(
                validate("incident", {"claim": "r1_denied", "evidence": key}), "scope"
            )


if __name__ == "__main__":
    unittest.main()
