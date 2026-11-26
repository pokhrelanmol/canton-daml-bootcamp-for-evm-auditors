"use client";

import { useState, type ReactNode } from "react";
import {
  CheckCircle2,
  Code2,
  Eye,
  EyeOff,
  Lock,
  Network,
  Server,
  ShieldAlert,
  Users,
  Workflow,
} from "lucide-react";
import { ConceptLink, ConceptPrimer } from "@/components/ConceptLink";
import { SectionQuiz, type QuizQuestion } from "@/components/SectionQuiz";
import { VideoLauncherCard } from "@/components/VideoLauncherCard";
import { DAY1_VIDEOS } from "@/data/day1";

function LessonHeader({
  step,
  title,
  children,
}: {
  step: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold uppercase tracking-wider text-sky-700">
        Essential {step} of 5
      </p>
      <h1 className="text-3xl font-bold tracking-tight text-neutral-900">{title}</h1>
      <div className="text-base leading-relaxed text-neutral-600">{children}</div>
    </div>
  );
}

function KeyTakeaway({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border-2 border-neutral-900 bg-white p-5">
      <p className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
        Remember only this
      </p>
      <p className="mt-2 text-lg font-semibold leading-relaxed text-neutral-900">{children}</p>
    </div>
  );
}

function DeepDive({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="group rounded-2xl border border-neutral-200 bg-white">
      <summary className="cursor-pointer list-none px-5 py-4 text-base font-semibold text-neutral-800 hover:text-neutral-950">
        <span className="flex items-center justify-between gap-3">
          <span>Optional auditor deep dive: {title}</span>
          <span className="text-sm font-medium text-neutral-400 group-open:hidden">Open</span>
          <span className="hidden text-sm font-medium text-neutral-400 group-open:inline">Close</span>
        </span>
      </summary>
      <div className="border-t border-neutral-100 px-5 py-5 text-base leading-relaxed text-neutral-600">
        {children}
      </div>
    </details>
  );
}

const STEP1_QUIZ: QuizQuestion[] = [
  {
    id: "essential-1-privacy",
    question: "Why would two banks choose Canton instead of putting the same trade on a public chain?",
    options: [
      { id: "need-to-know", label: "Only entitled parties receive the transaction data they need." },
      { id: "hidden", label: "The trade is hidden from both banks and can never be audited." },
      { id: "central", label: "Every bank writes into one database controlled by a single company." },
    ],
    correctId: "need-to-know",
    explanation:
      "Canton distributes transaction data on a need-to-know basis. The involved institutions validate their parts without exposing the trade to unrelated nodes.",
  },
];

export function Step1WhyCantonEssential({ onSolved }: { onSolved: () => void }) {
  const [network, setNetwork] = useState<"ethereum" | "canton">("ethereum");
  const isCanton = network === "canton";

  return (
    <div className="space-y-8">
      <LessonHeader step={1} title="Why Canton exists">
        Imagine Goldman sends a $100 million bond to JPMorgan while Citi runs infrastructure on the
        same network. The banks need shared settlement, but Citi must not receive the private trade
        data.
      </LessonHeader>

      <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-base font-semibold text-neutral-900">Compare the default mental model</p>
          <div className="inline-flex rounded-xl bg-neutral-100 p-1">
            <button
              type="button"
              onClick={() => setNetwork("ethereum")}
              className={
                !isCanton
                  ? "rounded-lg bg-white px-4 py-2 text-sm font-semibold text-neutral-900 shadow-xs"
                  : "rounded-lg px-4 py-2 text-sm font-semibold text-neutral-500"
              }
            >
              Ethereum
            </button>
            <button
              type="button"
              onClick={() => setNetwork("canton")}
              className={
                isCanton
                  ? "rounded-lg bg-white px-4 py-2 text-sm font-semibold text-neutral-900 shadow-xs"
                  : "rounded-lg px-4 py-2 text-sm font-semibold text-neutral-500"
              }
            >
              Canton
            </button>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-center">
            <p className="font-semibold text-neutral-900">Goldman</p>
            <p className="mt-1 text-sm text-neutral-500">Sends the bond</p>
          </div>
          <div className="text-center text-sm font-semibold text-neutral-500">
            {isCanton ? "Encrypted, private delivery" : "Public transaction"}
          </div>
          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-center">
            <p className="font-semibold text-neutral-900">JPMorgan</p>
            <p className="mt-1 text-sm text-neutral-500">Receives the bond</p>
          </div>
        </div>

        <div
          className={
            isCanton
              ? "mt-4 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950"
              : "mt-4 flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-rose-950"
          }
        >
          {isCanton ? (
            <EyeOff className="mt-0.5 h-5 w-5 shrink-0" />
          ) : (
            <Eye className="mt-0.5 h-5 w-5 shrink-0" />
          )}
          <div>
            <p className="font-semibold">What Citi learns</p>
            <p className="mt-1 text-sm leading-relaxed">
              {isCanton
                ? "Citi is unrelated to this workflow, so its Validator receives no transaction view for the trade."
                : "A public-chain node can read the transfer and amount from the globally replicated ledger."}
            </p>
          </div>
        </div>
      </div>

      <ConceptPrimer concepts={["canton"]} />
      <KeyTakeaway>
        Canton replaces “everyone sees the same global ledger” with “each party receives only the
        ledger data it is entitled to see.”
      </KeyTakeaway>
      <VideoLauncherCard video={DAY1_VIDEOS.ledgerModel} />
      <SectionQuiz questions={STEP1_QUIZ} onAllCorrect={onSolved} />
    </div>
  );
}

