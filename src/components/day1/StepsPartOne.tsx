"use client";

import { useState } from "react";
import { ArrowRight, Eye, EyeOff, Lock } from "lucide-react";
import {
  DAY1_VIDEOS,
  LIFECYCLE_STAGES,
  AuditorLens,
  VERIFICATION_NOTES,
} from "@/data/day1";
import { STEP_QUIZZES } from "@/data/day1Quizzes";
import { VideoLauncherCard } from "@/components/VideoLauncherCard";
import { VerificationBadge } from "@/components/VerificationBadge";
import { SectionQuiz } from "@/components/SectionQuiz";

/* -------------------------------------------------------------------------- */
/* STEP 1: Why Canton Exists                                                  */
/* -------------------------------------------------------------------------- */
export function Step1WhyCanton({ onSolved }: { onSolved?: () => void }) {
  const [network, setNetwork] = useState<"evm" | "canton">("evm");

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">
          Step 1 of 10
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
          Why Canton exists
        </h1>
        <p className="text-base leading-relaxed text-neutral-600">
          On Ethereum, every validator sees every transfer. Suppose{" "}
          <strong className="text-neutral-900">Goldman Sachs</strong> sends{" "}
          <strong className="text-neutral-900">$100M</strong> to{" "}
          <strong className="text-neutral-900">JPMorgan</strong> while{" "}
          <strong className="text-neutral-900">Citi</strong> runs a node on the same network.
        </p>
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs space-y-6">
        <div className="flex items-center justify-between gap-4">
          <span className="text-xs font-medium text-neutral-500">
            Compare both networks:
          </span>
          <div className="inline-flex rounded-lg bg-neutral-100 p-1">
            <button
              type="button"
              onClick={() => setNetwork("evm")}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                network === "evm"
                  ? "bg-white text-neutral-900 shadow-xs"
                  : "text-neutral-500 hover:text-neutral-800"
              }`}
            >
              Ethereum
            </button>
            <button
              type="button"
              onClick={() => setNetwork("canton")}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                network === "canton"
                  ? "bg-white text-neutral-900 shadow-xs"
                  : "text-neutral-500 hover:text-neutral-800"
              }`}
            >
              Canton
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 items-center">
            <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-center">
              <p className="text-sm font-semibold text-neutral-900">Goldman</p>
              <p className="mt-1 text-xs text-neutral-500">Sends $100M</p>
            </div>

            <div className="flex flex-col items-center justify-center text-center py-1">
              <div
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                  network === "evm"
                    ? "bg-amber-50 text-amber-800 border border-amber-200"
                    : "bg-sky-50 text-sky-800 border border-sky-200"
                }`}
              >
                {network === "evm" ? (
                  <>
                    <Eye className="h-3.5 w-3.5" /> Public tx
                  </>
                ) : (
                  <>
                    <Lock className="h-3.5 w-3.5" /> Encrypted view
                  </>
                )}
              </div>
              <ArrowRight className="mt-1.5 h-4 w-4 text-neutral-400 rotate-90 sm:rotate-0" />
            </div>

            <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-center">
              <p className="text-sm font-semibold text-neutral-900">JPMorgan</p>
              <p className="mt-1 text-xs text-neutral-500">Receives $100M</p>
            </div>
          </div>

          <div
            className={`flex items-center justify-between gap-4 rounded-xl border p-4 transition-colors ${
              network === "evm"
                ? "border-rose-200 bg-rose-50/70"
                : "border-emerald-200 bg-emerald-50/70"
            }`}
          >
            <div className="flex items-center gap-3">
              {network === "evm" ? (
                <Eye className="h-5 w-5 shrink-0 text-rose-600" />
              ) : (
                <EyeOff className="h-5 w-5 shrink-0 text-emerald-700" />
              )}
              <div>
                <p className="text-sm font-semibold text-neutral-900">
                  Citi (unrelated node on the same network)
                </p>
                <p className="text-xs text-neutral-600">
                  {network === "evm"
                    ? "Reads the $100M transfer in plaintext on any block explorer. Regulated banks cannot expose client trades like this."
                    : "Receives zero packets and has no record that a trade took place."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3 text-base leading-relaxed text-neutral-600">
        <p>
          Institutions such as Goldman Sachs (DAP), Broadridge ($1T+ monthly repo volume on DLR),
          DTCC, and HKMA use Canton because they know their counterparties legally and must keep
          trade data private from everyone else.
        </p>
        <p>
          For an auditor, the bug classes shift accordingly. Canton applications are multi-party
          financial workflows with formal state machines, so most critical findings involve broken
          authorization, unintended data disclosure, or stuck workflow states.
        </p>
      </div>

      <VideoLauncherCard video={DAY1_VIDEOS.ledgerModel} />

      <SectionQuiz questions={STEP_QUIZZES.step1} onAllCorrect={onSolved} />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* STEP 2: Where Smart Contracts Actually Run                                 */
/* -------------------------------------------------------------------------- */
export function Step2WhereVmLives({ onSolved }: { onSolved: () => void }) {
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">
          Step 2 of 10
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
          Validators never run smart contracts
        </h1>
        <p className="text-base leading-relaxed text-neutral-600">
          On Ethereum, every validator executes the EVM and updates one shared state. On Canton,
          ordering nodes never execute Daml. Only the banks involved in a transaction run the
          Daml-LF engine on their own servers.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-neutral-200 bg-white p-5 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
            Ethereum
          </p>
          <p className="text-base font-semibold text-neutral-900">
            Shared VM on every validator
          </p>
          <ul className="space-y-2 text-sm text-neutral-600">
            <li>Validators read plaintext calldata.</li>
            <li>Validators execute Solidity opcodes.</li>
            <li>Every full node keeps the same global state.</li>
          </ul>
        </div>

        <div className="rounded-2xl border-2 border-neutral-900 bg-white p-5 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">
            Canton
          </p>
          <p className="text-base font-semibold text-neutral-900">
            Local VM on each bank&apos;s node
          </p>
          <ul className="space-y-2 text-sm text-neutral-600">
            <li>Only Alice&apos;s and Bob&apos;s servers run Daml.</li>
            <li>Network nodes order encrypted envelopes without opening them.</li>
            <li>Failed local assertions abort before touching the Sequencer.</li>
          </ul>
        </div>
      </div>

      <SectionQuiz questions={STEP_QUIZZES.step2} onAllCorrect={onSolved} />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* STEP 4: Trace a $100 Transfer (7-Stage Lifecycle)                          */
/* -------------------------------------------------------------------------- */
const LENSES: { id: AuditorLens; label: string }[] = [
  { id: "alice", label: "Alice" },
  { id: "bob", label: "Bob" },
  { id: "sequencer", label: "Sequencer" },
  { id: "mediator", label: "Mediator" },
  { id: "carol", label: "Citi (unrelated)" },
];

export function Step4TxWalkthrough({ onComplete }: { onComplete: () => void }) {
  const [stageIdx, setStageIdx] = useState(0);
  const [lens, setLens] = useState<AuditorLens>("sequencer");

  const stage = LIFECYCLE_STAGES[stageIdx];
  const lensView = stage.lensViews[lens];

  const move = (next: number) => {
    setStageIdx(next);
  };

  const badgeStyle =
    lensView.status === "plaintext"
      ? "bg-emerald-50 text-emerald-800 border-emerald-200"
      : lensView.status === "ciphertext"
      ? "bg-amber-50 text-amber-800 border-amber-200"
      : lensView.status === "hash-only"
      ? "bg-sky-50 text-sky-800 border-sky-200"
      : "bg-neutral-100 text-neutral-600 border-neutral-200";

  const badgeText =
    lensView.status === "plaintext"
      ? "Sees plaintext"
      : lensView.status === "ciphertext"
      ? "Encrypted bytes only"
      : lensView.status === "hash-only"
      ? "Hashes & votes only"
      : "Sees nothing";

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">
          Step 4 of 10
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
          Trace a $100 transfer across all 7 stages
        </h1>
        <p className="text-base leading-relaxed text-neutral-600">
          Step from Stage 0 to Stage 6 below. Switch the viewer tabs to inspect what each party and
          infrastructure node can read. Notice that every message between participants and the
          Mediator still routes through the Sequencer for a BFT timestamp.
        </p>
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs space-y-6">
        <div className="flex items-center justify-between gap-1">
          {LIFECYCLE_STAGES.map((s) => {
            const active = s.stage === stageIdx;
            return (
              <button
                key={s.stage}
                type="button"
                onClick={() => move(s.stage)}
                className={`flex-1 rounded-lg py-2 text-center text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-neutral-900 text-white"
                    : s.stage < stageIdx
                    ? "bg-neutral-100 text-neutral-800 hover:bg-neutral-200"
                    : "bg-neutral-50 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
                }`}
              >
                <span className="block">{s.stage}</span>
                <span className="hidden text-[10px] font-normal opacity-80 sm:block truncate px-1">
                  {s.shortName}
                </span>
              </button>
            );
          })}
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-neutral-900">{stage.name}</h2>
            <span className="text-xs font-medium text-neutral-500">{stage.actor}</span>
          </div>
          <p className="text-sm leading-relaxed text-neutral-700">{stage.summary}</p>
          <p className="text-xs leading-relaxed text-neutral-500">
            <strong className="text-neutral-700">vs. Ethereum: </strong>
            {stage.evmComparison}
          </p>
        </div>

        <div className="rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-neutral-700">
              Inspect as:
            </span>
            <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badgeStyle}`}>
              {badgeText}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {LENSES.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setLens(l.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  lens === l.id
                    ? "bg-neutral-900 text-white"
                    : "bg-white text-neutral-600 border border-neutral-200 hover:text-neutral-900"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          <div className="rounded-lg border border-neutral-200 bg-white p-3.5">
            <p className="text-xs font-semibold text-neutral-800">{lensView.headline}</p>
            <pre className="mt-1.5 overflow-x-auto font-mono text-xs leading-relaxed text-neutral-600">
              {lensView.payload}
            </pre>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-neutral-100 pt-4">
          <button
            type="button"
            onClick={() => move(Math.max(0, stageIdx - 1))}
            disabled={stageIdx === 0}
            className="text-xs font-semibold text-neutral-500 hover:text-neutral-900 disabled:opacity-30 cursor-pointer"
          >
            ← Previous stage
          </button>
          <span className="text-xs text-neutral-400">
            {stage.stage === 6
              ? "Reject returns INCONSISTENT, CONTENTION, or TIMEOUT."
              : `Stage ${stageIdx} of 6`}
          </span>
          <button
            type="button"
            onClick={() => move(Math.min(LIFECYCLE_STAGES.length - 1, stageIdx + 1))}
            disabled={stageIdx === LIFECYCLE_STAGES.length - 1}
            className="rounded-lg bg-neutral-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-neutral-800 disabled:opacity-30 cursor-pointer"
          >
            Next stage →
          </button>
        </div>
      </div>

      <VideoLauncherCard video={DAY1_VIDEOS.transactionTrees} />

      <VerificationBadge
        notes={[VERIFICATION_NOTES[3]]}
        title="Canton 3.x spec check: local ACS locking & Sequencer routing"
      />

      <SectionQuiz questions={STEP_QUIZZES.step4} onAllCorrect={onComplete} />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* STEP 5: Participant Custody, Hosting Permissions & External Parties        */
/* -------------------------------------------------------------------------- */
export function Step5CustodialPermissions({ onSolved }: { onSolved: () => void }) {
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">
          Step 5 of 10
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
          Participant custody, permissions, and External Parties
        </h1>
        <p className="text-base leading-relaxed text-neutral-600">
          In Canton, topology transactions map each Party to one or more Participant nodes with a
          specific permission tier. For traditional internal parties, the Participant node holds
          the signing keys and acts as custodian.
        </p>
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-white divide-y divide-neutral-100 overflow-hidden shadow-xs">
        <div className="p-4 sm:p-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-neutral-900">1. Observation</p>
            <p className="mt-0.5 text-sm text-neutral-600">
              Read-only replica. Receives contracts and updates, with no ability to submit or sign
              approvals. Used for compliance mirrors, scaling reads, or quarantining a node.
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-600">
            Read only
          </span>
        </div>

        <div className="p-4 sm:p-5 flex items-start justify-between gap-4 bg-amber-50/40">
          <div>
            <p className="text-sm font-bold text-neutral-900">2. Confirmation</p>
            <p className="mt-0.5 text-sm text-neutral-600">
              Includes Observation, plus the right to validate transactions and sign Stage 4 commit
              approvals. Multi-hosted parties also set a confirmation threshold across their
              confirming nodes.
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
            Signs commits
          </span>
        </div>

        <div className="p-4 sm:p-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-neutral-900">3. Submission</p>
            <p className="mt-0.5 text-sm text-neutral-600">
              Full hosting rights. Allows the node to accept client commands over the Ledger API and
              initiate transactions, as well as sign commits.
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-semibold text-rose-800">
            Full rights
          </span>
        </div>
      </div>

      {/* Official Canton 3.x Addition: External Parties & Interactive Submission API */}
      <div className="rounded-2xl border border-sky-200 bg-sky-50/60 p-5 space-y-2 text-sm leading-relaxed text-sky-950">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-800">
          Canton 3.x Doc Update: External Parties
        </p>
        <p>
          Traditional <strong>internal parties</strong> keep signing keys on the Participant node
          (with a practical cap around ~200 internal parties per node). Starting in Canton 3.x
          (enabled by default from 3.3+), <strong>External Parties</strong> use the{" "}
          <strong>Interactive Submission API</strong>: the Participant prepares the transaction
          hash, an external HSM, MPC cluster, or wallet signs it outside the node, and the signed
          payload is sent back for execution.
        </p>
        <p className="text-xs text-sky-900/80">
          Audit implication: always check whether the app uses internal participant-hosted parties
          or externally signed parties before assessing participant compromise risk.
        </p>
      </div>

      <VerificationBadge
        notes={[VERIFICATION_NOTES[1], VERIFICATION_NOTES[2]]}
        title="Verified against Canton 3.x Topology & External Parties docs"
      />

      <SectionQuiz
        heading="Check your understanding (includes Exercise 9.4)"
        questions={STEP_QUIZZES.step5}
        onAllCorrect={onSolved}
      />
    </div>
  );
}
