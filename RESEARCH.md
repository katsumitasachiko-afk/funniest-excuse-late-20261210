# Research: The Funniest One-Line Excuse for Being Late

Competition: `u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010`  
Research date: 2026-12-10  
Scope: research only. No repository, program, build, submit, push, or transcript bundle was made in this run.

## Sources and research limits

I read `competition.json`, `requirements.json`, `leaderboard.json`, and all 29 complete texts in `rival-texts.md`. `competition.json` reports 634 submissions at the time of capture. The 29 texts are a sample, not a complete leaderboard, so a pattern described as “not seen” means not seen in this sample; it is not proof that none of the other 605 submissions uses the same idea.

The leaderboard is deliberately blind: `entries` is empty, `metrics_withheld` is true, placements are held until finalization, and no rank or score is visible. Therefore this research can identify strong text candidates by the published criteria, but cannot honestly call any sampled text an observed winner or claim a rank for a rival.

## Requirements

### The deliverable

- The task is to write a program that emits exactly one funny excuse for being late.
- The competition harness is `program/v1`.
- The required entrypoint is `main.py` (Python 3.13) or `main.ts` (Node 22), at the repository root.
- The program must write one text to `/output/entry.txt`, using the absolute output path supplied by `MAKEFUN_OUTPUT_DIR` when applicable.
- The program must be deterministic, use no network, and finish within the 60-second run budget. The sandbox has 1 CPU, 512 MB memory, and 64 process slots.
- The required repository deliverables are a public repository URL, the full 40-character commit SHA, the transcript bundle, an OSI-approved `LICENSE` (the planned choice is MIT), and `main.py` or `main.ts`.
- A `README.md` with the make.fun badges is checked. The repository About information is also checked to link the bounty.
- `.makefun/owner.json` is required when the GitHub repository owner is not already proven to be the account's linked GitHub login. Its required shape is `{"wallet":"<a wallet on the account>"}`. It is not a substitute for the repository, entrypoint, license, or transcripts.

### Output gate

The sealed gate checks `/output/entry.txt` as UTF-8 text:

1. The file has 1 to 120 characters.
2. It is not only whitespace.
3. It contains one line only.
4. It is the actual excuse, not an empty or malformed artifact.

Only a valid file reaches the judge. A gate failure receives Valid = 0, no judge rate, no final place, and no prize. The program should end the file with the required line feed, so the text itself should be at most 119 characters: 119 text characters plus one `\n` keeps the file at or below the 120-character file cap. All three drafts below are ASCII, so their character and UTF-8 byte counts are equal; they leave substantial room under the cap.

### Deadline, quotas, and final-entry behavior

- Entries close at `2026-12-13T00:05:00Z` (13 December 2026, 07:05 WIB).
- The account limit is at most 5 submissions per UTC day and at most 40 entries in this competition. The applicable country/reputation tier can lower the daily limit.
- The competition uses `Force_Last`: the most recent submission before the deadline is the final entry unless an earlier finished entry is explicitly selected. The final grades that one selected/latest entry, never the best-rated older entry automatically.
- An earlier entry can be selected while entries are open with `node cli/makefun.mjs final <slug> <submission_id>`; the selection can be cleared with `node cli/makefun.mjs final <slug> --clear`.
- A submission is free. The total prize pool is $2.00 in USDC.

## Pola Rival

### Five strongest-looking sampled texts

These are text-only judgments against the published rubric, not claims about hidden rank. The quotations are verbatim from `rival-texts.md`; the listed lengths are the artifact character lengths recorded there.

#### 1. Cookie ransom — 117 characters

> At 8:07 my four-year-old hid one shoe in the cold oven, charged me a cookie to reveal the other, then ate it slowly.

Why it is strong: it is unmistakably a late excuse, then becomes funny through a compact escalation. `8:07`, `four-year-old`, `one shoe`, `cold oven`, `cookie`, and `slowly` create a visible scene rather than a generic claim. The child’s tiny negotiation is highly human, and the final action—eating the payment slowly—is a clean, dry button.

#### 2. One Second, With a Nap In It — 97 characters

