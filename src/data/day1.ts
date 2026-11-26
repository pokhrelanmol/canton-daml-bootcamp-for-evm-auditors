import { VerificationNote, VideoResource } from "@/types/course";

export const DAY1_VIDEOS: Record<string, VideoResource> = {
  ledgerModel: {
    id: "ledger-model",
    youtubeId: "U1vpvmZuthA",
    title: "Lesson 1: The Canton Ledger Model",
    channel: "Digital Asset",
    duration: "6:57",
    summary:
      "Walks through how the Canton ledger model differs from public blockchains, how active contracts work, and why privacy is built into the ledger structure.",
    whenToWatch: "From Daml Fundamentals Course 2 playlist.",
    topics: ["Ledger Model", "Privacy", "Contracts"],
  },
  componentsOfCanton: {
    id: "components-of-canton",
    youtubeId: "YdGE_kuyw10",
    title: "Lesson 2: Components of Canton",
    channel: "Digital Asset",
    duration: "5:37",
    summary:
      "Breaks down Parties, Participant Nodes, Synchronizers (Domains), Sequencers, and Mediators with visual diagrams.",
    whenToWatch: "From Daml Fundamentals Course 2 playlist.",
    topics: ["Parties", "Participants", "Sequencer", "Mediator"],
  },
  transactionTrees: {
    id: "transaction-trees",
    youtubeId: "szNfI-I1N7w",
    title: "Lesson 6: Transaction Trees",
    channel: "Digital Asset",
    duration: "7:18",
    summary:
      "Explains how Canton represents a transaction as a tree of sub-actions, projects views per informee set, and blinds unrelated branches.",
    whenToWatch: "From Daml Fundamentals Course 2 playlist.",
    topics: ["Transaction Trees", "Views", "Sub-Transaction Privacy"],
  },
  damlTemplates: {
    id: "daml-templates",
    youtubeId: "vqKpNpkLEGw",
    title: "Lesson 3: Daml Templates (Day 2 Preview)",
    channel: "Digital Asset",
    duration: "9:24",
    summary:
      "Introduces Daml templates, signatories, observers, and choices before you start auditing real .daml files on Day 2.",
    whenToWatch: "From Daml Fundamentals Course 2 playlist.",
    topics: ["Daml Templates", "Signatories", "Choices"],
  },
  cantonomics: {
    id: "cantonomics",
    youtubeId: "Z5zBFNvvduo",
    title: "Canton Cantonomics (Global Synchronizer & Canton Coin)",
    channel: "Canton Network",
    duration: "1:16",
    summary:
      "Short breakdown of how Canton Coin pays for Global Synchronizer traffic and compensates Super Validators.",
    whenToWatch: "Companion to the Global Synchronizer section.",
    topics: ["Global Synchronizer", "Canton Coin", "Traffic Fees"],
  },
};

export type AuditorLens = "alice" | "bob" | "sequencer" | "mediator" | "carol";