type CoreActor = "party" | "validator" | "synchronizer";

const STEP2_QUIZ: QuizQuestion[] = [
  {
    id: "essential-2-execution",
    question: "Which component executes Daml-LF and stores a Party's private ledger view?",
    options: [
      { id: "validator", label: "The Validator (Participant Node) hosting that Party." },
      { id: "sequencer", label: "The Sequencer inside the Synchronizer." },
      { id: "party", label: "The Party identity itself." },
    ],
    correctId: "validator",
    explanation:
      "The Validator hosts Parties, executes Daml-LF, and stores their private ledger view. The Synchronizer coordinates messages and outcomes.",
  },
  {
    id: "essential-2-daml-lf",
    question: "As an application developer, what do you normally write directly?",
    options: [
      { id: "daml", label: "Daml source code; the compiler produces Daml-LF." },
      { id: "lf", label: "Raw Daml-LF instructions for every transaction." },
      { id: "solidity", label: "Solidity that the Sequencer translates into Daml." },
    ],
    correctId: "daml",
    explanation:
      "You write Daml. Daml-LF is the smaller compiled representation used internally for execution and APIs.",
  },
];

export function Step2CoreCast({ onSolved }: { onSolved: () => void }) {
  const [selected, setSelected] = useState<CoreActor>("party");

  const content: Record<
    CoreActor,
    { name: string; question: string; icon: ReactNode; body: ReactNode; evm: string }
  > = {
    party: {
      name: "Party",
      question: "Who is acting?",
      icon: <Users className="h-5 w-5" />,
      body: (
        <>
          A <ConceptLink concept="party" /> is the logical person or organization named in contracts.
          Alice, a bank treasury, and a regulator can each be a Party. It is not a private key or an
          address with a public balance.
        </>
      ),
      evm: "Closest intuition: an account identity, but represented through private contracts rather than one public account state.",
    },
    validator: {
      name: "Validator",
      question: "Where do code and state live?",
      icon: <Server className="h-5 w-5" />,
      body: (
        <>
          A <ConceptLink concept="validator" /> hosts Parties. It stores their private ledger view,
          executes <ConceptLink concept="damlLf" />, and validates transactions affecting them.
          Lower-level documentation may call it a Participant Node.
        </>
      ),
      evm: "Closest intuition: RPC node plus execution client plus private database, but only for the Parties it hosts.",
    },
    synchronizer: {
      name: "Synchronizer",
      question: "How do Validators agree?",
      icon: <Network className="h-5 w-5" />,
      body: (
        <>
          A <ConceptLink concept="synchronizer" /> coordinates Validators. Its{" "}
          <ConceptLink concept="sequencer" /> orders encrypted messages, while its{" "}
          <ConceptLink concept="mediator" /> coordinates confirmations. It does not execute the Daml
          contract or hold global application state.
        </>
      ),
      evm: "There is no exact EVM equivalent. Think private message ordering plus a commit coordinator, not a block producer executing every contract.",
    },
  };

  const actor = content[selected];

  return (
    <div className="space-y-8">
      <LessonHeader step={2} title="Meet the three layers">
        Keep one sentence in mind: <strong>Parties act, Validators execute, and the Synchronizer coordinates.</strong>{" "}
        Everything else in Day 1 fits underneath those three layers.
      </LessonHeader>

      <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="grid gap-2 sm:grid-cols-3">
          {(Object.keys(content) as CoreActor[]).map((id) => {
            const item = content[id];
            const active = selected === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setSelected(id)}
                className={
                  active
                    ? "rounded-xl border border-neutral-900 bg-neutral-900 p-4 text-left text-white"
                    : "rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-left text-neutral-700 hover:border-neutral-400"
                }
              >
                {item.icon}
                <span className="mt-3 block text-base font-semibold">{item.name}</span>
                <span className={active ? "mt-1 block text-sm text-neutral-300" : "mt-1 block text-sm text-neutral-500"}>
                  {item.question}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 rounded-xl border border-neutral-200 p-5">
          <div className="flex items-center gap-2 text-sky-700">
            {actor.icon}
            <h2 className="text-xl font-bold text-neutral-900">{actor.name}</h2>
          </div>
          <p className="mt-3 text-base leading-relaxed text-neutral-700">{actor.body}</p>
          <p className="mt-4 rounded-xl bg-neutral-50 p-4 text-sm leading-relaxed text-neutral-600">
            <strong className="text-neutral-900">EVM bridge:</strong> {actor.evm}
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-violet-200 bg-violet-50/60 p-5">
        <div className="flex items-center gap-2 text-base font-semibold text-violet-950">
          <Code2 className="h-5 w-5" />
          Daml versus Daml-LF
        </div>
        <p className="mt-3 text-base leading-relaxed text-violet-950/80">
          You write <ConceptLink concept="daml" />. The compiler turns it into{" "}
          <ConceptLink concept="damlLf" />, a smaller core language Validators execute
          deterministically. The rough EVM analogy is Solidity source becoming runtime bytecode.
          You normally do not write or inspect Daml-LF on Day 1.
        </p>
      </div>

      <ConceptPrimer concepts={["party", "validator", "synchronizer", "daml", "damlLf"]} />
      <DeepDive title="internal and externally signed Parties">
        <p>
          A Validator may submit on behalf of an internal Party. An{" "}
          <ConceptLink concept="externalParty" /> instead keeps its authorizing key outside the
          Validator and signs a prepared transaction itself. This matters in deployment reviews, but
          it is not required for the Day 1 transaction flow.
        </p>
      </DeepDive>
      <KeyTakeaway>Parties act. Validators execute. Synchronizers coordinate.</KeyTakeaway>
      <VideoLauncherCard video={DAY1_VIDEOS.componentsOfCanton} />
      <SectionQuiz questions={STEP2_QUIZ} onAllCorrect={onSolved} />
    </div>
  );
}

const TRANSACTION_PHASES = [
  {
    label: "Prepare",
    actor: "Alice's Validator",
    body: (
      <>
        Alice&apos;s app sends a command through the <ConceptLink concept="ledgerApi" />. Her Validator
        executes <ConceptLink concept="damlLf" /> locally and prepares the transaction effects.
      </>
    ),
    evm: "Like local simulation before broadcast, except the Validator also has Alice's private contract state.",
  },
  {
    label: "Order",
    actor: "Sequencer",
    body: (
      <>
        The transaction becomes encrypted messages. The <ConceptLink concept="sequencer" /> gives
        them a consistent order and delivers each message without reading the trade contents.
      </>
    ),
    evm: "This replaces the public-mempool intuition. Ordering infrastructure sees ciphertext and routing information, not plaintext calldata.",
  },
  {
    label: "Check",
    actor: "Affected Validators and Mediator",
    body: (
      <>
        Each affected Validator decrypts only its <ConceptLink concept="transactionView" />, checks
        authorization and current state, then confirms or rejects. The{" "}
        <ConceptLink concept="mediator" /> coordinates those confirmations.
      </>
    ),
    evm: "The parties affected by the transaction validate it; unrelated Validators do not replay the complete transaction.",
  },
  {
    label: "Commit",
    actor: "Affected Validators",
    body: (
      <>
        If the required confirmations succeed, the result is final and each affected Validator
        updates its own <ConceptLink concept="acs" />. A rejection changes no ledger state.
      </>
    ),
    evm: "There is no probabilistic reorg to wait out. Correcting a business mistake requires a new compensating transaction.",
  },
];

const STEP3_QUIZ: QuizQuestion[] = [
  {
    id: "essential-3-sequencer",
    question: "What is the Sequencer's main job in the simplified four-part story?",
    options: [
      { id: "order", label: "Order and deliver encrypted messages." },
      { id: "execute", label: "Execute every Daml contract and store global state." },
      { id: "sign", label: "Hold every Party's private signing key." },
    ],
    correctId: "order",
    explanation:
      "The Sequencer provides consistent message ordering and delivery. Validators execute Daml-LF and validate their entitled views.",
  },
  {
    id: "essential-3-commit",
    question: "What changes when the transaction is approved?",
    options: [
      { id: "acs", label: "Each affected Validator updates its private Active Contract Set." },
      { id: "global", label: "Every node updates one globally replicated public state trie." },
      { id: "mediator", label: "Only the Mediator stores the result." },
    ],
    correctId: "acs",
    explanation:
      "Canton has no globally replicated application state. Each affected Validator records the result for its hosted Parties.",
  },
];

export function Step3TransactionStory({ onSolved }: { onSolved: () => void }) {
  const [phaseIndex, setPhaseIndex] = useState(0);
  const phase = TRANSACTION_PHASES[phaseIndex];

  return (
    <div className="space-y-8">
      <LessonHeader step={3} title="Follow one transaction in four beats">
        The protocol has more internal stages, but you only need four verbs on Day 1:{" "}
        <strong>prepare, order, check, commit</strong>.
      </LessonHeader>

      <section className="rounded-2xl border border-violet-200 bg-violet-50/60 p-5 sm:p-6">
        <p className="text-sm font-semibold uppercase tracking-wider text-violet-700">
          One-minute consensus model
        </p>
        <h2 className="mt-2 text-xl font-bold text-neutral-900">
          Not every Canton node votes on every trade
        </h2>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-neutral-700">
          Here, “consensus” means reaching one consistent transaction result. Unlike Ethereum&apos;s
          globally replicated state, Canton uses{" "}
          <ConceptLink concept="consensus">scoped transaction agreement</ConceptLink>: only the
          Validators affected by the private transaction validate its permitted views.
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-violet-200 bg-white p-4">
            <div className="flex items-center gap-2 font-semibold text-neutral-900">
              <Network className="h-4 w-4 text-violet-700" />
              1. Establish order
            </div>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              The Sequencer gives the encrypted messages a consistent order and delivers them.
            </p>
          </div>
          <div className="rounded-xl border border-violet-200 bg-white p-4">
            <div className="flex items-center gap-2 font-semibold text-neutral-900">
              <ShieldAlert className="h-4 w-4 text-violet-700" />
              2. Validate privately
            </div>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              Each affected Validator checks only the transaction view it is allowed to decrypt.
            </p>
          </div>
          <div className="rounded-xl border border-violet-200 bg-white p-4">
            <div className="flex items-center gap-2 font-semibold text-neutral-900">
              <CheckCircle2 className="h-4 w-4 text-violet-700" />
              3. Decide once
            </div>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              The Mediator combines confirmations into one approve-or-reject outcome for everyone
              affected.
            </p>
          </div>
        </div>

        <p className="mt-4 rounded-xl bg-white p-4 text-sm leading-relaxed text-neutral-700">
          <strong className="text-neutral-900">EVM bridge:</strong> Ethereum reaches a network-wide
          result over shared public state. Canton reaches a consistent result among the parties
          affected by this private transaction.
        </p>
      </section>

      <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {TRANSACTION_PHASES.map((item, index) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setPhaseIndex(index)}
              className={
                phaseIndex === index
                  ? "rounded-xl border border-neutral-900 bg-neutral-900 px-3 py-3 text-left text-white"
                  : "rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-3 text-left text-neutral-600 hover:border-neutral-400"
              }
            >
              <span className="block text-sm font-semibold">{item.label}</span>
              <span className={phaseIndex === index ? "mt-1 block text-sm text-neutral-300" : "mt-1 block text-sm text-neutral-500"}>
                {item.actor}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-5 space-y-4 rounded-xl border border-neutral-200 p-5">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-sky-700">{phase.actor}</p>
            <h2 className="mt-1 text-2xl font-bold text-neutral-900">{phase.label}</h2>
          </div>
          <p className="text-base leading-relaxed text-neutral-700">{phase.body}</p>
          <p className="rounded-xl bg-neutral-50 p-4 text-sm leading-relaxed text-neutral-600">
            <strong className="text-neutral-900">EVM bridge:</strong> {phase.evm}
          </p>
          <p className="text-sm text-neutral-500">Beat {phaseIndex + 1} of 4</p>
        </div>
      </div>

      <ConceptPrimer concepts={["consensus", "ledgerApi", "transactionView", "acs"]} />
      <DeepDive title="is Canton consensus BFT?">
        <div className="space-y-4">
          <p>
            Two different mechanisms are often called “consensus,” and mixing them causes confusion:
          </p>
          <ul className="space-y-3">
            <li>
              <strong className="text-neutral-900">Transaction confirmation:</strong> affected
              Validators check their private views, and the Mediator coordinates one transaction
              outcome. This is the Day 1 model above.
            </li>
            <li>
              <strong className="text-neutral-900">Synchronizer ordering:</strong> independently
              operated Sequencer nodes can use{" "}
              <ConceptLink concept="bftOrdering">BFT ordering</ConceptLink> to agree on message order
              despite faulty nodes. A private Synchronizer can instead use a centralized ordering
              backend.
            </li>
          </ul>
          <p>
            The ordering backend changes the Synchronizer&apos;s operator and fault assumptions. It
            does not change which Parties are signatories, observers, or controllers in Daml.
          </p>
        </div>
      </DeepDive>
      <DeepDive title="the full seven-stage protocol">
        <div className="space-y-4">
          <p>The bootcamp&apos;s seven stages fit inside the four-beat model:</p>
          <ul className="space-y-2">
            <li><strong className="text-neutral-900">Prepare:</strong> submit and interpret.</li>
            <li><strong className="text-neutral-900">Order:</strong> build encrypted views and sequence them.</li>
            <li><strong className="text-neutral-900">Check:</strong> affected-party validation and mediated confirmation.</li>
            <li><strong className="text-neutral-900">Commit:</strong> record approved effects or discard a rejection.</li>
          </ul>
          <p>
            Read the official{" "}
            <ConceptLink concept="transactionView">privacy and transaction-view guide</ConceptLink>{" "}
            when you want the technical decomposition.
          </p>
        </div>
      </DeepDive>
      <KeyTakeaway>Prepare locally. Order encrypted messages. Check with affected Parties. Commit once.</KeyTakeaway>
      <SectionQuiz questions={STEP3_QUIZ} onAllCorrect={onSolved} />
    </div>
  );
}

type VisibilityActor = "alice" | "bob" | "sequencer" | "mediator" | "citi";

const VISIBILITY_ACTORS: Record<
  VisibilityActor,
  { label: string; sees: string; hidden: string; nothing?: boolean }
> = {
  alice: {
    label: "Alice's Validator",
    sees: "The transaction views Alice is entitled to validate, including contract data relevant to her role.",
    hidden: "Private sibling views that do not involve Alice.",
  },
  bob: {
    label: "Bob's Validator",
    sees: "Bob's entitled transaction view, such as the asset contract created for Bob.",
    hidden: "A separate fee or agreement view where Bob is not a signatory, observer, or relevant controller.",
  },
  sequencer: {
    label: "Sequencer",
    sees: "Encrypted messages and the routing information required to deliver them in order.",
    hidden: "Daml arguments, trade amount, contract fields, and business meaning.",
  },
  mediator: {
    label: "Mediator",
    sees: "Confirmation information needed to coordinate an approve or reject result.",
    hidden: "The plaintext trade terms and complete application transaction.",
  },
  citi: {
    label: "Citi's unrelated Validator",
    sees: "Nothing about this transaction because none of Citi's hosted Parties is entitled to a view.",
    hidden: "The payload, amount, private Parties, and contract data.",
    nothing: true,
  },
};

const STEP4_QUIZ: QuizQuestion[] = [
  {
    id: "essential-4-stakeholder",
    question: "For a Daml contract, which Parties are its contract stakeholders?",
    options: [
      { id: "roles", label: "Its signatories and observers." },
      { id: "network", label: "Every Party connected to the Canton Network." },
      { id: "controllers", label: "Every controller of every choice, permanently." },
    ],
    correctId: "roles",
    explanation:
      "A contract's stakeholders are its signatories and observers. A controller is authorized for a particular choice and may be entitled to information about that action, but control alone is not a permanent stakeholder role.",
  },
  {
    id: "essential-4-sequencer",
    question: "Can the Sequencer read the $100 million trade amount?",
    options: [
      { id: "no", label: "No. It orders encrypted messages without reading the contract payload." },
      { id: "yes", label: "Yes. It executes Daml-LF before ordering messages." },
      { id: "request", label: "Yes, whenever an unrelated Validator asks for the amount." },
    ],
    correctId: "no",
    explanation:
      "The Sequencer needs routing and ordering information, but the application payload remains encrypted from it.",
  },
  {
    id: "essential-4-citi",
    question: "What does Citi's unrelated Validator receive for Alice and Bob's private transaction?",
    options: [
      {
        id: "nothing",
        label: "No transaction view: no Citi Party is a signatory, observer, or relevant controller.",
      },
      { id: "full", label: "The full transaction so it can replay it." },
      { id: "amount", label: "The amount and Party names, but not the contract code." },
    ],
    correctId: "nothing",
    explanation:
      "Canton does not broadcast private application transactions to unrelated Validators.",
  },
];

export function Step4Visibility({ onSolved }: { onSolved: () => void }) {
  const [selected, setSelected] = useState<VisibilityActor>("alice");
  const [revealed, setRevealed] = useState(false);
  const actor = VISIBILITY_ACTORS[selected];

  const selectActor = (id: VisibilityActor) => {
    setSelected(id);
    setRevealed(false);
  };

  return (
    <div className="space-y-8">
      <LessonHeader step={4} title="Who can see what?">
        First learn Canton&apos;s visibility rule through one private trade. Then pick each actor and
        predict what its node can read.
      </LessonHeader>

      <section className="rounded-2xl border-2 border-neutral-900 bg-white p-5 sm:p-6">
        <p className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
          Remove the buzzword first
        </p>
        <h2 className="mt-2 text-xl font-bold text-neutral-900">
          A stakeholder is a contract role—not everyone on the network
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-700">
          A <ConceptLink concept="stakeholder">contract stakeholder</ConceptLink> is a Party named
          as a <ConceptLink concept="signatory">signatory</ConceptLink> or{" "}
          <ConceptLink concept="observer">observer</ConceptLink> on that contract. Stakeholders have
          an ongoing relationship with the contract and receive disclosures associated with their
          role.
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl bg-neutral-50 p-4">
            <p className="font-semibold text-neutral-900">Signatory</p>
            <p className="mt-1 text-sm leading-relaxed text-neutral-600">
              Must authorize contract creation and protects its lifecycle.
            </p>
          </div>
          <div className="rounded-xl bg-neutral-50 p-4">
            <p className="font-semibold text-neutral-900">Observer</p>
            <p className="mt-1 text-sm leading-relaxed text-neutral-600">
              Can see the contract but gains no automatic authority to act.
            </p>
          </div>
          <div className="rounded-xl bg-neutral-50 p-4">
            <p className="font-semibold text-neutral-900">Controller</p>
            <p className="mt-1 text-sm leading-relaxed text-neutral-600">
              May exercise one specific choice. Control alone does not make the Party a permanent
              stakeholder, but it can entitle the Party to information about that action.
            </p>
          </div>
        </div>

        <p className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-950">
          <strong>Auditor habit:</strong> do not stop at “Who are the stakeholders?” Ask exactly who
          is a signatory, who is an observer, and who controls the choice being exercised.
        </p>
      </section>

      <section className="overflow-hidden rounded-2xl border border-sky-200 bg-white shadow-xs">
        <div className="border-b border-sky-100 bg-sky-50 px-5 py-4 sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-sky-700">
            Before you predict: understand the situation
          </p>
          <h2 className="mt-2 text-xl font-bold text-neutral-900">
            Alice sells Bob a $100 million bond
          </h2>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-neutral-600">
            This is a simplified teaching example. Assume Alice and Bob are both signatories on the
            bilateral trade contract. Citi is connected to the same Canton Network, but no
            Citi-hosted <ConceptLink concept="party">Party</ConceptLink> is a signatory, observer, or
            controller of the action.
          </p>
        </div>

        <div className="grid gap-4 p-5 sm:grid-cols-3 sm:p-6">
          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4">
            <div className="flex items-center gap-2 font-semibold text-neutral-900">
              <Users className="h-4 w-4 text-sky-700" />
              Alice and Bob
            </div>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              Their Parties are signatories, so their Validators receive the transaction views
              needed to validate their part of the trade.
            </p>
          </div>
          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4">
            <div className="flex items-center gap-2 font-semibold text-neutral-900">
              <Network className="h-4 w-4 text-sky-700" />
              The Synchronizer
            </div>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              Its Sequencer orders encrypted messages and its Mediator coordinates confirmations.
              Neither needs the complete plaintext trade.
            </p>
          </div>
          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4">
            <div className="flex items-center gap-2 font-semibold text-neutral-900">
              <Server className="h-4 w-4 text-sky-700" />
              Citi
            </div>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              Citi&apos;s Validator is online, but it hosts no Party with a role in this trade. It
              receives no transaction view merely because it joined the network.
            </p>
          </div>
        </div>

        <div className="border-t border-neutral-100 px-5 py-5 sm:px-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
                The Ethereum instinct
              </p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                A public-chain node normally receives and replays the same public transaction data
                as every other full node.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-sky-700">
                The Canton rule
              </p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                Transaction data is distributed on a need-to-know basis. An affected Validator gets
                only the{" "}
                <ConceptLink concept="transactionView">transaction view</ConceptLink> its hosted
                Party is entitled to through its signatory, observer, or relevant controller role;
                an unrelated Validator gets no view.
              </p>
            </div>
          </div>
          <p className="mt-4 rounded-xl bg-neutral-900 px-4 py-3 text-sm leading-relaxed text-white">
            In the exercise below, <strong>“can see” means readable plaintext business data</strong>,
            not merely encrypted network traffic or confirmation metadata.
          </p>
        </div>
      </section>

      <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="mb-5">
          <p className="text-sm font-semibold uppercase tracking-wider text-sky-700">
            Now test the rule
          </p>
          <p className="mt-1 text-sm leading-relaxed text-neutral-600">
            Select an actor, make a prediction, and reveal the answer. Compare every answer with the
            need-to-know rule above.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(VISIBILITY_ACTORS) as VisibilityActor[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => selectActor(id)}
              className={
                selected === id
                  ? "rounded-xl border border-neutral-900 bg-neutral-900 px-3 py-2 text-sm font-semibold text-white"
                  : "rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm font-semibold text-neutral-600 hover:border-neutral-400"
              }
            >
              {VISIBILITY_ACTORS[id].label}
            </button>
          ))}
        </div>

        <div className="mt-5 rounded-xl border border-neutral-200 bg-neutral-50 p-5">
          <p className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Your prediction</p>
          <p className="mt-2 text-lg font-semibold text-neutral-900">
            What can {actor.label} read about the trade?
          </p>
          {!revealed ? (
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="mt-4 rounded-xl bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-neutral-800"
            >
              Reveal the answer
            </button>
          ) : (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <div className="flex items-center gap-2 font-semibold text-emerald-950">
                  {actor.nothing ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  Can see
                </div>
                <p className="mt-2 text-sm leading-relaxed text-emerald-950/80">{actor.sees}</p>
              </div>
              <div className="rounded-xl border border-rose-200 bg-rose-50 p-4">
                <div className="flex items-center gap-2 font-semibold text-rose-950">
                  <Lock className="h-4 w-4" />
                  Cannot see
                </div>
                <p className="mt-2 text-sm leading-relaxed text-rose-950/80">{actor.hidden}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <ConceptPrimer concepts={["stakeholder", "transactionView"]} />
      <DeepDive title="transaction trees, views, and blinding">
        <p>
          A multi-party transaction is a tree of actions. Canton decomposes the tree into encrypted{" "}
          <ConceptLink concept="transactionView">views</ConceptLink> for groups of entitled Parties.
          A Party receives the plaintext branches it is entitled to validate, while private sibling
          branches remain hidden.
        </p>
      </DeepDive>
      <KeyTakeaway>
        Affected Validators see entitled views. The Synchronizer coordinates encrypted traffic.
        Unrelated Validators receive no view.
      </KeyTakeaway>
      <VideoLauncherCard video={DAY1_VIDEOS.transactionTrees} />
      <SectionQuiz questions={STEP4_QUIZ} onAllCorrect={onSolved} />
    </div>
  );
}

const STEP5_QUIZ: QuizQuestion[] = [
  {
    id: "essential-5-auth",
    question: "A Transfer choice is controlled by the wrong Party. Which audit bucket is this?",
    options: [
      { id: "authorization", label: "Broken authorization." },
      { id: "gas", label: "Gas optimization." },
      { id: "sequencer", label: "Sequencer consensus failure." },
    ],
    correctId: "authorization",
    explanation:
      "Controllers define who may exercise a choice. A wrong Controller can grant unintended authority.",
  },
  {
    id: "essential-5-privacy",
    question: "A regulator is accidentally omitted as an Observer and cannot inspect a loan. Which bucket is this?",
    options: [
      { id: "visibility", label: "Visibility and disclosure design." },
      { id: "reentrancy", label: "EVM reentrancy." },
      { id: "traffic", label: "Canton Coin traffic pricing." },
    ],
    correctId: "visibility",
    explanation:
      "Observers are part of the privacy model. Missing or excessive Observers can block required access or leak data.",
  },
  {
    id: "essential-5-workflow",
    question: "A trade reaches a state from which no authorized Party can complete or cancel it. Which bucket is this?",
    options: [
      { id: "workflow", label: "Broken workflow state." },
      { id: "mempool", label: "Public mempool sandwiching." },
      { id: "opcode", label: "Opcode-level gas griefing." },
    ],
    correctId: "workflow",
    explanation:
      "A state with no safe authorized next action can strand assets or obligations.",
  },
];

export function Step5AuditorTakeaways({ onSolved }: { onSolved: () => void }) {
  return (
    <div className="space-y-8">
      <LessonHeader step={5} title="Think like a Canton auditor">
        Start with three questions: who can act, who can see, and can the workflow always reach a
        safe next state?
      </LessonHeader>

      <div className="grid gap-4">
        <div className="rounded-2xl border border-neutral-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <ShieldAlert className="h-5 w-5 text-rose-700" />
            <h2 className="text-lg font-bold text-neutral-900">Authorization</h2>
          </div>
          <p className="mt-3 text-base leading-relaxed text-neutral-600">
            Check whether the correct <ConceptLink concept="signatory" /> protects contract creation
            and lifecycle, and whether the correct <ConceptLink concept="controller" /> may exercise
            each <ConceptLink concept="choice" />.
          </p>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <Eye className="h-5 w-5 text-sky-700" />
            <h2 className="text-lg font-bold text-neutral-900">Visibility</h2>
          </div>
          <p className="mt-3 text-base leading-relaxed text-neutral-600">
            Check whether every required Party can see the contract and whether an unintended{" "}
            <ConceptLink concept="observer" /> receives confidential data.
          </p>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <Workflow className="h-5 w-5 text-violet-700" />
            <h2 className="text-lg font-bold text-neutral-900">Workflow state</h2>
          </div>
          <p className="mt-3 text-base leading-relaxed text-neutral-600">
            Trace proposal, acceptance, settlement, cancellation, timeout, and recovery paths. Look
            for assets or obligations that can become stuck because no authorized next action remains.
          </p>
        </div>
      </div>

      <ConceptPrimer concepts={["signatory", "controller", "observer", "choice"]} />

      <div className="space-y-3">
        <DeepDive title="hosting permissions and external signing">
          <p>
            Deployment reviews later examine which Validators host a Party and their permissions. An{" "}
            <ConceptLink concept="externalParty" /> can keep its authorizing key outside the Validator.
            This belongs in the topology and deployment-security lesson.
          </p>
        </DeepDive>
        <DeepDive title="multiple Synchronizers and contract reassignment">
          <p>
            A transaction uses contracts available on a shared Synchronizer.{" "}
            <ConceptLink concept="reassignment" /> moves a contract between Synchronizers when needed.
            Authorization, connectivity, and package availability make this an advanced audit topic.
          </p>
        </DeepDive>
        <DeepDive title="Global Synchronizer, Canton Coin, and traffic">
          <div className="space-y-4">
            <p>
              The Global Synchronizer uses{" "}
              <ConceptLink concept="cantonCoin">Canton Coin and traffic credits</ConceptLink>. This is
              useful operations knowledge, but not required to understand where Daml runs or who sees a
              private transaction.
            </p>
            <VideoLauncherCard video={DAY1_VIDEOS.cantonomics} />
          </div>
        </DeepDive>
        <DeepDive title="optional setup for Day 2">
          <div className="space-y-4">
            <p>
              Day 2 uses <ConceptLink concept="dpm" />, the current Canton development CLI. The old
              daml assistant command has been replaced. Installation is optional until Day 2.
            </p>
            <div className="overflow-x-auto rounded-xl border border-neutral-200 bg-neutral-950 p-4 text-sm text-neutral-100">
              <pre>
                {[
                  "# Requires JDK 17+",
                  "curl https://get.digitalasset.com/install/install.sh | sh",
                  "",
                  "# Verify the installation",
                  "dpm --version",
                ].join("\n")}
              </pre>
            </div>
            <VideoLauncherCard video={DAY1_VIDEOS.damlTemplates} />
          </div>
        </DeepDive>
      </div>

      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
        <div className="flex items-center gap-2 text-lg font-bold text-emerald-950">
          <CheckCircle2 className="h-5 w-5" />
          Day 1 finish line
        </div>
        <ul className="mt-4 space-y-2 text-base text-emerald-950/80">
          <li>Explain: Parties act, Validators execute, Synchronizers coordinate.</li>
          <li>Trace: prepare, order, check, commit.</li>
          <li>State what affected Validators, the Synchronizer, and unrelated Validators see.</li>
          <li>Name the first audit buckets: authorization, visibility, and workflow state.</li>
        </ul>
      </div>

      <SectionQuiz
        heading="Final Day 1 checkpoint"
        questions={STEP5_QUIZ}
        onAllCorrect={onSolved}
      />
    </div>
  );
}
