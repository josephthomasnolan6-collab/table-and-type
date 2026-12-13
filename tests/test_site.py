import unittest
from pathlib import Path
import re
ROOT=Path(__file__).resolve().parents[1]
class WebsiteTests(unittest.TestCase):
 def test_anchors(self):
  h=(ROOT/'index.html').read_text(); self.assertTrue(all(f'id="{x}"' in h for x in re.findall(r'href="#([^"]+)"',h)))
 def test_assets(self):
  h=(ROOT/'index.html').read_text()
  for x in ['style.css','app.js']: self.assertTrue((ROOT/x).is_file()); self.assertIn(x,h)
 def test_packages(self):
  h=(ROOT/'index.html').read_text(); self.assertTrue(all(f'value="{x}"' in h for x in re.findall(r'data-pack="([^"]+)"',h)))
 def test_launch_gate(self):
  self.assertIn('Orders and payments are not open',(ROOT/'index.html').read_text())
if __name__=='__main__': unittest.main()
