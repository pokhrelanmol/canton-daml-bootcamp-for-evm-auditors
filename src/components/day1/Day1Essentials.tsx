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
      { id: "hidden", label: "Every node receives the same encrypted trade and the banks share a decryption key off-chain." },
      { id: "need-to-know", label: "The network delivers transaction data only to nodes entitled to receive it." },
      { id: "central", label: "Each bank keeps a separate record and reconciles the trade off-chain." },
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
        Imagine Alice sells Bob a $100 million bond while Citi runs infrastructure on the same
        network. Alice and Bob need to settle the trade and keep its details private from Citi.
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
            <p className="font-semibold text-neutral-900">Alice</p>
            <p className="mt-1 text-sm text-neutral-500">Sends the bond</p>
          </div>
          <div className="text-center text-sm font-semibold text-neutral-500">
            {isCanton ? "Encrypted, private delivery" : "Public transaction"}
          </div>
          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-center">
            <p className="font-semibold text-neutral-900">Bob</p>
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

const STEP2_QUIZ: QuizQuestion[] = [
  {
    id: "essential-2-party",
    question: "The trade contract lists Bob as the buyer. What does “Bob” identify?",
    options: [
      { id: "validator", label: "The participant node that hosts Bob's Party." },
      { id: "sequencer", label: "The operator of the Synchronizer used for the trade." },
      { id: "party", label: "Bob's Party, the ledger identity named in the contract." },
    ],
    correctId: "party",
    explanation: "Buyer is Bob's role in this contract. Bob's Party is the ledger identity filling that role, and a participant node hosts that identity.",
  },
  {
    id: "essential-2-execution",
    question: "Alice's app submits the trade. Where does Canton first run its contract logic?",
    options: [
      { id: "validator", label: "The participant node hosting Alice's Party." },
      { id: "sequencer", label: "The Synchronizer, when it orders the message." },
      { id: "recipient", label: "Bob's participant node, when it receives the proposal." },
    ],
    correctId: "validator",
    explanation:
      "Alice's participant node interprets the command first. Bob's node can then check its view when the proposal arrives.",
  },
  {
    id: "essential-2-daml-lf",
    question: "What runs on Alice's participant node when she submits a Daml command?",
    options: [
      { id: "source", label: "The original Daml source from the application repository." },
      { id: "lf", label: "Daml-LF produced by compiling the Daml source." },
      { id: "evm", label: "Transaction data interpreted as EVM bytecode." },
    ],
    correctId: "lf",
    explanation:
      "You write Daml. Daml-LF is the smaller compiled representation used internally for execution and APIs.",
  },
];

function TradeArchitectureDiagram() {
  return (
    <figure className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-6">
      <figcaption className="mb-5 text-lg font-bold text-neutral-900">
        How Alice and Bob connect to Canton
      </figcaption>
      <div className="grid grid-cols-2 gap-3 text-center sm:gap-6">
        {[
          { name: "Alice", role: "Seller" },
          { name: "Bob", role: "Buyer" },
        ].map(({ name, role }) => (
          <div key={name} className="min-w-0">
            <div className="rounded-xl border border-sky-200 bg-sky-50 px-2 py-3 text-sky-950">
              <p className="text-sm">{name}’s Party</p>
              <p className="mt-1 font-semibold">{role}</p>
            </div>
            <p className="flex flex-col items-center text-sm text-neutral-600">
              <span aria-hidden="true" className="h-2 w-px bg-neutral-400" />
              Hosted by
              <span aria-hidden="true" className="h-2 w-px bg-neutral-400" />
            </p>
            <div className="rounded-xl border border-neutral-300 bg-neutral-50 px-2 py-3">
              <p className="font-semibold text-neutral-900">{name}’s participant node</p>
              <p className="mt-1 text-sm text-neutral-600">Contract execution and private state</p>
            </div>
            <p className="flex flex-col items-center text-sm text-neutral-600">
              <span aria-hidden="true" className="h-2 w-px bg-neutral-400" />
              Connects to
              <span aria-hidden="true" className="h-2 w-px bg-neutral-400" />
            </p>
          </div>
        ))}
      </div>
      <div className="rounded-xl border border-violet-200 bg-violet-50 p-3 text-violet-950 sm:p-4">
        <p className="text-center font-semibold">Shared Synchronizer</p>
        <div className="mt-3 grid grid-cols-2 gap-2 text-center sm:gap-4">
          <div className="rounded-lg bg-white px-2 py-3">
            <p className="font-semibold">Sequencer</p>
            <p className="mt-1 text-sm">Orders and delivers messages</p>
          </div>
          <div className="rounded-lg bg-white px-2 py-3">
            <p className="font-semibold">Mediator</p>
            <p className="mt-1 text-sm">Collects confirmations and issues a verdict</p>
          </div>
        </div>
      </div>
    </figure>
  );
}

