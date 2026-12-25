# BotArena

[![make.fun bounty](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
[![live rank](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/naxhiuy/botarena/rank.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
[![live reward](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/naxhiuy/botarena/reward.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)

Entered in the make.fun bounty: [Build BotArena: a replayable duel arena for autonomous bots](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)

A complete, playable browser app where autonomous bot strategies compete in replayable sealed-bid delivery duels.

## How to open
Open `game/index.html` in desktop Chrome. No build step, no network requests — everything is in the single file.

## The discipline: sealed-bid delivery orders
- A duel has exactly 30 delivery orders. Each order needs 1–5 capacity units and pays at most 8–28 points (price ceiling).
- Each bot starts with 24 capacity units.
- On every order both bots see the order size, the price ceiling and their own remaining capacity, then submit one hidden integer bid or pass.
- A bid is valid only if above cost (3 points per capacity unit), not above the ceiling, and capacity suffices.
- Lowest valid bid wins; equal bids go to the fixed seat priority (seat 0). The winner spends capacity and earns bid minus cost.
- Every order sequence is played twice with seats swapped. Higher total wins; equal totals draw.

## Screens
1. **Arena / live duel** — choose bot A, bot B and a seed; play order by order with bids, winner, capacity and running score; play, pause, step forward/back.
2. **Replay** — open any finished duel from its seed, step through every order, see why each order was won or lost. Seed and duel-log hash are shown.
3. **Leaderboard** — round-robin of all built-in bots (each pair, both seat orders), wins/draws/losses, league points (3/1), average score.
4. **Version comparison** — Taktik vs Taktik-v2 against the same three opponents on the same seeds, with the difference and orders where the result changed.
5. **Developer page** — bot interface, JSON export/import of a full duel log with hash verification.

## Built-in bots (deterministic)
Sprint (low bids, volume), Marge (margin), Taktik (adapts to capacity/orders left), Taktik-v2 (tuned variant), Zufall-fix (seeded pseudo-random).

## Bot interface
A bot is a JavaScript function receiving the visible state and returning an integer bid or `null` to pass:

```js
function myBot(state) {
  // state: { orderSize, priceCeiling, myCapacity, oppCapacity,
  //          ordersLeft, myScore, oppScore, seat, seed, orderIndex }
  const cost = 3 * state.orderSize;
  if (state.myCapacity < state.orderSize) return null;
  return Math.min(state.priceCeiling, cost + 2);
}
```

## How to add a bot
Add an entry to the `BOTS` object in `game/index.html` with a `desc` and an `fn` following the interface above. It automatically appears in the selectors and the leaderboard. Keep it deterministic: derive any randomness from `state.seed` and `state.orderIndex` (see Zufall-fix).

## Determinism
Same seed + same two bots always produce the identical duel log. The replay screen shows the seed and a short FNV-1a hash of the log; importing an exported log re-runs the seed and verifies the hash.

## License
MIT — see LICENSE.