export interface LifecycleStage {
  stage: number;
  name: string;
  shortName: string;
  actor: string;
  summary: string;
  evmComparison: string;
  lensViews: Record<
    AuditorLens,
    {
      status: "plaintext" | "ciphertext" | "hash-only" | "blind";
      headline: string;
      payload: string;
    }
  >;
}

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    stage: 0,
    name: "Stage 0: Submit",
    shortName: "Submit",
    actor: "App -> Participant A",
    summary:
      "Alice's app calls CommandService.Submit over gRPC on Participant A to transfer a $100 Iou to Bob. Participant A checks the JWT actAs claim and deduplicates the command ID.",
    evmComparison:
      "Similar to sending a transaction to an RPC node, except authentication happens via a JWT checked by Alice's custodial Participant server.",
    lensViews: {
      alice: {
        status: "plaintext",
        headline: "Command received by Participant A",
        payload: `actAs: [Alice::1220a9f...]\ncommand: Exercise(Iou#0x8b2, Transfer { newOwner = Bob, amount = 100 USD })`,
      },
      bob: {
        status: "blind",
        headline: "Nothing received yet",
        payload: "// Still local to Participant A.",
      },
      sequencer: {
        status: "blind",
        headline: "Nothing received yet",
        payload: "// Has not left Participant A.",
      },
      mediator: {
        status: "blind",
        headline: "Idle",
        payload: "// Has not been sequenced.",
      },
      carol: {
        status: "blind",
        headline: "No visibility",
        payload: "// Carol (Citi) is not on this contract.",
      },
    },
  },
  {
    stage: 1,
    name: "Stage 1: Interpretation",
    shortName: "Interpret",
    actor: "Participant A (Daml-LF VM)",
    summary:
      "Participant A runs the Daml-LF engine locally against its PostgreSQL Active Contract Set (ACS). It produces a deterministic transaction tree containing Create, Exercise, Fetch, or LookupByKey nodes with their signatories, controllers, and observers.",
    evmComparison:
      "On Ethereum, every validator executes the EVM. Here, Participant A runs Daml-LF locally before anything reaches the network, so failed assertions abort locally for free.",
    lensViews: {
      alice: {
        status: "plaintext",
        headline: "Transaction tree built locally",
        payload: `Root: Exercise Iou.Transfer (controller: Alice)\n |- Archive Iou#0x8b2 (owner: Alice, 100 USD)\n +- Create  Iou#0x9c4 (issuer: Bank, owner: Bob, 100 USD)\nInformees: {Alice, Bob, Bank}`,
      },
      bob: {
        status: "blind",
        headline: "Nothing received yet",
        payload: "// Still inside Participant A.",
      },
      sequencer: {
        status: "blind",
        headline: "No visibility",
        payload: "// The sequencer never runs Daml-LF.",
      },
      mediator: {
        status: "blind",
        headline: "No visibility",
        payload: "// The mediator never runs Daml-LF.",
      },
      carol: {
        status: "blind",
        headline: "No visibility",
        payload: "// Non-stakeholder.",
      },
    },
  },
  {
    stage: 2,
    name: "Stage 2: Views and Encryption",
    shortName: "Encrypt",
    actor: "Participant A",
    summary:
      "Participant A splits the transaction tree into subtrees called views, one per informee set. Each view gets hybrid-encrypted to its recipient participants. Sibling views that a party shouldn't see are replaced with Merkle hashes (blinding), and Participant A signs the Merkle root.",
    evmComparison:
      "Ethereum has no equivalent. A single atomic trade can let Bob decrypt the transfer view while hiding an internal fee view behind a hash.",
    lensViews: {
      alice: {
        status: "plaintext",
        headline: "Builds encrypted envelopes and Merkle root",
        payload: `RootHash: 0x7f3a...e91b (signed by Participant A)\nView[1] (Alice, Bob): AES-GCM(Transfer $100)\nView[2] (Alice, FeePool): AES-GCM(Fee) -> blinded to Bob as Hash(0x4d1c...)`,
      },
      bob: {
        status: "blind",
        headline: "Envelope prepared, not delivered yet",
        payload: "// Encrypted to Participant B's public key.",
      },
      sequencer: {
        status: "blind",
        headline: "Waiting for submission",
        payload: "// Will only receive ciphertext envelopes.",
      },
      mediator: {
        status: "blind",
        headline: "Waiting for submission",
        payload: "// Will only receive the root hash and confirmer list.",
      },
      carol: {
        status: "blind",
        headline: "Not in any informee set",
        payload: "// No envelope is addressed to Participant C.",
      },
    },
  },
  {
    stage: 3,
    name: "Stage 3: Sequence",
    shortName: "Sequence",
    actor: "Participant A -> Sequencer -> Recipients",
    summary:
      "Participant A submits the encrypted envelopes to the Sequencer. The Sequencer checks traffic limits, assigns a monotonic sequence number and timestamp, and delivers each recipient only the envelopes addressed to them.",
    evmComparison:
      "Replaces the public mempool. The Sequencer orders blindly using metadata (sender, recipients, byte size, timestamp) without reading contract arguments.",
    lensViews: {
      alice: {
        status: "plaintext",
        headline: "Receives sequenced timestamp receipt",
        payload: `seq_no: #481,902 | timestamp: 2026-11-26T11:20:01.042Z\nView[1]: [Decrypted locally by Alice]`,
      },
      bob: {
        status: "ciphertext",
        headline: "Receives View[1] ciphertext and blinded hash of View[2]",
        payload: `seq_no: #481,902\nEnvelope[View 1]: 0x9a4f... (decryptable by Participant B)\nSibling View[2]: Hash(0x4d1c...) [BLINDED]`,
      },
      sequencer: {
        status: "ciphertext",
        headline: "Orders ciphertext using metadata only",
        payload: `from: Participant_A\nto: [Participant_A, Participant_B, Mediator]\nbytes: 3,840 | payload: 0x8f2e91c4a0b7... [ENCRYPTED]\ntraffic_charged: 3,840 bytes`,
      },
      mediator: {
        status: "hash-only",
        headline: "Receives RootHash and confirming parties",
        payload: `RootHash: 0x7f3a...e91b\nConfirmers required: [Alice (P_A), Bob (P_B)]\nTimeout: t_seq + 60s`,
      },
      carol: {
        status: "blind",
        headline: "Receives nothing",
        payload: "// Sequencer addresses zero packets to Participant C.",
      },
    },
  },
  {
    stage: 4,
    name: "Stage 4: Stakeholder Validation & Confirmation",
    shortName: "Validate",
    actor: "Confirming Participants",
    summary:
      "Each confirming participant decrypts its views, re-runs Daml-LF to check authorization and effects, verifies that input contracts are still active in its local ACS, locks those inputs to block double-spends, and signs an Approve or Reject vote to the Mediator.",
    evmComparison:
      "Validation happens here, performed by the actual stakeholders of the affected contracts rather than by third-party block validators.",
    lensViews: {
      alice: {
        status: "plaintext",
        headline: "Locks Iou#0x8b2 locally and sends Approve",
        payload: `Local ACS lock: Iou#0x8b2 [LOCKED]\nRe-interpretation: MATCH\nSigned Confirmation -> Mediator: APPROVE`,
      },
      bob: {
        status: "plaintext",
        headline: "Decrypts View[1], checks rules, signs Approve",
        payload: `Decrypted View[1]: Create Iou#0x9c4 (owner: Bob, 100 USD)\nSibling View[2]: Hash(0x4d1c...) [still blinded]\nAuth check: PASS | Input lock: PASS\nSigned Confirmation -> Mediator: APPROVE`,
      },
      sequencer: {
        status: "ciphertext",
        headline: "Routes encrypted confirmation messages",
        payload: `from: Participant_B -> to: Mediator\npayload: 0x3b7d... [ENCRYPTED]`,
      },
      mediator: {
        status: "hash-only",
        headline: "Counts signed votes against topology threshold",
        payload: `RootHash: 0x7f3a...e91b\nVote[Alice / P_A]: APPROVE (sig valid)\nVote[Bob / P_B]:   APPROVE (sig valid)\nThreshold: 2/2 MET`,
      },
      carol: {
        status: "blind",
        headline: "No visibility",
        payload: "// Still unaware of the transaction.",
      },
    },
  },
  {
    stage: 5,
    name: "Stage 5: Mediator Verdict",
    shortName: "Verdict",
    actor: "Mediator -> Sequencer -> Stakeholders",
    summary:
      "Once all required confirmations arrive, the Mediator signs a TransactionResult of Approve. If any stakeholder votes Reject or the timeout expires, the Mediator signs Reject. The signed verdict goes back through the Sequencer to all stakeholders.",
    evmComparison:
      "That signed verdict gives deterministic finality on the spot, with no confirmation wait and no reorg window.",
    lensViews: {
      alice: {
        status: "plaintext",
        headline: "Receives signed Approve verdict",
        payload: `From Mediator (via Sequencer):\nTransactionResult(0x7f3a...e91b) = APPROVE`,
      },
      bob: {
        status: "plaintext",
        headline: "Receives the same signed Approve verdict",
        payload: `From Mediator (via Sequencer):\nTransactionResult(0x7f3a...e91b) = APPROVE`,
      },
      sequencer: {
        status: "hash-only",
        headline: "Delivers Mediator's verdict",
        payload: `from: Mediator -> to: [Participant_A, Participant_B]\nResult: APPROVE (RootHash 0x7f3a...e91b)`,
      },
      mediator: {
        status: "hash-only",
        headline: "Signs and broadcasts Approve",
        payload: `Quorum met before timeout.\nBroadcast: SIG_MEDIATOR(RootHash=0x7f3a...e91b, Verdict=APPROVE)`,
      },
      carol: {
        status: "blind",
        headline: "No visibility",
        payload: "// Nothing sent to Participant C.",
      },
    },
  },
  {
    stage: 6,
    name: "Stage 6: Commit",
    shortName: "Commit",
    actor: "Participant A & Participant B",
    summary:
      "On Approve, stakeholders archive consumed contracts, insert created contracts in their PostgreSQL ACS, and stream events to their Ledger API apps. On Reject, locks are released with zero state change and the caller gets INCONSISTENT, CONTENTION, or TIMEOUT.",
    evmComparison:
      "State is final immediately. Undoing a mistaken trade requires submitting a new compensating Daml transaction.",
    lensViews: {
      alice: {
        status: "plaintext",
        headline: "Local ACS updated",
        payload: `ACS Commit:\n - ARCHIVED: Iou#0x8b2 (Alice, 100 USD)\nFinality: DETERMINISTIC`,
      },
      bob: {
        status: "plaintext",
        headline: "Local ACS updated: Bob now owns Iou#0x9c4",
        payload: `ACS Commit:\n + CREATED: Iou#0x9c4 (owner: Bob, 100 USD)\nBob never saw Alice's blinded FeePool view.`,
      },
      sequencer: {
        status: "blind",
        headline: "Stateless (holds no ACS)",
        payload: "// Stores no contract state.",
      },
      mediator: {
        status: "blind",
        headline: "Stateless after verdict",
        payload: "// Drops tx tracking state once finalized.",
      },
      carol: {
        status: "blind",
        headline: "Zero knowledge",
        payload: "// Carol's ACS is untouched.",
      },
    },
  },
];