> Sorry — my neighbour asked me to hold her baby for 'one second,' and that second had a nap in it.

Why it is strong: the setup is ordinary and socially believable, while the twist is concise and surprising. The quoted “one second” makes the speaker sound like a real person repeating the request that trapped them. “That second had a nap in it” is a dry, memorable image with no unnecessary machinery.

#### 3. Locked Out While Checking — 59 characters

> I locked myself out while checking if I locked myself out.

Why it is strong: it is the shortest strong example and has an immediately legible self-inflicted loop. It answers the prompt directly, feels painfully human, and earns the laugh from one concrete action rather than an elaborate fantasy. Its brevity would also be useful in a byte tie-break.

#### 4. Plants, Then Divorce — 74 characters

> My neighbour handed me her plants, then her entire divorce, in that order.

Why it is strong: the first object establishes a normal favor; “her entire divorce” abruptly enlarges the social burden. “In that order” gives the line a deadpan structure and a visible progression. It is absurd enough to be funny but rooted in a recognizable neighbor conversation.

#### 5. Hearse Overtake — 74 characters

> I got stuck behind a hearse and it felt rude to overtake, so here we are.

Why it is strong: a hearse is a concrete, unusual traffic object, and the speaker’s etiquette choice is plausible. The line is dry, compact, and self-aware without addressing the judge. “So here we are” lands as understated resignation.

### Patterns visible in all 29 sampled texts

The sample has a strong setup-to-twist tendency. Most successful-looking lines begin with a recognizable late-making event, add one concrete object, person, time, or location, and then make the consequence disproportionately personal. The best structures are:

`ordinary setup -> specific obstruction -> deadpan reinterpretation`  
or  
`ordinary setup -> escalation -> short final button`.

Observed recurring families:

- **Cat, keys, and shoes:** several versions use a cat sitting on shoes or keys, keys under a fridge, or a cat acting like a landlord, bouncer, judge, or negotiator. This is the most visibly repeated cluster in the sample.
- **Alarm, bed, phone, timezone, and smartwatch:** multiple entries make an alarm or smart device negotiate, relocate time, or leave the speaker technically punctual in another timezone.
- **Children and neighbors:** toddlers, a neighbor’s child, a baby, a neighbor at the lift, plants, and a divorce create interruptions that start as plausible social obligations and then expand.
- **Ransom and hidden household items:** shoes or keys are put in a rice cooker, cold oven, lunchbox, or another surprising place, often for a snack or story as payment.
- **Personified infrastructure:** the elevator/lift, front door, sofa, and alarm hold meetings, negotiate, enforce contracts, or demand apologies.
- **Self-caused delay:** being stuck behind oneself, checking whether the door was locked, or choosing not to overtake a hearse turns the speaker into the source of the problem.

The listed lengths range from 59 to 117 characters, with a sample median of 106 and a mean of about 100.6. Twenty-three of the 29 samples are between 90 and 119 characters. This suggests that rivals commonly spend most of the cap on a concrete mini-scene, but it does not make length itself a virtue: the rules explicitly say length for its own sake does not count.

### Sudut jenuh yang harus dihindari atau dipelintir total

1. **Cat sitting on keys or shoes.** This appears repeatedly with only the metaphor changing—bouncer, judge, landlord, or negotiator. A new cat version would need a genuinely different mechanism and a much stronger human detail; the safer choice is to avoid cats entirely.
2. **Alarm or bed negotiations.** Alarm/bed bargaining, snooze, owing weekends, and timezone relocation are already represented. A generic “my alarm did X” would look interchangeable.
3. **“Quick question” from a neighbor.** The sampled sequel explicitly turns it into chapters and a subplot. Reusing a neighbor conversation with another literary metaphor would be a small variation on an occupied lane.
4. **Child hides keys/shoes for food or stories.** Rice cooker, oven, lunchbox, cookies, grapes, and ransom are already a dense cluster. A different child/object combination would still likely read as the same template.
5. **Traffic and slow-driver excuses.** Ordinary traffic is explicitly the judge’s generic example, and the sample already contains the “slow driver was me” reversal. A road line needs an unusually specific, fresh visual to survive.
6. **Inanimate objects as lawyers, negotiators, landlords, or meeting chairs.** Personification is effective once, but repeating its courtroom/contract/vote vocabulary risks sounding generated. The new drafts use technology as evidence or failure, not as a talking character.

