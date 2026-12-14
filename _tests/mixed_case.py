"""Emulate Pages custom 404 responses and test the actual shortcut HTML offline."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
origin = "https://kchorst.github.io"
targets = {"/Travel-Prep/": "travelprep", "/VisaBrowser/": "visabrowser"}
suffix = "?source=pilot&x=a%20b#country=AS"


def serve(route):
    path = route.request.url[len(origin):].split("?")[0]
    if path in targets and not missing:
        route.fulfill(content_type="text/html", body="<h1>App</h1>")
    elif path in ("/travelprep/", "/travel-prep/", "/visabrowser/", "/visa-browser/"):
        route.fulfill(path=root / path.strip("/") / "index.html")
    else:
        route.fulfill(status=404, content_type="text/html", path=root / "404.html")


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    page = browser.new_page(viewport={"width": 375, "height": 812})
    page.set_default_timeout(4000)
    page.route(origin + "/**", serve)
    missing = False
    for target, slug in targets.items():
        for variant in (slug, slug.upper(), target.strip("/").swapcase(),
                        "travel-prep" if slug == "travelprep" else "visa-browser", slug.replace("p", "P").replace("b", "B"),
                        "TRAVEL-PREP" if slug == "travelprep" else "VISA-BROWSER"):
            for slash in ("", "/"):
                page.goto("data:text/html,Start")
                page.goto(origin + "/" + variant + slash + suffix, wait_until="commit")
                page.wait_for_url(origin + target + suffix)
                assert page.url == origin + target + suffix
                page.go_back()
                assert page.url == "data:text/html,Start"
    missing = True
    for path in [*targets, "/TravelPrep/a", "/visaBrowser.js", "/travel--prep",
                 "/VisaBrowser/sw.js", "/random", "/TravelAgent/", "/TravelPrep%2F"]:
        url = origin + path + suffix
        assert page.goto(url).status == 404
        assert page.url == url and page.locator("h1").inner_text() == "Page not found"
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    browser.close()
    print("24 navigation checks and 9 preserved 404s passed")