export interface TrustActor {
  id: string;
  name: string;
  category: "App Audit Scope" | "Deployment Scope" | "Canton Protocol BFT";
  canDo: string;
  trustedBy: string;
  ifByzantine: string;
  blastRadiusLevel: "critical" | "high" | "bounded";
  detectionMechanism: string;
  evmEquivalent: string;
}

export const TRUST_ACTORS: TrustActor[] = [
  {
    id: "daml-author",
    name: "Daml Code Author",
    category: "App Audit Scope",
    canDo: "Writes templates, signatories, observers, controllers, choices, and ensure checks.",
    trustedBy: "Application users and counterparties transacting on the DAR.",
    ifByzantine:
      "Missing signatory checks, unilateral drain choices, broken state machines, or accidental privacy leaks through observers and divulgence. This is your primary audit target.",
    blastRadiusLevel: "critical",
    detectionMechanism: "Manual Daml audit, Daml Script PoC tests, and code review before vetting the DAR.",
    evmEquivalent: "Solidity contract developer.",
  },
  {
    id: "participant",
    name: "Participant Node",
    category: "Deployment Scope",
    canDo: "Reads plaintext data for its hosted parties, runs Daml-LF, submits commands, and signs confirmations.",
    trustedBy: "Every party hosted on that server.",
    ifByzantine:
      "Complete loss of signing authority and confidentiality for every hosted party. The attacker can read all private contracts and sign malicious approvals.",
    blastRadiusLevel: "critical",
    detectionMechanism: "ACS Commitment mismatches catch state divergence, but valid malicious confirmations commit legitimately.",
    evmEquivalent: "Compromised custodial KMS server holding user private keys.",
  },
  {
    id: "topology-signer",
    name: "Topology Signer",
    category: "Deployment Scope",
    canDo: "Signs topology transactions that map parties to participants, rotate keys, and vet DAR packages.",
    trustedBy: "Participants in that namespace or synchronizer.",
    ifByzantine:
      "Authorization bypass below the Daml layer. An attacker can grant a rogue participant Confirmation or Submission rights for a victim party, or vet a malicious package.",
    blastRadiusLevel: "critical",
    detectionMechanism: "Auditing topology state and namespace key governance.",
    evmEquivalent: "Compromised ProxyAdmin or Timelock owner key.",
  },
  {
    id: "jwt-issuer",
    name: "Ledger API / JWT Issuer",
    category: "Deployment Scope",
    canDo: "Issues JWT tokens with actAs and readAs claims for calling the Participant's Ledger API.",
    trustedBy: "The Participant Node's authentication layer.",
    ifByzantine:
      "An attacker mints a JWT with actAs=[BankA-Treasury] and submits commands as any party hosted with Submission rights on that participant.",
    blastRadiusLevel: "critical",
    detectionMechanism: "Reviewing JWT issuer config, key rotation, audience checks, and API network ACLs.",
    evmEquivalent: "Leaked backend relayer API key connected to a hot wallet.",
  },
  {
    id: "sequencer",
    name: "Sequencer (BFT)",
    category: "Canton Protocol BFT",
    canDo: "Orders encrypted envelopes, sets timestamps, enforces traffic quotas, and delivers batches.",
    trustedBy: "Members connected to that synchronizer.",
    ifByzantine:
      "Above 1/3 Byzantine nodes can censor specific senders or halt ordering. They still cannot read encrypted contract data or forge transactions.",
    blastRadiusLevel: "bounded",
    detectionMechanism: "Signed sequencer receipts and BFT quorum checks expose stalls or censorship.",
    evmEquivalent: "L2 sequencer censorship (can stall or filter by sender address, cannot forge state).",
  },
  {
    id: "mediator",
    name: "Mediator (BFT)",
    category: "Canton Protocol BFT",
    canDo: "Collects confirmation votes and signs Approve or Reject verdicts.",
    trustedBy: "Members connected to that synchronizer.",
    ifByzantine:
      "Above 1/3 Byzantine nodes could sign conflicting verdicts (Approve to Alice, Reject to Bob) or reject valid trades. They still cannot read contract payloads.",
    blastRadiusLevel: "high",
    detectionMechanism: "Conflicting signed verdicts are provable fraud, and the next ACS Commitment exchange exposes the mismatch.",
    evmEquivalent: "BFT finality equivocation (provable double-signing).",
  },
  {
    id: "sv-committee",
    name: "Super Validator (GSync)",
    category: "Canton Protocol BFT",
    canDo: "Operates Participant, Sequencer, Mediator, and Splice governance on the Global Synchronizer.",
    trustedBy: "Apps using the Global Synchronizer and Canton Coin.",
    ifByzantine:
      "Over 1/3 Byzantine SVs can halt liveness; over 2/3 can censor interop or push bad Splice governance changes.",
    blastRadiusLevel: "high",
    detectionMechanism: "Public on-ledger Splice governance contracts and rotating institutional operators.",
    evmEquivalent: "L1 validator supermajority plus protocol governance.",
  },
];