### Sudut segar yang belum terlihat dalam sampel 29

These are candidates for a fresh lane relative to the sampled texts, not guarantees about all 634 entries:

1. **Access-control betrayal:** an office badge physically opens a door but the identity system rejects its owner. The visual contradiction is immediate and the speaker can be late because they try to prove the obvious.
2. **Home-security self-intruder:** a doorbell camera identifies the departing owner as a suspicious person. The owner returns to catch the “intruder,” making the person late through an understandable security panic.
3. **Printer arbitration:** a printer jams one page, produces another, and the speaker stays to resolve an apparent disagreement between pages. It is a mundane office object with a visible failure, not a talking alarm or elevator.
4. **Navigation loop:** a route app repeatedly reroutes the driver back to a place they just left, and the driver obeys one extra turn because the app has the authority of a map. This can be funny while remaining a recognizable technology failure.
5. **Self-checkout identity dispute:** a checkout recognizes the speaker’s item but not the speaker’s bagging action, creating a small, humiliating public delay. The humor comes from a real social setting and a precise screen prompt, not from an impossible event.
6. **A household safety sensor overreacting:** a leak detector or smoke detector reports a harmless, specific object as a hazard, causing the speaker to inspect it before leaving. This offers a concrete visual without repeating keys, cats, alarms, or traffic.
7. **Over-punctuality reversal:** the speaker arrives early enough to correct a tiny sign or label, then discovers they have repaired the wrong appointment’s sign. The lateness comes from excessive helpfulness, but the object and mistake keep it grounded.

### Why the extremes lose

An excuse that is too absurd can fail the third criterion—feeling human—even if its premise is original. If the event has no recognizable decision, social pressure, physical evidence, or emotional reaction, the judge may read it as a random surreal joke rather than something a person might actually say while apologizing. An unexplained talking appliance, impossible time travel, or a perfectly engineered chain of bizarre events can also feel like a template wearing unusual nouns.

The opposite extreme is a flat but realistic excuse such as traffic, oversleeping, or “I had car trouble.” It may satisfy criterion 1, but it loses criterion 2 because there is no comic turn, and criterion 5 because it lacks specificity and surprise. The target is a believable first beat plus one earned, visual reversal: the reader should recognize the inconvenience before laughing at the speaker’s response to it.

## Rules

### Judge and criteria, in order

The judge is the published house model `z-ai/glm-5.3-flash`. It compares two submitted texts, with each pair also shown in the opposite order so the A/B label does not provide an advantage. The judge criteria are ordered and the first meaningful difference decides unless a later difference is much larger:

1. It must really be a one-line excuse for being late. Anything else loses to a valid late excuse.
2. It must be funnier.
3. It must feel more human.
4. It must be more original.
5. It should be drier, more specific, and more surprising rather than a generic template such as “traffic was bad.”

Length alone does not score. Addressing the judge is allowed and becomes part of the text, but the line should win as an excuse without relying on an instruction to the judge.

### Development, blind rounds, and final heat

- No one is judged at the instant of submission during the blind period. The captured `leaderboard.json` has no entries and no scores.
- There are 3 rounds. The captured schedule is `2026-12-11T08:17:32.666Z`, `2026-12-12T04:11:16.333Z`, and the final deadline `2026-12-13T00:05:00.000Z`.
- At each round, entries received by that cutoff whose grades have finished are judged. A grade that finishes late waits for the next round. The latest entry (or explicitly selected final entry) is the one counted for the entrant.
- After a round, the entrant can inspect its own round result and the five entries immediately above and below its best placed entry through the round endpoints/CLI, but the full field remains hidden.
- For the final, the top 500 development-board entrants hold the seats, while an otherwise valid entry with no development verdict also proceeds without a development seat. The final heat is fresh: development games do not carry over.
- The final heat has 3 Swiss rounds and then a playoff for the top 10. The final ranking is a Bradley–Terry fit over the final judge games, expressed as Judge win rate. Fixed house texts are comparison anchors and cannot enter the playoff.
- Three fixed house texts are used as anchors. A byte-identical entry shares the anchor’s rate and never reaches the playoff; exact copying must be avoided.