export function Step2CoreCast({ onSolved }: { onSolved: () => void }) {
  return (
    <div className="space-y-8">
      <LessonHeader step={2} title="Who does what in a Canton trade?">
        Alice sells Bob the bond from Step 1. The trade contract names Alice as the seller and Bob
        as the buyer. In this example, each has a separate server, and both servers connect to the
        same Synchronizer.
      </LessonHeader>

      <TradeArchitectureDiagram />

      <dl className="divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-white px-5 sm:px-6">
        <div className="space-y-2 py-5">
          <dt className="text-lg font-semibold text-neutral-900">Party · Who does the contract name?</dt>
          <dd className="leading-relaxed text-neutral-700">
            A <ConceptLink concept="party" /> is a ledger identity. In this contract, Alice’s Party
            fills the seller role and Bob’s Party fills the buyer role. The same Party can have a
            different role in another contract. If you’re coming from Solidity, start with the
            identity you’d put in a <code>buyer</code> field. Daml uses a <code>Party</code> value for
            that identity.
          </dd>
        </div>
        <div className="space-y-2 py-5">
          <dt className="text-lg font-semibold text-neutral-900">Participant node · Where does the code run?</dt>
          <dd className="leading-relaxed text-neutral-700">
            Alice’s app sends a command to the <ConceptLink concept="participantNode">participant node</ConceptLink>{" "}
            that hosts her Party. It runs Daml and prepares the transaction. Bob’s node receives
            its own view. A node can host several Parties and keeps the ledger data they’re
            entitled to see. A Canton Network <ConceptLink concept="validator">Validator</ConceptLink>{" "}
            deployment includes a participant node and additional application services.
          </dd>
        </div>
        <div className="space-y-2 py-5">
          <dt className="text-lg font-semibold text-neutral-900">Synchronizer · How do the servers coordinate?</dt>
          <dd className="leading-relaxed text-neutral-700">
            Both participant nodes connect to the same <ConceptLink concept="synchronizer" /> for this
            trade. Its <ConceptLink concept="sequencer" /> orders and delivers encrypted messages.
            Its <ConceptLink concept="mediator" /> collects the required confirmations and issues the
            approve-or-reject verdict.
          </dd>
        </div>
      </dl>

      <div className="rounded-2xl border border-violet-200 bg-violet-50/60 p-5">
        <div className="flex items-center gap-2 text-base font-semibold text-violet-950">
          <Code2 className="h-5 w-5" />
          Daml versus Daml-LF
        </div>
        <p className="mt-3 text-base leading-relaxed text-violet-950/80">
          You write the contract in <ConceptLink concept="daml" />. The compiler produces{" "}
          <ConceptLink concept="damlLf" />, which Alice’s participant node executes when her app submits
          the command. Think Solidity source and compiled EVM bytecode.
        </p>
      </div>

      <VideoLauncherCard video={DAY1_VIDEOS.componentsOfCanton} />
      <DeepDive title="internal and externally signed Parties">
        <p>
          A Validator may submit on behalf of an internal Party. An{" "}
          <ConceptLink concept="externalParty" /> instead keeps its authorizing key outside the
          Validator and signs a prepared transaction itself. This matters in deployment reviews, but
          it is not required for the Day 1 transaction flow.
        </p>
      </DeepDive>
      <SectionQuiz questions={STEP2_QUIZ} onAllCorrect={onSolved} />
    </div>
  );
}

const TRANSACTION_PHASES = [
  {
    label: "Prepare",
    actor: "Alice's participant node",
    body: (
      <>
        Alice&apos;s app submits the transfer through the <ConceptLink concept="ledgerApi" />. Her
        participant node runs <ConceptLink concept="damlLf" /> and prepares two proposed changes:
        archive Alice’s holding and create a new holding for Bob.
      </>
    ),
  },
  {
    label: "Order",
    actor: "Sequencer",
    body: (
      <>
        Alice’s participant node sends encrypted views of the proposal. The{" "}
        <ConceptLink concept="sequencer" /> gives the messages a shared order and delivers them
        to the relevant nodes. The trade details stay encrypted.
      </>
    ),
  },
  {
    label: "Check",
    actor: "Confirming participants and Mediator",
    body: (
      <>
        Required confirming participants check their{" "}
        <ConceptLink concept="transactionView">views</ConceptLink>, including authorization and
        whether Alice’s holding can still be consumed. The{" "}
        <ConceptLink concept="mediator" /> uses the responses to issue a verdict. A node that only
        hosts an observer for the trade can receive a view without being required to confirm it.
      </>
    ),
  },
  {
    label: "Commit",
    actor: "Participating nodes",
    body: (
      <>
        In this walkthrough the Mediator approves the transfer. The old holding leaves the{" "}
        <ConceptLink concept="acs">Active Contract Set</ConceptLink>, and Bob’s new holding becomes
        active. Participating nodes record the effects relevant to their hosted Parties. A
        rejection leaves the proposed contract changes unapplied.
      </>
    ),
  },
];