export interface EvmMappingItem {
  id: string;
  evm: string;
  canton: string;
  difference: string;
  inExercise93: boolean;
}

export const EVM_TO_CANTON_MAP: EvmMappingItem[] = [
  {
    id: "validator-exec",
    evm: "Validator executes every transaction",
    canton: "Stakeholder Participant executes Daml-LF locally",
    difference: "Sequencers and Mediators order ciphertext and tally hashes without running the VM.",
    inExercise93: true,
  },
  {
    id: "finality",
    evm: "Block finality (probabilistic to checkpointed)",
    canton: "Mediator 2-phase commit (immediate deterministic finality)",
    difference: "Finality is complete as soon as the Mediator's Approve verdict is sequenced.",
    inExercise93: true,
  },
  {
    id: "gas",
    evm: "Gas (per-opcode compute fee)",
    canton: "Sequencer traffic (metered by bytes, paid in CC on GSync)",
    difference: "Local Daml execution is free; sending encrypted envelopes through the sequencer costs traffic.",
    inExercise93: true,
  },
  {
    id: "mempool",
    evm: "Public mempool (pending txs visible to everyone)",
    canton: "Per-view encrypted envelopes sent to Sequencer",
    difference: "Trade terms stay hidden from the sequencer and unrelated participants.",
    inExercise93: true,
  },
  {
    id: "private-key",
    evm: "Private key gives self-custodied signing power",
    canton: "Participant Node holds custodial signing power for hosted parties",
    difference: "Topology permissions decide whether a participant can observe, confirm, or submit for a party.",
    inExercise93: true,
  },
  {
    id: "reorg",
    evm: "Reorg (chain rolls back N blocks)",
    canton: "Never happens (undo via compensating transaction)",
    difference: "Reorg and rollback exploit classes disappear.",
    inExercise93: true,
  },
  {
    id: "eoa-contract",
    evm: "EOA address vs. contract address",
    canton: "Party (logical actor) vs. ContractId (tx-scoped hex)",
    difference: "ContractIds point to immutable active contracts rather than mutable accounts.",
    inExercise93: true,
  },
  {
    id: "eip1559",
    evm: "EIP-1559 dynamic base fee",
    canton: "Dynamic traffic price set by Splice Daml governance",
    difference: "Paid in Canton Coin on the Global Synchronizer.",
    inExercise93: true,
  },
  {
    id: "public-state",
    evm: "Global public state trie",
    canton: "Private ACS slices per Party in PostgreSQL",
    difference: "No single node stores the entire ledger.",
    inExercise93: false,
  },
  {
    id: "msg-sender",
    evm: "msg.sender (single caller)",
    canton: "Controllers of a choice (can be a list of parties)",
    difference: "One choice can require multiple parties to authorize together.",
    inExercise93: false,
  },
  {
    id: "only-owner",
    evm: "onlyOwner modifier",
    canton: "Signatories and controllers declared in the template",
    difference: "The ledger protocol checks authority automatically.",
    inExercise93: false,
  },
  {
    id: "storage-slot",
    evm: "Mutable storage slot (SSTORE)",
    canton: "Immutable contract (update = Archive + Create)",
    difference: "Contracts never mutate in place.",
    inExercise93: false,
  },
  {
    id: "erc20",
    evm: "ERC-20 balances[user] mapping",
    canton: "Sum of UTXO-like contracts (Amulet / Iou) owned by Party",
    difference: "Balances are discrete active contracts.",
    inExercise93: false,
  },
  {
    id: "require",
    evm: "require() checks",
    canton: "ensure (template invariant) and assert (choice check)",
    difference: "ensure runs on contract creation; assert runs inside a choice body.",
    inExercise93: false,
  },
];

