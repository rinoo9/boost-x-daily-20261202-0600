# AGENT.md — boost-x-daily-20261202-0600

Entry for make.fun's "Boost make.fun's newest posts on X" bounty ($100, top 50, closes 3 Dec 2026 13:00 WIB).

## The entry

Four quote posts on X by @muhammadd799, each quoting a different @makefunai pool post (pool = @makefunai posts from status 2127530658725556464 on) and carrying one play code:

1. 2128007200434262218 — makefun-foxglove-brush-hummus, quotes 2127677216289063286
2. 2128007293522653577 — makefun-scooter-aspen-zinnia, quotes 2127677534443913409
3. 2128007430839701906 — makefun-topaz-cloud-tadpole, quotes 2127627216611860688
4. 2128007557960614328 — makefun-sausage-dock-saffron, quotes 2127569594709884952

All four were verified as public quote posts made after the bounty opened (2 Dec 13:00 WIB). Each pool post answered was liked from the same X account before submitting.

## The program

`main.ts` (Node 22, standard library only, no network) copies `POSTS.json` to the output directory. It runs twice, exits 0, and writes identical bytes. Run it with:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Build notes

- Repo: https://github.com/rinoo9/boost-x-daily-20261202-0600
- Payout wallet is in `.makefun/owner.json`.
- Score = sum over the posts of likes + 2 x reposts + 2 x quotes, read from X at the deadline.
