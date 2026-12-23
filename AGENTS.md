# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Prefill the Configure form with only the keys its spec declares — never spread the whole config.** `fulcrum.conf`'s `banner` key is the _path_ to `banner.txt`, so a spread puts that path in the textarea and the next save writes it into the banner.
- **`main` must `const` the config _after_ writing `bitcoind` into it**, or that write registers as a change and the daemon restarts itself on every start.
- **The bitcoind version range is per-major, not a floor.** It pins the revision on each Core line that carries the fixes Fulcrum needs — widening it to a single `>=` would admit older revisions on the newer lines.