export interface BossScenario {
  id: string;
  badge: string;
  title: string;
  setup: string;
  question: string;
  options: {
    id: string;
    label: string;
    detail: string;
  }[];
  correctOptionId: string;
  explanation: string;
  auditorTakeaway: string;
}

export const BOSS_SCENARIOS: BossScenario[] = [
  {
    id: "banka-confirmation",
    badge: "Bootcamp Exercise 9.4",
    title: "Compromised Confirmation-Only Participant",
    setup:
      "An attacker compromises BankA's Participant Node, which hosts BankA-Treasury and BankA-Custody. BankA's security team says funds are safe because on this synchronizer, that participant only has Confirmation permission, without Submission permission.",
    question:
      "Can the attacker still authorize and commit fraudulent transactions for BankA-Treasury?",
    options: [
      {
        id: "no-safe",
        label: "No. Without Submission permission, the participant cannot create any transaction.",
        detail: "The Sequencer rejects any transaction touching BankA-Treasury.",
      },
      {
        id: "yes-collude",
        label: "Yes. It can collude with any external submitter and sign the Stage 4 confirmation.",
        detail: "Submission gates who initiates; Confirmation grants full commit-signing authority.",
      },
      {
        id: "read-only",
        label: "Only confidentiality is lost. Confirmation is read-only like Observation.",
        detail: "The attacker can inspect trades but cannot change state.",
      },
    ],
    correctOptionId: "yes-collude",
    explanation:
      "Right. Submission and Confirmation split who can initiate a command from who can sign the commit. The attacker can have any other participant (even a colluding counterparty node) submit the malicious transaction, and BankA's compromised node signs the valid Approve confirmation in Stage 4.",
    auditorTakeaway:
      "Confirmation permission is full commit authority. Only Observation permission is read-only.",
  },
  {
    id: "sequencer-frontrun",
    badge: "EVM Auditor Trap",
    title: "Can a Rogue Sequencer Sandwich a $500M Bond Trade?",
    setup:
      "A DeFi team moving to Canton asks you to audit their bond settlement app for Uniswap-style sandwich attacks executed by a malicious Sequencer reading pending trade sizes in the mempool.",
    question: "How should you scope sequencer risk in your report?",
    options: [
      {
        id: "full-sandwich",
        label: "High severity. The Sequencer reads Daml arguments and can insert front-run and back-run txs.",
        detail: "Same threat model as an Ethereum block builder inspecting calldata.",
      },
      {
        id: "no-content-mev",
        label: "Encryption blocks content-based sandwiching, while metadata analysis and sender censorship stay in scope.",
        detail: "The Sequencer sees sender, recipients, payload size, and timestamp, never trade terms.",
      },
      {
        id: "zero-risk",
        label: "Zero risk. Sequencers cannot see timestamps, participants, or packet sizes.",
        detail: "Canton hides all metadata via mixnets.",
      },
    ],
    correctOptionId: "no-content-mev",
    explanation:
      "Right. Stage 2 encrypts every view before Stage 3 sequencing, so the Sequencer never sees prices, amounts, or Daml logic. Content-based sandwiching does not work. The Sequencer still sees participant routing metadata, payload sizes, and timestamps, so traffic analysis and sender censorship (mitigated by Canton BFT) remain relevant.",
    auditorTakeaway:
      "Drop content-based MEV from your checklist and focus on topology permissions, divulgence, and metadata exposure.",
  },
  {
    id: "acs-commitment-interval",
    badge: "Deployment Scope",
    title: "Auditing a Private Repo Synchronizer",
    setup:
      "During a deployment review for a high-value institutional repo synchronizer, you notice the operator set the ACS commitment interval to 24 hours to save bandwidth and turned on auto-vetting for new DAR packages.",
    question: "Why should both settings be flagged in your audit?",
    options: [
      {
        id: "both-dangerous",
        label: "A 24h interval delays catching DB corruption or Byzantine verdicts, and auto-vetting lets unreviewed Daml code run.",
        detail: "Both weaken protocol-level safety controls outside the Daml contracts.",
      },
      {
        id: "only-interval",
        label: "Only the commitment interval matters. Package vetting has no security effect.",
        detail: "Daml prevents unauthorized state changes regardless of package.",
      },
      {
        id: "neither",
        label: "Neither matters because the Mediator prevents any state divergence.",
        detail: "ACS commitments are just diagnostic logs.",
      },
    ],
    correctOptionId: "both-dangerous",
    explanation:
      "Right. ACS commitments are how participants detect a corrupt database or a Byzantine Mediator issuing conflicting verdicts. Stretching that interval from minutes to 24 hours leaves a full day where divergence goes unnoticed. Auto-vetting DARs also lets unreviewed Daml packages execute on the participant.",
    auditorTakeaway:
      "When deployment is in scope, check five knobs: topology permissions, JWT config, commitment interval, package vetting policy, and SV/Splice governance.",
  },
];