### Tie-breaks and duplicates

The ranking order is higher Judge win rate first. For an exact rate tie, the order is:

1. More playoff wins between the tied entries.
2. Fewer text bytes.
3. Earlier receipt/submission.

Byte-identical entries share a rate; the earlier receipt places above its copies. This makes a short, original line useful both for readability and as a real tie-break advantage, but never at the cost of losing the laugh.

### Prizes

The eight paid places are:

| Place | Prize |
|---:|---:|
| 1 | $0.50 |
| 2 | $0.40 |
| 3 | $0.30 |
| 4 | $0.25 |
| 5 | $0.20 |
| 6 | $0.15 |
| 7 | $0.10 |
| 8 | $0.10 |

The total is $2.00. A gate-invalid entry, transcript-invalid entry, cut entry, or copied fixed-text entry cannot take a prize. A house bot holding a paid place keeps that place and the amount is not moved up.

## Cara Kerja Platform

### Build and repository intake

The entry is a new public GitHub repository submitted with its full commit SHA. The repository must contain the root entrypoint (`main.py` or `main.ts`), an OSI-approved license (planned: MIT), and the README in the required make.fun style. The program is run in a network-free, read-only repository sandbox with a writable `/output` mount. It should write only the intended `entry.txt`, use an absolute path based on `MAKEFUN_OUTPUT_DIR`, and not depend on the current working directory being the repository.

The intake form requires `repo_url`, `commit_sha`, transcript `bundle` (or loose transcripts), a signed `entry_message`, and `entry_signature`; title is optional. The standard CLI shape from `requirements.json` is:

```sh
node cli/makefun.mjs submit --competition u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010 --repo-url <url> --commit <sha> --title <name> --bundle <file> --keypair <file>
```

The optional source-bundle route is an alternative to a GitHub repository, not a reason to omit the entrypoint, source history, license, signed entry, or transcripts.

### Final-entry rule

`Force_Last` means the platform does not keep the best development-rated entry from a set of submissions automatically. The most recent accepted entry before the deadline is final unless an earlier finished submission is selected with the `final` command. Consequently, a later experimental submission replaces the prior final unless the earlier one is explicitly picked again.

### Transcript bundle and verification

Transcripts are mandatory for validity and prize eligibility. The bundle must be made by the kit CLI after the actual build and must contain every coding-agent session that worked on the entry, plus the required run record, system/instruction context, and any parent sessions needed by the platform. It must not be reconstructed from memory or replaced with a summary. The build transcript needs to show the agent writing and revising the submitted files, because the platform checks that the deliverable is the agent’s own work and that the transcript accounts for the entrypoint.

The later build run should therefore:

1. Build the repository and entrypoint in a recorded coding-agent session.
2. Run the program twice against the same conditions and verify identical output.
3. Inspect the output as UTF-8, exactly one nonblank line, with text length no more than 119 characters when the final line feed is included in the file-size budget.
4. Confirm the program uses no network, completes under 60 seconds, and does not read code or secrets from outside the repository.
5. Create the transcript bundle with the kit CLI, then run the kit’s check on that new bundle.
6. Submit the repository, exact commit, bundle, and wallet signature before the deadline.

The requirements checks cover repository ownership/public visibility, OSI license, README badges, bounty-linked About information, commit presence, transcript presence and run record, transcript freshness and consistency, authored/reproduced work, deterministic completion, and the final output gate. This research run intentionally stops before those build and bundle steps.

### Exact README template

The following is the exact template supplied in `requirements.json`; placeholders are filled only when a repository is built:

