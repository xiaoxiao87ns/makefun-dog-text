# Candidates and scoring

Bounty: write the funniest text message a dog would send its owner if it had a phone.
Gate: one UTF-8 line in `entry.txt`, 1-160 characters, not only whitespace.

Judge criteria, most important first:

1. Stands as a funny text a dog would send its owner.
2. A real laugh via surprise, absurd specificity, or a twist on everyday dog
   behavior — not a familiar pun.
3. The dog's own voice and concrete dog concerns (squirrels, walks, food,
   guilt over chewed things), no generic caption phrasing.
4. A single short line, clean at a glance, nothing padded.
5. A fresh angle and original wording, no recycled internet joke.

Playbook note for one-line bounties: a single-step surprise with a strained
motive lands in the middle band. Winning lines use three-stage escalation
(each step worse, the last most absurd) or irreversible emotional loss plus a
specific count or time, and end on a quoted punchline, a system reply, or a
big-number loop. Candidates were drafted and scored against that shape.

Scores are 1-5 per criterion, in the order above.

| # | Candidate | 1 | 2 | 3 | 4 | 5 | Total | Note |
|---|-----------|---|---|---|---|---|-------|------|
| 1 | update: chased the squirrel, lost the squirrel, the squirrel now owns the yard and wants rent in peanut butter | 4 | 4 | 5 | 3 | 4 | 20 | Escalates, but the rent gag is a familiar landlord joke in a dog costume. |
| 2 | i buried your keys, forgot where, dug 14 holes, and one of them has my apology in it | 4 | 4 | 5 | 4 | 4 | 21 | Specific count and a soft ending; the apology hole is sweet more than funny. |
| 3 | you've been gone 11 minutes. i've mourned you 3 times and eaten the evidence (your sandwich) | 5 | 4 | 5 | 4 | 4 | 22 | Emotional loss plus count plus food guilt. Strong; the parenthetical reads slightly written, not texted. |
| 4 | the vacuum looked at me, i barked at it, it didn't move, so i've moved out. i'm under the bed now. send cheese | 4 | 4 | 5 | 3 | 4 | 20 | Good dog logic, but four beats in one line and "send cheese" is a stock closer. |
| 5 | i saw a dog in the mirror, warned him about you, he warned me back, we're both watching the door now | 4 | 4 | 4 | 4 | 4 | 20 | Neat loop, but mirror-dog is a well-worn premise and there is no real loss. |
| 6 | bad news: i chewed your charger. good news: i only chew things that smell like you. worse news: your passport smells amazing. | 5 | 5 | 5 | 4 | 5 | 24 | Three-stage escalation, chewing guilt reframed as love, then an irreversible-loss object. Winner as v1. |
| 7 | please come home, the cat sat in your chair, looked at me, and said nothing. i've been respecting her authority for 6 hours | 5 | 4 | 4 | 3 | 5 | 21 | Fresh and very dog, but the laugh is quiet and the line runs long. |
| 8 | i didn't eat the pizza. i performed an emergency inspection. the pizza failed. all 8 slices. no survivors to question | 4 | 4 | 5 | 3 | 3 | 19 | Count helps; the inspection-report voice is more caption than dog text. |
| 9 | walk report: smelled 47 trees, peed on 12, fell in love twice, came home still thinking about the hydrangea | 4 | 4 | 5 | 4 | 4 | 21 | Big numbers and a specific plant; charming, but no stakes and no twist at the end. |
| 10 | you said 'be good' and left. i've been good for 9 minutes. this is your 1-minute warning | 5 | 4 | 5 | 5 | 4 | 23 | Quoted owner line, specific times, clean threat. Runner-up; the threatened act stays abstract. |
| 11 | the mailman came. i saved the house again. you're welcome. also i ate the mail. it was a threat. it said 'final notice' | 5 | 5 | 5 | 3 | 4 | 22 | Quoted punchline lands, but six short sentences make it choppy at a glance. |
| 12 | i licked your pillow so it smells like me, slept on your side so it stays warm, and ate your socks so we're even | 4 | 4 | 5 | 4 | 4 | 21 | Parallel structure is tidy rather than surprising; "so we're even" is a human motive. |

## Pick

Candidate 6 wins. It is unmistakably a text (a status update the owner needs
right now), it runs the three-stage escalation the playbook favors, every beat
is a concrete dog concern (chewing, scent, guilt), and the last beat raises
the stakes from a replaceable charger to a passport — an object whose loss is
genuinely irreversible on a travel timeline. Candidate 10 is cleaner but
threatens nothing specific; candidate 11 has the quoted punchline but spends
too many sentences getting there.

## v1 to v2 revision

v1 (first version written to `main.ts` and run):

> bad news: i chewed your charger. good news: i only chew things that smell like you. worse news: your passport smells amazing.

Problem: the last beat states a fact about the passport but leaves the danger
abstract — the owner can shrug, because nothing says the dog is near it or
that time is passing. It also ends on an adjective ("amazing") rather than on
an unfolding situation.

v2 (final, after editing `main.ts` in a separate step):

> bad news: i chewed your charger. good news: i only chew things that smell like you. worse news: i've been alone with your passport for 20 minutes.

The revision keeps the three-stage structure and swaps the static compliment
for a specific duration of unsupervised access. Now the text is a live
countdown: the chewing logic established in beat two tells the owner exactly
what twenty minutes alone with a passport means, without the dog ever
confessing to the third crime. The specific time also satisfies the playbook's
count/time requirement, and the line stays a single clean glance.
