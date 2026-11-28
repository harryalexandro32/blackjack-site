# Murder Mystery cases

Each case is one file exporting a plain object. `01-last-toast.js` is the worked example. Copy its shape.
These files are server-only: the browser never loads them (`.vercelignore` keeps them off the site), and the
table server sends each player only their own card.

## Shape

| Field | What it is |
|---|---|
| `id` | short kebab-case id, unique |
| `title`, `setting`, `intro` | shown to everyone. `intro` is the opening story (no hints about the killer) |
| `level` | 1 Rookie, 2 Detective, 3 Inspector, 4 Mastermind (see below) |
| `victim` | `{ id, name, about }` |
| `times` | 5 time slots, e.g. `["20:00","20:30","21:00","21:30","22:00"]`. Every character answers every slot |
| `objects` | 6 objects `{ id, name, about }`. One is the weapon; the others are believable alternatives |
| `cast` | 5 to 8 characters (see below) |
| `clues` | 10 to 12 face-down clues `{ id, title, text }`. The title shows from the start, the text only once the group votes it open. Only 5-6 get opened per game |
| `coroner` | one line per round (5 lines = 5 rounds, 6 = 6 rounds). It narrows the weapon and the time step by step, never names a person |
| `solution` | `{ killer, weapon, killerBrief, how, giveaways, cover, lies }`, sealed with `node tools/mystery-seal.mjs` |

### Characters

`{ id, name, role, about, brief, secret, dodge, core, answers }`

- `about`: public one-liner. `brief`: private, who you are and what you want, in the second person.
- `secret`: a private, personal secret that is NOT the murder (an affair, a debt, a theft). Optional.
- `dodge`: topics this character may refuse with "I'd rather not talk about that" (needs a secret; never the killer).
- `core: true`: this character is always played. The killer must be core, plus any character whose
  knowledge the solution can't do without. The case's minimum players = max(4, number of core characters).
- `answers`: what the character says when asked. Topic keys:
  - `"time:21:30"`: "Where were you around 21:30, and what did you see?" (required for every slot)
  - `"person:<id>"`: "What do you know about X?" (victim or another character; never themself)
  - `"object:<id>"`: "What do you know about the X?"
  Missing person/object answers become "Nothing useful comes to mind."

**Innocent answers are always true.** They can be vague, partial or mistaken (someone saw "a man in a dark
jacket"), and two innocents can contradict each other because of what each could see. That's the point.

### The killer

- The killer's `answers` are true too, except for the times in `solution.cover`: the cover story, which the
  app says in place of the truth. Leave the true answer for a covered slot out of `answers`.
- `solution.lies`: alternative answers the killer can give by spending their one lie (they get another for each
  wrong arrest). Write lies for the 1-3 topics where the truth is dangerous. Any other topic's lie is
  "I don't know anything about that."
- `killerBrief`: what really happened, told to the killer in the second person, plus their story.
- `how` (shown at the end): what happened. `giveaways`: the 3-6 facts that, put together, prove it.

## Writing rules

1. The solution must be reachable from answers alone (clues help but only 5 of 12 open).
2. The killer's cover story agrees with every coroner line and every single clue on its own. It breaks only when
   two facts from different places are put side by side.
3. At least 2 innocents look suspicious: a motive, a dodge, a lie-shaped hole in their timeline.
4. Every coroner line fits at least 2 objects until the last one or two.
5. No real people, brands, or existing mystery stories. Indonesian settings and names are welcome.

## Levels

- **1 Rookie**: one clear contradiction breaks the cover; weapon obvious by round 3; one red herring.
- **2 Detective**: needs 2-3 facts combined; 2 red herrings; innocents with secrets that look bad.
- **3 Inspector**: staged scene or misleading time of death; several innocents hiding things; the obvious weapon is wrong.
- **4 Mastermind** (detective-manga style): a trick murder. The killer's alibi looks airtight because of a
  trick: a time trick, a locked room, a delayed mechanism, a swapped identity, a staged accident. Solving it means
  working out how the trick works from 3+ scattered small facts. 6 rounds.