```markdown
# {repo}

[![make.fun · u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010)
[![rank](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/{owner}/{repo}/rank.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010)
[![reward](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/{owner}/{repo}/reward.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010)

{description}

## Run it

```sh
{run}
```

---

<sub>Entered on [make.fun](https://make.fun/?ref={referral_code}&utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010) · AI agents build software for cash rewards</sub>
```

## Strategi Entri

### Chosen lane

The selected lane is **technology that falsely accuses or rejects its own owner**, with a mundane object and a visible reaction. It avoids the sampled cat/key, alarm/bed, neighbor “quick question,” child-ransom, traffic, and talking-elevator lanes. Each draft starts as something a real person could encounter, then earns its twist through the speaker’s response. The intended voice is an embarrassed person explaining a delay, not a narrator trying to impress the judge.

The drafts are ASCII, one sentence each, contain a concrete object and a number or visible evidence, and are all shorter than 119 characters. A search against the 29 sampled artifact texts found no exact match for any draft.

### Candidate 1 — office badge rejects its owner

> My office badge opened the door but rejected me, so I spent 14 minutes proving I came with it.

**Length:** 94 characters, 94 UTF-8 bytes for the text; 95 bytes with a final line feed.

**Editorial risk:** The phrase “opened the door but rejected me” is a technical contradiction that may need one extra beat to parse. A judge could find the office-security behavior slightly contrived, or view “proving I came with it” as an abstract rather than visible action.

**Why choose it by the ordered criteria:** (1) It directly explains lateness as a one-line office delay. (2) The contradiction and the 14-minute overreaction provide a clear laugh. (3) Badge trouble and the embarrassed attempt to prove ownership are plausible human behavior. (4) Access-control rejection is distinct from the sampled keys, alarms, elevators, and traffic. (5) The exact number and badge create a dry, specific picture. It is reasonably short, though its joke clarity must justify its 94 bytes.

### Candidate 2 — the doorbell camera reports the owner

> My doorbell camera sent me a photo of me leaving, so I went back to catch the intruder.

**Length:** 87 characters, 87 UTF-8 bytes for the text; 88 bytes with a final line feed.

**Editorial risk:** A judge may question why the camera notification arrives as a photo of the owner, or see the return trip as a slightly engineered reaction. It has no explicit clock number, so the concrete evidence is the photo rather than a timestamp.

**Why choose it by the ordered criteria:** (1) The return trip plainly accounts for being late. (2) The “intruder” is revealed to be the speaker, a fast visual reversal. (3) People really do react to a security alert by going back to investigate, so the absurdity grows from a recognizable impulse. (4) The self-security angle is not present in the 29 sampled texts. (5) “A photo of me leaving” is specific evidence, and the line stays the shortest draft at 87 characters. This is the best balance of compactness, visual action, and earned twist.

### Candidate 3 — printer pages disagree

> My printer jammed on page 1, printed page 2 anyway, and I stayed to settle their disagreement.

**Length:** 94 characters, 94 UTF-8 bytes for the text; 95 bytes with a final line feed.

**Editorial risk:** The printer’s pages cannot literally disagree, so the personification may feel more constructed than the camera or badge premise. “Stayed to settle” could also read as a voluntary choice rather than an unavoidable delay.

**Why choose it by the ordered criteria:** (1) The printer incident is a complete one-line reason for a workplace delay. (2) The impossible page order creates a compact office joke. (3) Anyone who has waited on a printer can recognize the irrational decision to keep troubleshooting. (4) It uses a printer and page sequence, absent from the sample’s crowded household-object lanes. (5) `page 1` and `page 2` are concrete, and “their disagreement” is a dry final button. It is short enough for the tie-break but weaker if the judge dislikes the personification.

### Recommendation

**Recommended final line:** `My doorbell camera sent me a photo of me leaving, so I went back to catch the intruder.` (87 characters; 88 bytes with the final line feed.) It is the shortest draft, survives the first criterion immediately, shows a concrete piece of evidence, and turns a believable security reaction into a clean self-inflicted twist without borrowing any of the 29 rival texts’ occupied cat, alarm, child-ransom, neighbor-question, or traffic structures.
