# Amber's Spelling Quest

A 40-day, NAPLAN-style (Year 3) spelling game built from the *Common* and *Difficult* columns of the spelling reference list.

- 791 words (425 Common + 366 Difficult), 20 new words a day (19 on days 32–40)
- From Day 11, one extra review word a day (30 in total), chosen from the words Amber has got wrong most often
- 821 questions in total
- Question types: choose the correct spelling, fill the gap in a sentence, find and fix the misspelt word, plus typed review words
- Rewards: coins (combo and star bonuses), a sticker for every finished day, mystery-egg stickers bought with coins, daily streak
- Arcade: Bubble Pop, Letter Builder, Speed Check, Rocket Rescue, Word Search — using only words from days already reached, with past mistakes shown more often
- Shop: spend coins on furniture, wallpaper and floors for My Room (drag to arrange), and outfits, hair and accessories for My Dolls; buy extra doll friends (incl. Mermaid and Fairy), up to 20, each with her own outfit and name
- Daily time limit (default 20 min, set in For parents): a 2-minute warning, a started day can always be finished, then an end-of-day summary with encouragement; grown-ups can add 10 minutes
- Progress is stored in the browser (localStorage) on the device being used

Play it at the GitHub Pages address for this repo.

## Editing words
The word bank lives in `tools/common.txt` and `tools/difficult.txt`
(`word|sentence with _|misspelling1,misspelling2,misspelling3[|H]`; `H` marks items whose distractors include a real word, so they are only asked in a sentence).
Rebuild with:

```
cd tools && python3 make_data.py ../data.js
```

## Writing Week
One NAPLAN-style writing topic a week (12 weeks), alternating narrative and persuasive. Plan → write (optional 40-minute timer) → "Penny the Pencil" checks it:
- Always on (offline): spelling (from the word bank + common slips), capitals, "I", doubled words, "should of", "we was", "a/an", run-on sentences, plain words, paragraphing and text-type tips.
- Optional Super Coach: with an Anthropic API key entered in the grown-ups settings (stored only on the device), each piece is marked against the 10 NAPLAN writing criteria with highlighted mistakes, suggestions, wow-word upgrades and a note for parents.
Writing time does not count towards the daily game-time limit.

## OC Prep
- Thinking Skills: 36 original critical-thinking/problem-solving questions (main idea, assumptions, strengthen/weaken, flawed reasoning, "who is right?", must-be-true, logic puzzles) plus generated ordering, code, calendar and position puzzles. Quick 10 (explanation after each) or full test (30 questions, 30 minutes).
- Maths Reasoning: 20 question generators at about Year 4 level (unlimited fresh questions, no calculator). Quick 10 or full test (35 questions, 40 minutes).
- Writing: 12 Selective-style prompts (story, persuasive, diary, letter), 30-minute timer, Penny feedback (Super Coach uses practice criteria, not official ones).
- Results are saved with a review of every question; missed bank questions come back first.

## Animal Groups (collective nouns)
45 groups (a pride of lions, a mob of kangaroos, a flamboyance of flamingos, a bunch of bananas, a fleet of ships…). Rounds of 10: name the group, pick the animals/things, fill the gap in a sentence, and two matching rounds. Every group answered correctly for the first time is won for "My Animal Park" and can be placed in My Room.
