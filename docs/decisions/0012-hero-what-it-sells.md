# 0012: What the hero sells

- Status: accepted, option 4 (2026-11-30)
- Date: 2026-11-30

## Question

The Work section now shows Government, Payments, Gym Tracker and Ward. None of them is AI integration,
and three of the four are security work. What should the hero's headline and intro sell?

## Options

1. Keep the hero as it is: "Senior software engineer for web and mobile apps and AI integration."
2. Drop AI from the headline ("Senior software engineer for web and mobile apps.") and name the
   security work in the intro. AI integration stays in Services.
3. Lead with security in the headline ("…for secure web and mobile apps."). AI stays in Services only.
4. Keep the headline and earn it: build a real AI-integration project and add it to Work. Nothing
   changes until then.

## Constraints

- PRODUCT.md, principle 1: evidence over claims. Audiences in priority order: hiring managers, then
  engineering managers and agencies, then founders.
- PRODUCT.md, positioning: shipped security-heavy mobile systems for government and banking clients;
  can own a product end to end, including AI.
- Services are fixed (CLAUDE.md) and include AI integration.
- Ward is not AI integration (0011). The AI project has not started, and there is no work-in-progress
  slot for it (0011).
- Payments app: never say it was a demo (PRODUCT.md). It has no confirmed users, so "tens of
  thousands of people" must not attach to it.
- Karlo liked the current hero in 0008. On 2026-11-30, two independent design reviews (the impeccable
  critique and the taste review) both flagged the AI claim as unproven and security as the thread
  that runs through the work.

## Council

| Seat | Pick | Reasons | Main risk | Confidence |
| --- | --- | --- | --- | --- |
| Client (audience: hiring manager, permanent senior role) | 2 | An unproven headline claim makes the reader doubt the rest; "government and payments" is what he remembers after reading; option 3 files Karlo as a specialist | "Web" is also thinly shown | Medium-high |
| Designer | 2 | The headline breaks into two clean lines on desktop and three at 390px (down from four); the intro matches the first illustration; "secure" as an adjective is a template claim, while naming the domains is evidence | The headline alone reads as generic | Medium |
| Sales and marketing | 2 | Hiring managers read unproven AI as padding; security in the intro adds proof without narrowing the audience; option 4 leaves a known weak claim live for months | Commodity headline, so the intro must be read | Medium-high |
| Skeptic (attacked 2) | 2, reworded | Same evidence rule; security as a thread, not an identity; AI still visible in Services | Losing the AI keyword while EU hiring managers search for it; a generic headline | Medium |

## Recommendation

Option 2, four seats to none. Put AI back in the headline once a real AI project is shown in Work (the
way back from option 4).

The Skeptic's catch matters: the intro must keep "tens of thousands of people" apart from the payments
app. Proposed wording, to be agreed in chat before it goes into code:

- Headline: "Senior software engineer for web and mobile apps."
- Intro: "I join your team or build the whole product with you, from estimate to release. Security
  came first in my recent work, for government and payments. Apps I've worked on are used by tens of
  thousands of people."

Strongest argument against: the headline becomes generic, and the site loses the "AI" keyword just as
the market asks for it. Answer: AI integration is still the second service, one scroll down. An
unbacked claim in the first line costs trust in every claim after it, and the headline can carry AI
again as soon as there is a project to point to.

## Decision

Karlo (2026-11-30): keep AI in the headline, because an AI project is planned and will be added to
Work. The council's option 2 is not taken. The hero stays as it is.
