#!/usr/bin/env python3
"""Read the public portfolio's displayed project links and report their HTTP availability."""

from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from html.parser import HTMLParser
import json
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit
from urllib.request import Request, urlopen

PORTFOLIO = "https://sams-portfolio.fly.dev/"
USER_AGENT = "Sam French portfolio link audit (https://sams-portfolio.fly.dev/)"


class ProjectLinks(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []

    def handle_starttag(self, tag, attrs):
        if tag != "a":
            return
        attrs = dict(attrs)
        href = attrs.get("href", "")
        if "project-link" in attrs.get("class", "").split() and urlsplit(href).scheme == "https":
            self.links.append(href)


def request(url):
    return urlopen(Request(url, headers={"User-Agent": USER_AGENT}), timeout=16)


def check(url):
    try:
        with request(url) as response:
            return {"url": url, "status": response.status, "final": response.url,
                    "ok": response.status == 200 and urlsplit(response.url).netloc == urlsplit(url).netloc}
    except HTTPError as error:
        return {"url": url, "status": error.code, "ok": False}
    except (URLError, TimeoutError) as error:
        return {"url": url, "error": type(error).__name__, "ok": False}


def main():
    try:
        with request(PORTFOLIO) as response:
            page = response.read(1_000_000).decode("utf-8")
    except (URLError, TimeoutError, UnicodeDecodeError) as error:
        print(json.dumps({"error": type(error).__name__, "site": PORTFOLIO}))
        return 1
    parser = ProjectLinks()
    parser.feed(page)
    urls = list(dict.fromkeys(parser.links))
    if not urls:
        print(json.dumps({"error": "No project links found", "site": PORTFOLIO}))
        return 1
    with ThreadPoolExecutor(max_workers=6) as pool:
        rows = list(pool.map(check, urls))
    print(json.dumps({"at": datetime.now(timezone.utc).isoformat(), "rows": rows}))
    return int(any(not row["ok"] for row in rows))


if __name__ == "__main__":
    raise SystemExit(main())
