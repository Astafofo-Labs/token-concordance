import json, subprocess, unittest
from pathlib import Path

COMMAND = ['node', 'main.js']
BUILD = []

class Examples(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        if BUILD:
            subprocess.run(BUILD, check=True, timeout=60)

    def test_contract(self):
        for data, expected in json.loads(Path('cases.json').read_text()):
            with self.subTest(data=data):
                p = subprocess.run(COMMAND, input=data, text=True, capture_output=True, timeout=5)
                self.assertEqual(p.returncode, 0, p.stderr[:200])
                self.assertEqual(json.dumps(json.loads(p.stdout), sort_keys=True), json.dumps(expected, sort_keys=True))

    def test_empty(self):
        p = subprocess.run(COMMAND, input='', text=True, capture_output=True, timeout=5)
        self.assertEqual(p.returncode, 2)
