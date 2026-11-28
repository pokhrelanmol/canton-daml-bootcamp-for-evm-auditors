# Canton & Daml Auditor Lab (Interactive Course for EVM Auditors)

An interactive daily Next.js course designed to help **EVM / Solidity auditors** master **Canton Network** architecture, **Daml** smart contracts, sub-transaction privacy, and protocol security — without drowning in walls of abstract text.

Adapted from [`gdroz3r/Canton-daml-auditor-bootcamp`](https://github.com/gdroz3r/Canton-daml-auditor-bootcamp) and cross-verified against official Canton 3.x documentation.

## What's Live in Day 1

Day 1 is a beginner-first, **five-part mental model** for EVM auditors:

1. **Why Canton exists** — compare public global state with need-to-know transaction delivery.
2. **Who does what in a Canton trade?** A diagram connects Alice and Bob’s Parties and Validators to a shared Synchronizer.
3. **One transaction in four beats** — follow a bond holding through preparation, ordering, confirmation, and commit. See what happens when two requests try to consume the same holding.
4. **Who sees what** — predict what affected Validators, the Sequencer, the Mediator, and unrelated Validators can read.
5. **The auditor lens** — check authorization, visibility, workflow state, and business invariants.

Every new Canton or Daml term includes a plain-English definition and a direct link to
the current official documentation. Detailed protocol stages, external signing,
reassignment, Canton Coin, and the Day 2 `dpm` setup remain available as optional
auditor deep dives.

## Running Locally

```bash
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000).
