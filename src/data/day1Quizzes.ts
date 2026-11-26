import { QuizQuestion } from "@/components/SectionQuiz";

export const STEP_QUIZZES: Record<string, QuizQuestion[]> = {
  step1: [
    {
      id: "s1-q1",
      question:
        "Why can Goldman Sachs and JPMorgan settle regulated trades on Canton while Citi runs a node on the same synchronizer?",
      options: [
        {
          id: "zk",
          label: "Canton wraps every transaction in a zero-knowledge proof stored on a global state trie.",
        },
        {
          id: "views",
          label: "Canton splits transactions into per-view encrypted envelopes so non-stakeholders receive nothing.",
        },
        {
          id: "private-chain",
          label: "Citi is blocked from connecting to the same synchronizer as Goldman.",
        },
      ],
      correctId: "views",
      explanation:
        "Canton enforces sub-transaction privacy using Merkle-ized views encrypted only for each view's informee set. Uninvolved nodes like Citi receive zero packets for that trade.",
      wrongHint:
        "Canton does not rely on ZK rollups or separate isolated chains for privacy. Think about how envelopes are encrypted per stakeholder.",
    },
    {
      id: "s1-q2",
      question:
        "How does the typical vulnerability profile on Canton differ from a public DeFi protocol on Ethereum?",
      options: [
        {
          id: "auth-privacy",
          label: "Most findings are authorization bugs, unintended data disclosure, and broken workflow states.",
        },
        {
          id: "mev-flash",
          label: "Most findings are public mempool sandwich attacks and anonymous flash-loan drains.",
        },
        {
          id: "overflow",
          label: "Most findings are EVM storage slot collisions and delegatecall proxy bugs.",
        },
      ],
      correctId: "auth-privacy",
      explanation:
        "Canton applications model multi-party regulated workflows with explicit signatories, controllers, and observers, so authorization, disclosure, and workflow-state issues make up the main audit surface.",
    },
  ],

  step2: [
    {
      id: "s2-q1",
      question:
        "Alice sends $100 to Bob on Canton. Which machines execute the Daml smart contract code?",
      options: [
        { id: "validators", label: "Every validator on the network, just like Ethereum." },
        { id: "participant", label: "Alice's and Bob's Participant nodes locally." },
        { id: "sequencer", label: "The Sequencer before assigning a timestamp." },
      ],
      correctId: "participant",
      explanation:
        "The Daml-LF interpreter lives inside each Participant node. Participant A interprets the command to build the transaction tree, and Participant B re-interprets its views during validation.",
    },
    {
      id: "s2-q2",
      question:
        "Alice's app submits a command that violates an assert check inside a Daml choice. How much synchronizer traffic fee is spent?",
      options: [
        {
          id: "zero",
          label: "Zero. Stage 1 interpretation aborts locally on Participant A before any envelope reaches the Sequencer.",
        },
        {
          id: "gas",
          label: "Gas is burned up to the failing opcode, just like a reverted Ethereum transaction.",
        },
        {
          id: "mediator",
          label: "The Mediator charges a rejection penalty after running the contract.",
        },
      ],
      correctId: "zero",
      explanation:
        "Because Participant A runs Daml-LF locally in Stage 1, failed assertions abort before anything is encrypted or sent to the Sequencer.",
    },
  ],

  step3: [
    {
      id: "s3-q1",
      question:
        "How is Alice's $100 balance represented on Canton compared to an ERC-20 token on Ethereum?",
      options: [
        {
          id: "utxo",
          label: "As the sum of active, immutable contracts (such as Iou or Amulet) that name Alice as owner.",
        },
        {
          id: "mapping",
          label: "As a single mutable integer stored at balances[Alice] inside a global token contract.",
        },
        {
          id: "sequencer-db",
          label: "As an account balance tracked inside the Sequencer's Postgres database.",
        },
      ],
      correctId: "utxo",
      explanation:
        "Canton uses a UTXO-style Active Contract Set (ACS). Spending archives old ContractIds and creates new ones rather than mutating a storage slot in place.",
    },
    {
      id: "s3-q2",
      question:
        "What can a Sequencer read on an incoming transaction envelope, and what stays hidden?",
      options: [
        {
          id: "metadata-only",
          label: "It sees sender, recipient participants, byte size, and timestamp, while Daml payloads stay encrypted.",
        },
        {
          id: "everything",
          label: "It reads full contract arguments so it can validate signatory permissions before ordering.",
        },
        {
          id: "nothing",
          label: "It cannot see timestamps, byte sizes, or recipient participant IDs.",
        },
      ],
      correctId: "metadata-only",
      explanation:
        "The Sequencer needs routing headers and byte size to deliver batches and meter traffic, while every view payload remains encrypted ciphertext.",
    },
  ],

  step4: [
    {
      id: "s4-q1",
      question:
        "After Participant B validates View[1] in Stage 4, how does its signed Approve response reach the Mediator?",
      options: [
        {
          id: "via-sequencer",
          label: "It is routed back through the Sequencer so it gets a BFT timestamp before delivery to the Mediator.",
        },
        {
          id: "direct-p2p",
          label: "Participant B opens a direct peer-to-peer gRPC socket to the Mediator, bypassing the Sequencer.",
        },
        {
          id: "via-alice",
          label: "Participant B sends its signature back to Participant A to bundle into the next block.",
        },
      ],
      correctId: "via-sequencer",
      explanation:
        "Per the Canton protocol spec, participants never send confirmation responses directly to the Mediator. All confirmation traffic flows through the Sequencer for total ordering and BFT timestamps.",
    },
    {
      id: "s4-q2",
      question:
        "During Stage 4 validation, how does a confirming participant prevent a concurrent transaction from double-spending the same input contract?",
      options: [
        {
          id: "lock",
          label: "It checks that input contracts are active in its local ACS and locks them until the Mediator's verdict arrives.",
        },
        {
          id: "nonce",
          label: "It increments a global Ethereum-style account nonce shared across the synchronizer.",
        },
        {
          id: "reorg",
          label: "It lets both transactions commit and rolls back the second one in a reorg.",
        },
      ],
      correctId: "lock",
      explanation:
        "Confirming participants lock consumed input contracts locally during Stage 4. If a concurrent tx tries to spend a locked contract, validation fails with CONTENTION and the Mediator rejects it.",
    },
  ],

  step5: [
    {
      id: "s5-q1",
      context:
        "Bootcamp Exercise 9.4: An attacker compromises BankA's Participant Node, which hosts BankA-Treasury. BankA's security team claims funds are safe because on this synchronizer, that participant only has Confirmation permission, without Submission permission.",
      question:
        "Can the attacker still authorize and commit fraudulent transactions for BankA-Treasury?",
      options: [
        {
          id: "no-safe",
          label: "No. Without Submission permission, the participant cannot initiate or commit any transaction.",
        },
        {
          id: "yes-collude",
          label: "Yes. The attacker can have any colluding external participant submit the tx and use BankA's node to sign the Stage 4 confirmation.",
        },
        {
          id: "read-only",
          label: "Only privacy is broken because Confirmation is read-only like Observation.",
        },
      ],
      correctId: "yes-collude",
      explanation:
        "Submission only gates who can initiate a command. Confirmation grants full commit-signing authority, so a compromised confirming participant can collude with any external submitter. Only Observation is read-only.",
      wrongHint:
        "Remember what Stage 4 requires: BankA does not need to initiate the transaction if another participant submits it and BankA's compromised node signs Approve.",
    },
    {
      id: "s5-q2",
      question:
        "In Canton 3.x (3.3+), how can an institution keep party signing keys outside the Participant node's trust boundary?",
      options: [
        {
          id: "external-party",
          label: "Register an External Party and use the Interactive Submission API (Prepare on node, sign externally in HSM/MPC/wallet, then Execute).",
        },
        {
          id: "observation",
          label: "Set the participant's hosting permission to Observation so it signs transactions without holding keys.",
        },
        {
          id: "impossible",
          label: "It is impossible; every Canton 3.x party must store its signing key inside the Participant node.",
        },
      ],
      correctId: "external-party",
      explanation:
        "Canton 3.x introduced External Parties with the Interactive Submission Service (enabled by default from Canton 3.3+). The participant prepares the transaction hash, external custody signs it, and the signed transaction is submitted back for execution.",
    },
  ],

  step6: [
    {
      id: "s6-q1",
      question:
        "A private deployment runs the Reference (DB) Sequencer backend instead of Canton BFT. What changes in your threat model?",
      options: [
        {
          id: "single-op",
          label: "A single database operator can censor senders or halt ordering, although encrypted contract payloads stay unreadable.",
        },
        {
          id: "reads-plaintext",
          label: "The Reference DB sequencer automatically receives decryption keys for every view.",
        },
        {
          id: "nothing",
          label: "Nothing changes; Reference DB provides the same f < n/3 fault tolerance as Canton BFT.",
        },
      ],
      correctId: "single-op",
      explanation:
        "Reference (DB) relies on a single operator plus Postgres replication, removing BFT censorship/liveness protection while still keeping view payloads encrypted.",
    },
    {
      id: "s6-q2",
      question:
        "Why is a compromised Topology Signer key comparable to a compromised ProxyAdmin key on Ethereum?",
      options: [
        {
          id: "below-daml",
          label: "Topology sits below the Daml layer: the attacker can grant a rogue participant hosting rights for victim parties or vet malicious DAR packages.",
        },
        {
          id: "reads-jwt",
          label: "Topology transactions only control UI styling and RPC rate limits.",
        },
        {
          id: "mint-cc",
          label: "Any namespace topology key can unilaterally mint unlimited Canton Coin.",
        },
      ],
      correctId: "below-daml",
      explanation:
        "Even spotless Daml code can be bypassed if topology state maps a victim party to an attacker-controlled participant or vets unreviewed packages.",
    },
  ],

  step7: [
    {
      id: "s7-q1",
      question:
        "After the Mediator signs Approve and the verdict commits, two banks discover a pricing error in the settled trade. How is it corrected?",
      options: [
        {
          id: "compensate",
          label: "Submit a new compensating Daml transaction that archives the erroneous contract and creates the corrected one.",
        },
        {
          id: "rollback",
          label: "Ask the Sequencer committee to roll back the last two blocks.",
        },
        {
          id: "mutate",
          label: "Edit the price column directly in PostgreSQL on both Participant nodes.",
        },
      ],
      correctId: "compensate",
      explanation:
        "Canton finality is deterministic with zero reorgs or rollbacks, and manually editing Postgres would trigger an ACS Commitment mismatch. Business reversals must be modeled as compensating Daml workflows.",
    },
    {
      id: "s7-q2",
      question:
        "How do two contracts living on different synchronizers participate in a single atomic transaction?",
      options: [
        {
          id: "reassign",
          label: "One contract moves via the 2-step Unassign -> Assign Reassignment Protocol so both contracts reside on a shared synchronizer for atomic execution.",
        },
        {
          id: "bridge",
          label: "A custodian locks the contract on Synchronizer A and mints a wrapped ERC-20 proxy on Synchronizer B.",
        },
        {
          id: "simultaneous",
          label: "Both contracts stay active on both synchronizers at the exact same time.",
        },
      ],
      correctId: "reassign",
      explanation:
        "A single atomic Canton transaction executes on one shared synchronizer. Canton's native Reassignment Protocol safely moves a contract from Source (Unassign proof) to Target (Assign) without ever duplicating it.",
    },
  ],

  step8: [
    {
      id: "s8-q1",
      question:
        "Under the Global Synchronizer's Burn-and-Mint Economics (BME), what happens to Canton Coin (CC) spent on extra synchronizer traffic?",
      options: [
        {
          id: "burned",
          label: "Fees paid for extra traffic above the free base rate are burned, while new CC is minted each round based on network utility.",
        },
        {
          id: "opcode-tip",
          label: "It is paid per Daml opcode directly as a priority tip to the Sequencer that builds the block.",
        },
        {
          id: "treasury",
          label: "100% of traffic fees accumulate permanently in a static foundation multisig.",
        },
      ],
      correctId: "burned",
      explanation:
        "Per docs.sync.global, participants receive a free base rate of traffic, extra traffic paid in CC is burned, and fresh CC is minted in ~10-minute rounds and distributed dynamically to Super Validators, validators, and app providers.",
    },
    {
      id: "s8-q2",
      question:
        "Why is the open-source Splice repository (hyperledger-labs/splice) a high-value target for Canton auditors?",
      options: [
        {
          id: "governance-daml",
          label: "Canton Coin (Amulet) issuance, traffic pricing, and Super Validator governance are implemented as Daml smart contracts in Splice.",
        },
        {
          id: "vm-compiler",
          label: "Splice is the Haskell compiler that turns Daml source code into EVM bytecode.",
        },
        {
          id: "wallet-ui",
          label: "Splice is only a browser extension UI with no on-ledger logic.",
        },
      ],
      correctId: "governance-daml",
      explanation:
        "Global Synchronizer governance and Amulet token mechanics execute on-ledger as Daml templates in Splice, meaning a Splice bug affects the entire shared network.",
    },
  ],

  step9: [
    {
      id: "s9-q1",
      question:
        "Solidity uses require() for both constructor checks and function guards. How does Daml split those two roles?",
      options: [
        {
          id: "ensure-assert",
          label: "ensure enforces template invariants at contract creation; assert checks conditions during choice execution.",
        },
        {
          id: "assert-only",
          label: "Daml only supports ensure and rejects any checks inside choices.",
        },
        {
          id: "modifier",
          label: "Daml compiles Solidity require() modifiers directly inside the Sequencer.",
        },
      ],
      correctId: "ensure-assert",
      explanation:
        "In Daml, ensure guarantees that no contract instance can ever exist on the ledger violating that invariant, while assert validates runtime preconditions inside a choice.",
    },
    {
      id: "s9-q2",
      question:
        "Why can you not treat a Canton ContractId like an Ethereum contract address?",
      options: [
        {
          id: "immutable-id",
          label: "A ContractId identifies one immutable contract instance; updating state archives it and produces a new transaction-derived ContractId.",
        },
        {
          id: "predictable",
          label: "ContractIds are sequential integers (1, 2, 3) assigned by the Sequencer.",
        },
        {
          id: "public",
          label: "Anyone who knows a ContractId can read its fields even if they are not a stakeholder.",
        },
      ],
      correctId: "immutable-id",
      explanation:
        "Contracts in Canton are immutable. State updates consume (archive) the old ContractId and create a fresh ContractId, and non-stakeholders still cannot fetch a contract even if they learn its ID.",
    },
  ],
};