export const VERIFICATION_NOTES: VerificationNote[] = [
  {
    topic: "Single-synchronizer atomicity vs. cross-synchronizer reassignment",
    bootcampClaim:
      "Section 0 says cross-synchronizer transactions are native and the protocol speaks multi-domain commit, while Section 5.3 describes unassign -> assign transfers.",
    officialDocCheck:
      "In Canton 3.x docs, a single atomic transaction executes on one shared synchronizer (such as the Global Synchronizer). When contracts sit on separate synchronizers, Canton's Reassignment Protocol moves a contract from source to target in two steps (Unassign proof on source, then Assign on target) so it can compose atomically on the shared synchronizer without third-party bridges.",
    status: "nuanced",
    sourceLabel: "Canton 3.x Reassignment Docs",
    sourceUrl: "https://docs.digitalasset.com/",
  },
  {
    topic: "Internal vs. External Parties (Canton 3.x Interactive Submission API)",
    bootcampClaim:
      "Section 2.2 states that the participant operator is always your custodian for transaction authority, unlike EVM self-custody.",
    officialDocCheck:
      "Updated for Canton 3.x (3.3+): That applies to Internal Parties hosted with node-managed keys (roughly ~200 internal parties per participant). Canton 3.x also supports External Parties via the Interactive Submission API (Prepare on node -> Sign externally in HSM/MPC/wallet -> Execute), keeping signing keys outside the Participant node's trust boundary.",
    status: "nuanced",
    sourceLabel: "Canton 3.x External Parties Docs",
    sourceUrl: "https://docs.digitalasset.com/",
  },
  {
    topic: "Participant hosting permissions & multi-host confirmation thresholds",
    bootcampClaim:
      "Section 2.2 lists Submission, Confirmation, and Observation as hosting permissions on a participant.",
    officialDocCheck:
      "Confirmed in Canton Topology docs: Observation (read-only OPN, also used for audit replicas or quarantining) < Confirmation (CPN, includes Observation, signs 2PC votes) < Submission (accepts Ledger API commands). Multi-hosted parties also define a confirmation threshold across their confirming participants.",
    status: "verified",
    sourceLabel: "Canton Topology Docs",
    sourceUrl: "https://docs.digitalasset.com/",
  },
  {
    topic: "Stage 4 local locking & confirmation routing via Sequencer",
    bootcampClaim:
      "Section 3 walks through Stages 0 to 6 from Submit to Commit.",
    officialDocCheck:
      "Confirmed in the Canton protocol spec: confirming participants lock consumed input contracts locally in their ACS before signing Approve, and all Mediator Response messages flow back through the Sequencer (never directly to the Mediator) so they receive a BFT timestamp.",
    status: "verified",
    sourceLabel: "Canton Transaction Processing Spec",
    sourceUrl: "https://docs.digitalasset.com/",
  },
  {
    topic: "Global Synchronizer Burn-and-Mint Economics (BME) & free base rate",
    bootcampClaim:
      "Section 7 notes that apps pay Canton Coin for sequencer traffic and SVs earn CC.",
    officialDocCheck:
      "Confirmed and refined via docs.sync.global: participants receive a free base rate of synchronizer traffic in rolling windows. Extra traffic paid in Canton Coin (Amulet) is burned, while fresh CC is minted each ~10-minute round and distributed to Super Validators, validators, and app providers based on network activity.",
    status: "nuanced",
    sourceLabel: "Global Synchronizer / Splice Docs",
    sourceUrl: "https://docs.sync.global/",
  },
  {
    topic: "Daml 3.x CLI installer (dpm vs. legacy get.daml.com)",
    bootcampClaim:
      "Section 10 lists curl -sSL https://get.daml.com/ | sh to install the Daml SDK.",
    officialDocCheck:
      "Updated for Daml/Canton 3.x: Digital Asset's current 3.x CLI is dpm (Daml Package Manager), installed with curl -sSL https://get.digitalasset.com/ | sh (requires JDK 17+). get.daml.com installs the legacy 2.x daml assistant.",
    status: "nuanced",
    sourceLabel: "Digital Asset 3.x Install Docs",
    sourceUrl: "https://docs.digitalasset.com/",
  },
];
