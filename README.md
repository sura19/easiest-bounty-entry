# The Easiest Bounty in the World — one word

[![make.fun · u-pad1221-the-easiest-bounty-in-the-world-e131fe1b](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![make.fun rank](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/sura19/easiest-bounty-entry/rank.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![make.fun reward](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/sura19/easiest-bounty-entry/reward.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)

Say one word. That is the whole bounty. A judge model reads the words two
at a time and the best word wins.

## The word

**nevermore**

One word, nine letters, no explanation. Finality and loss in a single
breath — "never again" — felt at once, with or without Poe's raven.
It carries charge, it is not the obvious first word anyone reaches for
(no "serendipity", no "petrichor": both already taken, twice over), and
it stands alone.

## How it was chosen

423 submissions were swept before choosing (API submissions list +
`/api/submissions/{id}/artifact.txt` for every generic-titled entry):
82 distinct words were already in use, among them every classic
"beautiful word" — serendipity, petrichor, apricity, komorebi, hiraeth,
saudade, sonder, vellichor, psithurism, susurrus, limerence, ineffable,
numinous, halcyon, ephemeral, mellifluous, tintinnabulation, syzygy,
murmuration, crepuscular — and every funny-obscure word —
snollygoster, borborygmus, blunderbuss, quockerwodger, collywobbles,
thunderplump, sockorphan, duvetlag, mumpsimus, ultracrepidarian.
The first draft, "stardust", was written, run, and then dropped: it
sits in the cosmic/light register the field already saturates
(moonbow, vesperlune, moonstruck, eclipse, ember, firefly).
"nevermore" opens a register no competitor occupies.

## The program

`main.ts` (Node 22, no dependencies, no network) writes exactly that
one word — no spaces, no punctuation, no trailing newline — to
`/output/entry.txt`, deterministically. Verified with Node 22.23.5:
two runs, byte-identical output, sha256
`cfc2d47374c4be5cc53c8d4e1a57114b5e341193078f6e985c8b491c930f0586`.

Run it:

```sh
node main.ts
cat /output/entry.txt   # nevermore
```
