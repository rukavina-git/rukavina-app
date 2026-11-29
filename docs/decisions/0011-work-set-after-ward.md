# 0011: Work project set after Ward

- Status: accepted, option 1 (2026-11-29)
- Date: 2026-11-29

## Question

Now that Ward is public, which projects go in the homepage Work section and in what order, how is Ward
framed, and where does Adria VA go?

## Options

1. Work: Government platform (NDA), Payments app (NDA), Gym Tracker, Ward (last). Adria VA leaves the
   site until a for-businesses page exists (built later, with the planned Adria VA redesign).
2. Same Work set. Build a minimal for-businesses page now, with Adria VA as its proof.
3. Same Work set. Adria VA stays on the homepage only as a short mention or link, not a full project.
4. Work: Government, Payments, Gym Tracker only (Ward not shown yet). Adria VA as in option 1.

## Constraints

- Karlo (2026-11-29): Adria VA is now the weakest project and moves to the for-businesses page. Ward
  goes last: he knows the other three in depth, Ward "has a lot of holes" and is lowest in priority of
  what he can talk about.
- The site is one page (hero, Work, Services, About, Contact) plus Privacy. The for-businesses page
  planned in PRODUCT.md and 0002 does not exist yet.
- Work today shows Government, Payments, Gym Tracker, Adria VA in the E1 scroll stage (0010). NDA
  projects get illustrations only; the others show real screens.
- The "AI project (work in progress)" slot from the launch set (PRODUCT.md) never reached the code.
- Ward, from ward.rukavina.app (2026-11-29): free, MIT, a local Claude Code plugin (MCP server, three
  skills, deterministic analyzers) that checks an Android app against OWASP MASVS before release.
  Every finding cites file:line; it states what it could not check; no PASS, no score. It makes no LLM
  calls of its own. Its site shows 0.17.0 in the footer and "Ward 1.0" on the install page.
- Ward is not "AI integration" in the Services sense (Karlo). No eval numbers on the portfolio
  (proposed, not yet confirmed).

## Council

| Seat | Pick | Reasons | Main risk | Confidence |
| --- | --- | --- | --- | --- |
| Client (audience: hiring manager, permanent senior role) | 1 | Ward shows he is current and has judgment (no PASS, cites file:line, states its limits); Adria VA beside the NDA work lowers the read of his level; a business page now is the wrong timing | Interview questions hit Ward's holes; the version mismatch reads as careless | Medium-high |
| Designer | 1 | Ward's real report UI keeps two illustrations and two real screens, ending on a real thing; four swaps pace the pinned stage better than three; a thin page or a one-line link looks unfinished and breaks "show, don't label" | Ward's picture: a full report screenshot reads as a generic dashboard; crop to one finding with its file:line and "could not check" note | Medium |
| Sales and marketing | 1 | Ward is the only security proof a visitor can verify (both security projects are NDA); Adria VA does not serve the top three audiences; a thin business page sells badly | Interview exposure and the version mismatch; founders lose the only paid-client proof for now | Medium-high |
| Skeptic (attacked 1) | 3 | Keeps web and client-discovery proof for one line of copy; Ward stays last as real public code; defers the page without losing the proof | An interviewer goes deep on Ward; Ward must not go live until its versions match | Medium |

All four seats agree on Ward's framing: a free, open-source tool Karlo built that checks an Android app
against OWASP MASVS before release, cites every finding by file and line and says what it could not
check. No scores, no eval numbers, not presented as AI integration. All four ask that the 0.17.0 vs
"Ward 1.0" mismatch be fixed before the site links to Ward.

## Recommendation

Option 1, three seats to one, with two conditions:

1. Fix the version mismatch on ward.rukavina.app before the Ward entry ships.
2. Give the for-businesses page (with the Adria VA redesign) a plan in `docs/plans/` with a target date,
   so "until a business page exists" does not become "never".

Ward's picture is a crop of one real finding (file:line citation and the "could not check" note), not
the full report. Copy follows the shared framing above and is agreed in chat before it goes into code.

Strongest argument against (Skeptic): without Adria VA the site has no web project and no proof of
discovery with a client, which founders care about, while the services say "web and mobile". Answer:
rukavina.app and ward.rukavina.app are themselves shipped web work, and a one-line orphan link (option 3)
breaks "show, don't label". The gap is real for founders, which is why condition 2 matters.

## Decision

Karlo (2026-11-29): Option 1. Ward's real version is 0.17.0; "1.0" on its site means the first
release goal, not a shipped version. Adria VA's redesign comes in the next week or two, so no separate
plan is needed for condition 2. Prepare the main page now.
