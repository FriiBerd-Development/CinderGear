"""Headless smoke test: boot the game, play a few floors, fail on any JS error."""
import sys, pathlib
from playwright.sync_api import sync_playwright

URL = (pathlib.Path(__file__).resolve().parent.parent / "index.html").as_uri()
errors = []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 768, "height": 672})
    pg.on("pageerror", lambda e: errors.append(str(e).split("\n")[0]))
    pg.goto(URL)
    pg.wait_for_timeout(1500)
    for fl in (1, 5, 12, 25, 41):
        res = pg.evaluate("""(fl) => {
            newRun(true, fl);
            if (state === 'cutscene') { CS.active = false; CS.onDone && CS.onDone(); }
            CON.god = true;
            for (let i = 0; i < 600; i++) { update(1/60); clearInputEdge(); }
            return {state, floor: G.floor, enemies: F.enemies.length};
        }""", fl)
        print("floor", fl, res)
        if res["state"] != "play":
            errors.append(f"floor {fl}: state is {res['state']}")
    b.close()
if errors:
    print("FAILED:", *errors, sep="\n  ")
    sys.exit(1)
print("smoke test passed")
