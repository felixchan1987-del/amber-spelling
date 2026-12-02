# Amber's Spelling Quest

A 40-day, NAPLAN-style (Year 3) spelling game built from the *Common* and *Difficult* columns of the spelling reference list.

- 791 words (425 Common + 366 Difficult), 20 new words a day (19 on days 32–40)
- From Day 11, one extra review word a day (30 in total), chosen from the words Amber has got wrong most often
- 821 questions in total
- Question types: choose the correct spelling, fill the gap in a sentence, find and fix the misspelt word, plus typed review words
- Progress is stored in the browser (localStorage) on the device being used

Play it at the GitHub Pages address for this repo.

## Editing words
The word bank lives in `tools/common.txt` and `tools/difficult.txt`
(`word|sentence with _|misspelling1,misspelling2,misspelling3[|H]`; `H` marks items whose distractors include a real word, so they are only asked in a sentence).
Rebuild with:

```
cd tools && python3 make_data.py ../data.js
```