const STEP3_QUIZ: QuizQuestion[] = [
  {
    id: "essential-3-sequencer",
    question: "Two requests try to consume the same holding. What does the Sequencer do?",
    options: [
      { id: "active", label: "Checks whether the holding is still active." },
      { id: "verdict", label: "Collects confirmations and issues a verdict." },
      { id: "order", label: "Gives the requests a consistent order and delivers them." },
    ],
    correctId: "order",
    explanation:
      "The Sequencer establishes a common order. Confirming participant nodes detect the conflict when they check the holding.",
  },
  {
    id: "essential-3-commit",
    question: "What happens to the holding contracts when the transfer commits?",
    options: [
      { id: "mutate", label: "Alice's original holding keeps its ID and its owner changes to Bob." },
      { id: "replace", label: "Alice's holding is archived and a new holding for Bob becomes active." },
      { id: "separate", label: "Both holdings stay active until Alice sends a separate archive request." },
    ],
    correctId: "replace",
    explanation:
      "The archive and create commit together. A Daml contract's fields stay fixed throughout its lifetime.",
  },
];

export function Step3TransactionStory({ onSolved }: { onSolved: () => void }) {
  const [phaseIndex, setPhaseIndex] = useState(0);
  const phase = TRANSACTION_PHASES[phaseIndex];
  const committed = phase.label === "Commit";

  return (
    <div className="space-y-8">
      <LessonHeader step={3} title="Follow one transaction in four beats">
        Follow the bond holding from Alice to Bob. This example traces the bond side of the
        trade and assumes the required Parties have authorized it.
      </LessonHeader>

      <section className="rounded-2xl border border-violet-200 bg-violet-50/60 p-5 sm:p-6">
        <p className="text-sm font-semibold uppercase tracking-wider text-violet-700">
          Before the transfer
        </p>
        <h2 className="mt-2 text-xl font-bold text-neutral-900">
          Alice holds the bond on contract #001
        </h2>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-neutral-700">
          <ConceptLink concept="immutability">A Daml contract’s fields are fixed</ConceptLink> once
          it is created. This transfer archives Alice’s holding and creates a holding for Bob
          with a fresh ID. Select each stage to see when those changes take effect.
        </p>
      </section>

      <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {TRANSACTION_PHASES.map((item, index) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setPhaseIndex(index)}
              aria-pressed={phaseIndex === index}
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
          <figure aria-live="polite">
            <figcaption className="mb-2 text-sm font-semibold text-neutral-600">
              Committed ledger state for this transfer
            </figcaption>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className={committed ? "rounded-xl bg-neutral-100 p-4" : "rounded-xl bg-emerald-50 p-4"}>
                <p className="font-semibold text-neutral-900">Alice’s holding · #001</p>
                <p className="mt-1 text-sm text-neutral-700">{committed ? "Archived" : "Active"}</p>
              </div>
              <div className={committed ? "rounded-xl bg-emerald-50 p-4" : "rounded-xl bg-neutral-100 p-4"}>
                <p className="font-semibold text-neutral-900">Bob’s holding</p>
                <p className="mt-1 text-sm text-neutral-700">{committed ? "Active · #002" : "Not yet created"}</p>
              </div>
            </div>
          </figure>
        </div>
      </div>

      <section className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6">
        <h2 className="text-xl font-bold text-neutral-900">Why the order matters</h2>
        <p className="mt-2 text-base leading-relaxed text-neutral-700">
          Imagine two transfer requests reference the same holding, #001. The Sequencer gives both
          requests a shared order. During <ConceptLink concept="consensus">confirmation</ConceptLink>,
          participant nodes check whether the holding is still active and whether another
          transaction has locked it. At most one request can commit and consume #001.
        </p>
      </section>

      <ConceptPrimer concepts={["consensus", "ledgerApi", "transactionView", "acs"]} />
      <DeepDive title="is Canton consensus BFT?">
        <div className="space-y-4">
          <p>
            Two different mechanisms are often called “consensus,” and mixing them causes confusion:
          </p>
          <ul className="space-y-3">
            <li>
              <strong className="text-neutral-900">Transaction confirmation</strong> uses responses
              from required confirming participants to reach one transaction verdict.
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
            <li><strong className="text-neutral-900">Check:</strong> required confirmations and the Mediator’s verdict.</li>
            <li><strong className="text-neutral-900">Commit:</strong> record approved effects or discard a rejection.</li>
          </ul>
          <p>
            Read the official{" "}
            <ConceptLink concept="transactionView">privacy and transaction-view guide</ConceptLink>{" "}
            when you want the technical decomposition.
          </p>
        </div>
      </DeepDive>
      <KeyTakeaway>Once the transfer commits, Alice’s holding is archived and Bob’s new holding is active.</KeyTakeaway>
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
    label: "Alice's participant node",
    sees: "The views Alice is entitled to see, including the transfer and the replacement holding it creates.",
    hidden: "Other views outside the actions and consequences visible to Alice.",
  },
  bob: {
    label: "Bob's participant node",
    sees: "The parts visible to Bob, including the creation of his new holding.",
    hidden: "Alice’s other holdings outside this trade.",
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
    label: "Citi's participant node",
    sees: "Nothing about this transaction because none of Citi's hosted Parties is entitled to a view.",
    hidden: "The payload, amount, private Parties, and contract data.",
    nothing: true,
  },
};

const STEP4_QUIZ: QuizQuestion[] = [
  {
    id: "essential-4-observer",
    question: "A regulator is added as an observer on the trade. What does that role give them?",
    options: [
      { id: "settle", label: "The right to exercise the trade's settlement choice." },
      { id: "approve", label: "A required approval when the trade contract is created." },
      { id: "see", label: "Visibility of the trade contract as a stakeholder." },
    ],
    correctId: "see",
    explanation:
      "Observers and signatories are contract stakeholders. Visibility and the authority to exercise a choice are separate.",
  },
  {
    id: "essential-4-sequencer",
    question: "Can the Sequencer read the $100 million trade amount?",
    options: [
      { id: "no", label: "No. It orders encrypted messages without reading the contract payload." },
      { id: "yes", label: "Yes. It reads the amount to choose which nodes receive the view." },
      { id: "request", label: "Yes. The Mediator includes the amount in its verdict." },
    ],
    correctId: "no",
    explanation:
      "The Sequencer needs routing and ordering information, but the application payload remains encrypted from it.",
  },
  {
    id: "essential-4-consequences",
    question: "Alice can see the transfer action that creates Bob's holding. What else can she learn?",
    options: [
      { id: "all-holdings", label: "The contents of every bond holding Bob owns." },
      { id: "creation", label: "The creation of Bob's holding as a consequence of the transfer." },
      { id: "verdict", label: "Only that the transfer was approved, with no details about its effects." },
    ],
    correctId: "creation",
    explanation:
      "A Party that sees an action can see the actions it causes, including the creation of a contract for someone else.",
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
        <h2 className="text-xl font-bold text-neutral-900">What is a contract stakeholder?</h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-neutral-700">
          A <ConceptLink concept="stakeholder">contract stakeholder</ConceptLink> is a Party named
          as a <ConceptLink concept="signatory">signatory</ConceptLink> or{" "}
          <ConceptLink concept="observer">observer</ConceptLink> on that contract. A Party can fill
          more than one role.
        </p>

        <table className="mt-4 w-full text-left text-sm leading-relaxed">
          <thead className="border-b border-neutral-200 text-neutral-900">
            <tr>
              <th scope="col" className="py-2 pr-3">Role</th>
              <th scope="col" className="py-2">What it grants or requires</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200 text-neutral-700">
            <tr>
              <th scope="row" className="py-2.5 pr-3 font-semibold"><ConceptLink concept="signatory" /></th>
              <td className="py-2.5">Sees the contract. Its authority is required to create it.</td>
            </tr>
            <tr>
              <th scope="row" className="py-2.5 pr-3 font-semibold"><ConceptLink concept="observer" /></th>
              <td className="py-2.5">Sees the contract. Authority to act comes from a separate role.</td>
            </tr>
            <tr>
              <th scope="row" className="py-2.5 pr-3 font-semibold"><ConceptLink concept="controller" /></th>
              <td className="py-2.5">Authorizes a specific choice. Stakeholder status comes from being a signatory or observer.</td>
            </tr>
          </tbody>
        </table>

        <p className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-950">
          <strong>Follow the effects.</strong> When Alice sees the transfer action, she can also
          see that it creates Bob’s replacement holding. Audit who can see the action and{" "}
          <ConceptLink concept="actionConsequences">what the action reveals</ConceptLink>.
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
            Assume Alice and Bob are both signatories on the trade contract. Citi is connected
            to the same network. The actions and their consequences in this trade are visible to
            Alice and Bob’s Parties.
          </p>
        </div>

        <div className="grid gap-4 p-5 sm:grid-cols-3 sm:p-6">
          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4">
            <div className="flex items-center gap-2 font-semibold text-neutral-900">
              <Users className="h-4 w-4 text-sky-700" />
              Alice and Bob
            </div>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              Their Parties are signatories. Their participant nodes receive the views those
              Parties are entitled to see.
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
              Citi&apos;s node hosts no Party entitled to see this trade, so it receives no view.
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
                The network delivers a{" "}
                <ConceptLink concept="transactionView">transaction view</ConceptLink> to nodes
                whose hosted Parties are entitled to see those actions or their consequences.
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
          A Party receives the plaintext branches it is entitled to see, while private sibling
          branches remain hidden.
        </p>
      </DeepDive>
      <KeyTakeaway>
        Check who sees each action and the changes it causes. The Synchronizer coordinates the
        trade using encrypted messages and confirmation data.
      </KeyTakeaway>
      <VideoLauncherCard video={DAY1_VIDEOS.transactionTrees} />
      <SectionQuiz questions={STEP4_QUIZ} onAllCorrect={onSolved} />
    </div>
  );
}

const STEP5_QUIZ: QuizQuestion[] = [
  {
    id: "essential-5-auth",
    question: "Bob can read Alice’s holding and unexpectedly transfer it before they agree. What do you check first?",
    options: [
      { id: "visibility", label: "Which Parties receive the holding as observers." },
      { id: "authorization", label: "Who has authority to exercise the Transfer choice." },
      { id: "accounting", label: "Whether the transfer preserves the bond quantity." },
    ],
    correctId: "authorization",
    explanation:
      "Controllers define who may exercise a choice. A wrong Controller can grant unintended authority.",
  },
  {
    id: "essential-5-privacy",
    question: "A regulator should be able to read the terms of a loan. Which role fits that requirement?",
    options: [
      { id: "controller", label: "Controller of the loan’s repayment choice." },
      { id: "signatory", label: "Signatory whose authority is required to create the loan." },
      { id: "observer", label: "Observer on the loan contract." },
    ],
    correctId: "observer",
    explanation:
      "Observers are part of the privacy model. Missing or excessive Observers can block required access or leak data.",
  },
  {
    id: "essential-5-workflow",
    question: "A trade reaches a state from which no authorized Party can complete or cancel it. Which bucket is this?",
    options: [
      { id: "workflow", label: "Workflow state, because there is no safe path forward." },
      { id: "visibility", label: "Visibility, because each Party needs a broader transaction view." },
      { id: "ordering", label: "Ordering, because the trade needs a different Sequencer." },
    ],
    correctId: "workflow",
    explanation:
      "A state with no safe authorized next action can strand assets or obligations.",
  },
  {
    id: "essential-5-conservation",
    question: "An authorized transfer archives one holding and creates two active holdings, each for the original quantity. What failed?",
    options: [
      { id: "authorization", label: "The authorization rule for who may request a transfer." },
      { id: "conservation", label: "The business rule that a transfer preserves the quantity held." },
      { id: "ordering", label: "The Sequencer rule for keeping concurrent requests in order." },
    ],
    correctId: "conservation",
    explanation:
      "Both outputs came from one transaction. The app must enforce conservation when it creates replacement holdings.",
  },
];

export function Step5AuditorTakeaways({ onSolved }: { onSolved: () => void }) {
  return (
    <div className="space-y-8">
      <LessonHeader step={5} title="Think like a Canton auditor">
        Review who can act, who can see, whether the workflow can finish safely, and whether the
        assets still add up.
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
            <ConceptLink concept="observer" /> receives confidential data. Include the contracts
            each visible action creates or archives.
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

        <div className="rounded-2xl border border-neutral-200 bg-white p-5">
          <h2 className="text-lg font-bold text-neutral-900">Business invariants</h2>
          <p className="mt-3 text-base leading-relaxed text-neutral-600">
            Check the rules that must hold after every successful action. In the bond example,
            the replacement holding should represent the same quantity as the archived holding.
            The contract logic has to enforce that rule.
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
          <li>Explain how Parties, participant nodes, and Synchronizers fit together.</li>
          <li>Trace: prepare, order, check, commit.</li>
          <li>Explain what the participant nodes, Sequencer, and Mediator can see.</li>
          <li>Check authorization, visibility, workflow state, and business invariants.</li>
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
