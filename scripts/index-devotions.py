"""Build a bilingual index of titles and links only, from the two public catalogues and sitemap."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse
from xml.etree import ElementTree as ET
import json
import re
import sys

class Titles(HTMLParser):
    def __init__(self, prefix, data):
        super().__init__()
        self.prefix, self.key, self.titles = prefix, None, {}
        self.feed(data)
    def handle_starttag(self, tag, attrs):
        path = dict(attrs).get("href") or ""
        if tag == "a" and path.startswith(self.prefix):
            self.key = path[len(self.prefix):]
            assert re.fullmatch("[a-z0-9-]+", self.key)
            self.titles[self.key] = ""
    def handle_data(self, data):
        if self.key:
            self.titles[self.key] += data
    def handle_endtag(self, tag):
        if tag == "a":
            self.key = None

def main(en, ar, xml):
    titles = Titles("/duas/", Path(en).read_text(encoding="utf8")).titles
    arabic = Titles("/ar/duas/", Path(ar).read_text(encoding="utf8")).titles
    urls = {urlparse(n.text).geturl() for n in ET.parse(xml).iterfind(".//{*}loc")}
    assert len(titles) == 72 and titles.keys() == arabic.keys()
    entries = []
    for key,name in titles.items():
        for prefix in ("","ar/"):
            assert "https://thaqalayn.com/"+prefix+"duas/"+key in urls
        assert 1 < len(name.strip()) < 180 and 1 < len(arabic[key].strip()) < 300
        kind = ("Ziyarat" if key.startswith(("ziy","ziyr")) else
                "Weekday" if key.startswith("sahifa-sajjadiya-the-supplication-for-") and key.endswith("day") else
                "Sahifa" if key.startswith("sahifa-sajjadiya-") else "Dua")
        entries.append(dict(id=key,section=kind,title=name.strip(),arabic=arabic[key].strip()))
    Path("apps/web/lib/devotions.json").write_text(json.dumps(entries,ensure_ascii=False,indent=2)+"\n",encoding="utf8")
    print({k:sum(r['section']==k for r in entries) for k in ('Dua','Ziyarat','Weekday','Sahifa')})

if __name__ == '__main__':
    main(*sys.argv[1:])
