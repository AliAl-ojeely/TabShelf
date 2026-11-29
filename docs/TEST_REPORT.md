# TabShelf v0.1.0 verification

| Test | Result |
|---|---|
| Node.js application and security checks | 34/34 passed on Windows after icon update |
| Chromium popup, real model/service, simulated extension APIs | 22/22 passed |
| Native unpacked extension on a real browser profile | Installed icons confirmed by owner; broader acceptance checklist remains open |

The browser run exercises the actual local HTML/CSS/JavaScript and the real service functions, with simulated chrome storage/windows/tabs and clipboard. JSON and TXT downloads were exercised with real browser downloads where applicable. It does not prove native permissions, actual tab creation, clipboard access, or persistence across browser restarts. A native extension launch was attempted in the headless environment, but extension service workers did not start. See `ACCEPTANCE.md` for manual verification. Screenshots use synthetic test data; new installations start empty.

Local automated checks: `node --test`. Optional browser test: `python tests/browser_smoke.py --browser PATH_TO_CHROMIUM --output QA_OUTPUT` (requires Playwright, not an extension dependency).

Publication preparation: reconstructed the exact installed source from the starter, icon refresh, and (for TabShelf) toolbar fix packages. Runtime bytes remain unchanged by this publication kit. See `NODE_TEST_RESULTS.txt` for the fresh automated run.
