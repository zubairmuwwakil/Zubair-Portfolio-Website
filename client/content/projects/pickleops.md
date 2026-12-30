---
title: "I was running pickleball leagues. Then I built the software I wished we had."
description: "The story behind Pickleball Social: from spreadsheets and late-night admin to a real platform for clubs, players and organizers."
date: 2026-12-30
cover: /assets/pickleops-cover.jpg
coverAlt: "Illustrated pickleball court and club dashboard showing sessions, player ratings and scheduling controls."
tags: [Product Engineering, Sports Technology, Operations, Reliability, React Native]
stack: [Next.js, React, React Native, TypeScript, PostgreSQL, Prisma, iOS, pgvector]
liveUrl: https://www.pbsocial.ca
appStoreUrl: https://apps.apple.com/us/app/the-pickleball-social/id6759585852
repoLabel: Architecture notes
repoUrl: https://github.com/zubairmuwwakil/pickleops
---

The Pickleball Social is a live web and iOS app that runs pickleball programs. I built it because I was the organizer, and the evenings kept breaking.

## The problem

A league night is one person holding many small jobs together. Someone has to sign people up, take payments, check players in, balance the groups and record every score.

Our information was spread across spreadsheets, messages and tools that didn't agree. When one piece broke, the organizer still owned the whole evening. I was often that organizer.

## What I built

One app now covers the night from sign-up to final score.

- **Organizers** run sign-ups, payments, waitlists and schedules.
- **Coaches** check people in, make the matches and enter scores on a phone, even with no signal.
- **Players** book a spot, see their results and follow their rating.

The first commit was on January 2, 2026. You can [see the site](https://www.pbsocial.ca) or [open the app on the App Store](https://apps.apple.com/us/app/the-pickleball-social/id6759585852). The code is private because real clubs run on it.

## The system in one picture

The website and the phone app both go through one server before anything reaches the shared record.

```diagram
pb-social-architecture
```

The website and server run on Next.js, the phone app on React Native. Everything is in TypeScript, with PostgreSQL underneath.

## Hard decision 1: two coaches, no signal, two different match lists

When two phones disagree, the first list to arrive wins and the second coach is told.

A coach can make the night's matches on a phone with no signal. If two coaches do that, both lists reach the server later. By then, players are already on court.

My early version made things worse. The server rebuilt the matches itself, so it could replace the games people were already playing.

| Option | Why I did or didn't choose it |
| --- | --- |
| Count the matches first, then save | Two phones can both count zero, so both lists get saved |
| Add a one-list-per-night rule to the database | Safe, but it adds a new record to create, clean up and maintain |
| Run stricter transactions and retry | Safe, but every caller needs retry code |
| **Lock that one night, count, then save** | **Chosen: safe, small, and no database change** |

Now the server keeps the coach's list exactly as they made it. A PostgreSQL lock covers that one night while it checks and saves. The second phone reads "Matches were already made on another phone".

**What it costs:** the second coach's list is dropped, even if it was the better one. I'd rather show a clash than hide it.

## Hard decision 2: a 10–1 game saved as 1–10

Fixing one wrong score means replaying only the games it touched.

A score typed backwards moves four players' ratings the wrong way. Each later game they play builds on the mistake, so changing the score alone isn't enough.

| Option | Why I did or didn't choose it |
| --- | --- |
| Undo the old change, add the new one | Quick, but wrong as soon as those players have played again |
| Recalculate the whole league | Exact, but it rewrites everyone's rating to fix one game |
| **Go back to that game and replay forward** | **Chosen: exact for the players in that game, and it leaves everyone else alone** |

The app stores each player's rating before every rated game. A correction starts there, puts in the right score and replays those players' later games. Fixing it twice changes nothing more. Changing it back restores the original ratings.

The first version had a gap. Two corrections that shared a player could overwrite each other. I closed it an hour later, with a test that failed before the fix and passed after.

**What it costs:** anyone who later played one of those four keeps the rating they got at the time. The difference is small, and it's written down as a known limit.

## How I work with AI

AI coding agents are my teammates on this, and I say so. Between January 2 and December 30, 2026, 2,352 of 5,601 commits name one as co-author.

| Who | What they do |
| --- | --- |
| **Me** | Pick the problems from real league nights, set the rules, choose between the options, release it, and answer when it breaks |
| **AI agents** | Draft designs and options, write much of the code and tests, and review risky changes made by a different AI model |
| **Checks** | Run types, tests and a full build. Every bug fix has to show a test that failed before it and passes after |

Big choices get a short written record: the options, the pick and what it costs. There are 138 so far, and both decisions above come from them.

PB Social has one human developer, so changes go straight to the main branch behind those checks. I'm now setting up issues, branches and reviewed pull requests on [ORC, my public project](https://github.com/zubairmuwwakil/agent-orchestrator).

## Results

People run real league nights on it.

- **Reach:** about 850 accounts across company and partner-club programs, by my own records in November 2026.
- **Return:** in one group I tracked, 16 of 18 players signed up again.
- **Trust:** one organization tried it for three months, then signed an agreement.
- **Pace:** 32 App Store updates between May 14 and late December 2026.
- **Safety net:** about 28,900 automated tests, counted on December 30, 2026.

Nobody has audited these numbers. Coaching and communication improved over the same months, so I don't credit the software alone for people coming back.

## What I'd do differently

- **Rate the night once, at the end.** I rated games between rounds, so a small typo needed a full replay. The next version rates everything when the night ends.
- **Race two phones in a test.** The match-list test proves the lock is taken first. It doesn't run two real saves against a real database at once, and it should.
- **Measure from the first week.** I can count accounts. I can't yet prove how many hours an organizer saves.

**The best part is still seeing a coach get through a busy night without thinking about the software.**

[Why scorekeeping had to work with no signal](/blog/offline-first-sync-on-a-pickleball-court/) · [The DUPR integration story](/projects/dupr-integration/) · [Read the architecture notes](https://github.com/zubairmuwwakil/pickleops)
