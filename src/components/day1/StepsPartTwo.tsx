"use client";

import { useMemo, useState } from "react";
import {
  Check,
  X,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Copy,
} from "lucide-react";
import {
  TRUST_ACTORS,
  EVM_TO_CANTON_MAP,
  DAY1_VIDEOS,
  BOSS_SCENARIOS,
  VERIFICATION_NOTES,
} from "@/data/day1";
import { STEP_QUIZZES } from "@/data/day1Quizzes";
import { VideoLauncherCard } from "@/components/VideoLauncherCard";
import { VerificationBadge } from "@/components/VerificationBadge";
import { SectionQuiz } from "@/components/SectionQuiz";

/* -------------------------------------------------------------------------- */
/* STEP 6: Trust Model                                                        */
/* -------------------------------------------------------------------------- */
export function Step6TrustModel({ onSolved }: { onSolved?: () => void }) {
  const [selectedId, setSelectedId] = useState(TRUST_ACTORS[0].id);
  const actor = TRUST_ACTORS.find((a) => a.id === selectedId) ?? TRUST_ACTORS[0];

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">
          Step 6 of 10
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
          Trust boundaries and blast radius
        </h1>
        <p className="text-base leading-relaxed text-neutral-600">
          Select any actor below to see what happens if it turns malicious and whether that risk
          falls inside an application audit, a deployment review, or Canton&apos;s BFT layer.
        </p>
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs space-y-6">
        <div className="flex flex-wrap gap-2">
          {TRUST_ACTORS.map((item) => {
            const active = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-neutral-900 text-white"
                    : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>

        <div className="space-y-4 border-t border-neutral-100 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-neutral-900">{actor.name}</h2>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                actor.category === "App Audit Scope"
                  ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                  : actor.category === "Deployment Scope"
                  ? "bg-amber-50 text-amber-800 border border-amber-200"
                  : "bg-neutral-100 text-neutral-600 border border-neutral-200"
              }`}
            >
              {actor.category}
            </span>
          </div>

          <div className="space-y-3 text-sm leading-relaxed">
            <p className="text-neutral-700">
              <strong className="text-neutral-900">If compromised: </strong>
              {actor.ifByzantine}
            </p>
            <p className="text-neutral-600">
              <strong className="text-neutral-900">Detection: </strong>
              {actor.detectionMechanism}
            </p>
            <p className="rounded-xl bg-neutral-50 border border-neutral-200 p-3.5 text-neutral-700">
              <strong className="text-neutral-900">Ethereum parallel: </strong>
              {actor.evmEquivalent}
            </p>
          </div>
        </div>
      </div>

      <p className="text-sm leading-relaxed text-neutral-500">
        Typical Daml audits center on the contract templates (signatories, controllers, observers)
        and the topology state. Protocol BFT guarantees sit out of scope unless deployment config is
        explicitly included.
      </p>

      <SectionQuiz questions={STEP_QUIZZES.step6} onAllCorrect={onSolved} />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* STEP 7: Finality, ACS Commitments & Reassignment                           */
/* -------------------------------------------------------------------------- */
export function Step7FinalityAndTransfers({ onSolved }: { onSolved?: () => void }) {
  const [tab, setTab] = useState<"finality" | "acs" | "moves">("finality");

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">
          Step 7 of 10
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
          Finality, ACS commitments, and moving contracts
        </h1>
        <p className="text-base leading-relaxed text-neutral-600">
          Three protocol properties affect how you review state transitions and deployment configs.
        </p>
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs space-y-6">
        <div className="inline-flex flex-wrap rounded-lg bg-neutral-100 p-1 gap-1">
          {[
            { id: "finality", label: "1. Finality" },
            { id: "acs", label: "2. ACS Commitments" },
            { id: "moves", label: "3. Reassignment" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as "finality" | "acs" | "moves")}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                tab === t.id
                  ? "bg-white text-neutral-900 shadow-xs"
                  : "text-neutral-500 hover:text-neutral-800"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === "finality" && (
          <div className="space-y-3 text-sm leading-relaxed text-neutral-700">
            <h2 className="text-base font-bold text-neutral-900">
              Deterministic finality with zero reorgs
            </h2>
            <p>
              Once the Mediator signs{" "}
              <code className="rounded bg-neutral-100 px-1 py-0.5 text-xs">Approve</code> and the
              Sequencer orders that verdict, the transaction is permanent.
            </p>
            <p>
              Probabilistic reorg attacks do not exist on Canton. Because state never rolls back,
              correcting an operational error requires an explicit compensating Daml transaction
              that archives the old contract and creates a replacement.
            </p>
          </div>
        )}

        {tab === "acs" && (
          <div className="space-y-3 text-sm leading-relaxed text-neutral-700">
            <h2 className="text-base font-bold text-neutral-900">
              Verifying private databases match
            </h2>
            <p>
              Without a global state root, participants periodically exchange cryptographic hashes
              (<strong className="text-neutral-900">ACS Commitments</strong>) covering the slice of
              active contracts they share with each counterparty.
            </p>
            <p className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-amber-950">
              <strong>Config parameter to check:</strong> The commitment interval defaults to a few
              minutes. Setting it to hours widens the window where a corrupted Postgres database or
              a misbehaving Mediator stays undetected.
            </p>
          </div>
        )}

        {tab === "moves" && (
          <div className="space-y-4 text-sm leading-relaxed text-neutral-700">
            <h2 className="text-base font-bold text-neutral-900">
              Cross-synchronizer reassignment
            </h2>
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div className="flex-1 w-full rounded-xl border border-neutral-200 bg-neutral-50 p-3.5">
                <p className="text-xs font-bold text-neutral-900">1. Unassign (Source)</p>
                <p className="mt-1 text-xs text-neutral-600">
                  Deactivates the contract on Synchronizer A and produces a cryptographic proof tied
                  to a transfer ID and timeout.
                </p>
              </div>
              <ArrowRight className="h-4 w-4 text-neutral-400 rotate-90 sm:rotate-0 shrink-0" />
              <div className="flex-1 w-full rounded-xl border border-neutral-200 bg-neutral-50 p-3.5">
                <p className="text-xs font-bold text-neutral-900">2. Assign (Target)</p>
                <p className="mt-1 text-xs text-neutral-600">
                  Synchronizer B verifies the proof and activates the contract. Contracts cannot be
                  duplicated or lost by the protocol.
                </p>
              </div>
            </div>
            <p className="rounded-xl border border-rose-200 bg-rose-50/70 p-3.5 text-rose-950 text-xs">
              <strong>Common bug class:</strong> Audit which party can authorize reassignment onto a
              target synchronizer. Loose reassignment authority can strand contracts on an
              incompatible or untrusted synchronizer.
            </p>
          </div>
        )}
      </div>

      <VerificationBadge
        notes={[VERIFICATION_NOTES[0]]}
        title="Canton 3.x docs check: shared-synchronizer atomicity vs. reassignment"
      />

      <SectionQuiz questions={STEP_QUIZZES.step7} onAllCorrect={onSolved} />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* STEP 8: Global Synchronizer, Canton Coin & Splice                          */
/* -------------------------------------------------------------------------- */
export function Step8GlobalSynchronizer({ onSolved }: { onSolved?: () => void }) {
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">
          Step 8 of 10
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
          Global Synchronizer, Canton Coin, and Splice
        </h1>
        <p className="text-base leading-relaxed text-neutral-600">
          Institutions can run private synchronizers for closed workflows, or connect to the{" "}
          <strong className="text-neutral-900">Global Synchronizer</strong> to settle atomically
          with other apps. A rotating BFT committee of{" "}
          <strong className="text-neutral-900">Super Validators</strong> operates it with a 2/3
          supermajority threshold.
        </p>
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-white divide-y divide-neutral-100 shadow-xs">
        <div className="p-5">
          <p className="text-sm font-bold text-neutral-900">
            Burn-and-Mint traffic economics in Canton Coin (CC)
          </p>
          <p className="mt-1 text-sm leading-relaxed text-neutral-600">
            Running Daml-LF locally on your Participant server is free. On the Global Synchronizer,
            participants get a free base rate of traffic within rolling windows. Extra traffic
            purchased in Canton Coin (modeled by the{" "}
            <code className="rounded bg-neutral-100 px-1 text-xs">Amulet</code> template) is{" "}
            <strong className="text-neutral-900">burned</strong>, while fresh CC is minted in
            ~10-minute rounds and distributed dynamically to Super Validators, validators, and app
            providers based on network utility.
          </p>
        </div>

        <div className="p-5">
          <p className="text-sm font-bold text-neutral-900">
            Splice: on-ledger Daml governance
          </p>
          <p className="mt-1 text-sm leading-relaxed text-neutral-600">
            Super Validator onboarding, traffic pricing, and Canton Coin issuance live as
            open-source Daml contracts in{" "}
            <a
              href="https://github.com/hyperledger-labs/splice"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 font-medium text-sky-700 hover:underline"
            >
              hyperledger-labs/splice <ExternalLink className="h-3 w-3" />
            </a>{" "}
            (Apache-2.0). A vulnerability in Splice governance affects the entire Global
            Synchronizer.
          </p>
        </div>
      </div>

      <VideoLauncherCard video={DAY1_VIDEOS.cantonomics} />

      <VerificationBadge
        notes={[VERIFICATION_NOTES[4]]}
        title="Verified against docs.sync.global: Burn-and-Mint Economics (BME)"
      />

      <SectionQuiz questions={STEP_QUIZZES.step8} onAllCorrect={onSolved} />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* STEP 9: Practice - EVM to Canton Match (Exercise 9.3)                      */
/* -------------------------------------------------------------------------- */
const RIGHT_ORDER = [
  "mempool",
  "reorg",
  "validator-exec",
  "eip1559",
  "private-key",
  "gas",
  "eoa-contract",
  "finality",
];

export function Step9EvmTranslator({
  matchedPairs,
  onRecordMatch,
  onComplete,
}: {
  matchedPairs: string[];
  onRecordMatch: (id: string) => void;
  onComplete: () => void;
}) {
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [wrongId, setWrongId] = useState<string | null>(null);
  const [lastTip, setLastTip] = useState<string | null>(null);
  const [showFullTable, setShowFullTable] = useState(false);

  const items = useMemo(() => EVM_TO_CANTON_MAP.filter((m) => m.inExercise93), []);
  const rightItems = useMemo(
    () => RIGHT_ORDER.map((id) => items.find((i) => i.id === id)!).filter(Boolean),
    [items]
  );

  const handleMatch = (rightId: string) => {
    if (!selectedLeft || matchedPairs.includes(rightId)) return;
    if (selectedLeft === rightId) {
      onRecordMatch(rightId);
      const found = items.find((i) => i.id === rightId);
      if (found) setLastTip(`${found.evm} -> ${found.canton}. ${found.difference}`);
      setSelectedLeft(null);
      setWrongId(null);
      if (matchedPairs.length + 1 >= items.length) onComplete();
    } else {
      setWrongId(rightId);
      setTimeout(() => setWrongId(null), 550);
    }
  };

  const count = items.filter((i) => matchedPairs.includes(i.id)).length;

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">
          Step 9 of 10 · Exercise 9.3
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
          Match EVM concepts to Canton equivalents
        </h1>
        <p className="text-base leading-relaxed text-neutral-600">
          Pick an EVM item on the left, then select its architectural match on the right ({count} /{" "}
          {items.length} matched).
        </p>
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 shadow-xs space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
              Ethereum / EVM
            </p>
            {items.map((item) => {
              const matched = matchedPairs.includes(item.id);
              const selected = selectedLeft === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={matched}
                  onClick={() => setSelectedLeft(item.id)}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs leading-snug transition-all ${
                    matched
                      ? "border-emerald-200 bg-emerald-50/70 text-emerald-800 cursor-default"
                      : selected
                      ? "border-neutral-900 bg-neutral-900 font-semibold text-white cursor-pointer"
                      : "border-neutral-200 bg-neutral-50/60 text-neutral-800 hover:border-neutral-400 cursor-pointer"
                  }`}
                >
                  <span>{item.evm}</span>
                  {matched && <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600" />}
                </button>
              );
            })}
          </div>

          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
              Canton Equivalent
            </p>
            {rightItems.map((item) => {
              const matched = matchedPairs.includes(item.id);
              const wrong = wrongId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={matched}
                  onClick={() => handleMatch(item.id)}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs leading-snug transition-all ${
                    matched
                      ? "border-emerald-200 bg-emerald-50/70 text-emerald-800 cursor-default"
                      : wrong
                      ? "border-rose-400 bg-rose-50 text-rose-800 cursor-pointer"
                      : selectedLeft
                      ? "border-sky-300 bg-sky-50/40 text-neutral-900 hover:bg-sky-50 cursor-pointer"
                      : "border-neutral-200 bg-white text-neutral-600 cursor-pointer"
                  }`}
                >
                  <span>{item.canton}</span>
                  {matched ? (
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  ) : wrong ? (
                    <X className="h-3.5 w-3.5 shrink-0 text-rose-500" />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        {lastTip && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs leading-relaxed text-emerald-950">
            {lastTip}
          </div>
        )}
      </div>

      <div className="rounded-xl border border-neutral-200 bg-white">
        <button
          type="button"
          onClick={() => setShowFullTable((v) => !v)}
          className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-semibold text-neutral-700 hover:text-neutral-900 cursor-pointer"
        >
          <span>Full 14-row EVM to Canton reference table</span>
          {showFullTable ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {showFullTable && (
          <div className="border-t border-neutral-100 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-neutral-50 text-neutral-500">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">EVM</th>
                  <th className="px-4 py-2.5 font-semibold">Canton / Daml</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {EVM_TO_CANTON_MAP.map((row) => (
                  <tr key={row.id}>
                    <td className="px-4 py-2.5 text-neutral-600">{row.evm}</td>
                    <td className="px-4 py-2.5 font-medium text-neutral-900">{row.canton}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <SectionQuiz questions={STEP_QUIZZES.step9} />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* STEP 10: Final 2 Scenarios & Day 2 Prep                                    */
/* -------------------------------------------------------------------------- */
export function Step10FinalCheck({ onSolvedAll }: { onSolvedAll: () => void }) {
  const finalScenarios = BOSS_SCENARIOS.slice(1);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  const pick = (sid: string, oid: string) => {
    const next = { ...answers, [sid]: oid };
    setAnswers(next);
    if (finalScenarios.every((s) => next[s.id] === s.correctOptionId)) {
      onSolvedAll();
    }
  };

  const copyInstall = () => {
    navigator.clipboard?.writeText("curl -sSL https://get.digitalasset.com/ | sh");
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">
          Step 10 of 10
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
          Two final audit scenarios
        </h1>
        <p className="text-base leading-relaxed text-neutral-600">
          Test how you would scope real Canton findings before moving on to Daml code on Day 2.
        </p>
      </div>

      <div className="space-y-5">
        {finalScenarios.map((scenario, idx) => {
          const picked = answers[scenario.id];
          const right = picked === scenario.correctOptionId;
          return (
            <div
              key={scenario.id}
              className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs space-y-4"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Scenario {idx + 1} of 2
              </p>
              <h2 className="text-base font-bold text-neutral-900">{scenario.title}</h2>
              <p className="text-sm leading-relaxed text-neutral-600">{scenario.setup}</p>
              <p className="text-sm font-semibold text-neutral-900">{scenario.question}</p>

              <div className="space-y-2">
                {scenario.options.map((opt) => {
                  const chosen = picked === opt.id;
                  const isCorrect = opt.id === scenario.correctOptionId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => pick(scenario.id, opt.id)}
                      className={`w-full rounded-xl border p-3.5 text-left text-sm transition-all cursor-pointer ${
                        chosen
                          ? isCorrect
                            ? "border-emerald-500 bg-emerald-50 text-emerald-950"
                            : "border-rose-400 bg-rose-50 text-rose-950"
                          : "border-neutral-200 bg-neutral-50/50 text-neutral-800 hover:border-neutral-300"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-medium">{opt.label}</span>
                        {chosen &&
                          (isCorrect ? (
                            <Check className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                          ) : (
                            <X className="h-4 w-4 shrink-0 text-rose-600 mt-0.5" />
                          ))}
                      </div>
                    </button>
                  );
                })}
              </div>

              {picked && (
                <div
                  className={`rounded-xl p-4 text-sm leading-relaxed ${
                    right
                      ? "bg-emerald-50 text-emerald-950 border border-emerald-200"
                      : "bg-rose-50 text-rose-950 border border-rose-200"
                  }`}
                >
                  {right
                    ? scenario.explanation
                    : "Re-check what that component can read or control, then try another option."}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-white p-6 space-y-4">
        <h3 className="text-base font-bold text-neutral-900">Before Day 2: Daml 3.x SDK setup (dpm)</h3>
        <p className="text-sm leading-relaxed text-neutral-600">
          Day 2 moves into real Daml templates (<code className="rounded bg-neutral-100 px-1 text-xs">Iou.daml</code> and{" "}
          <code className="rounded bg-neutral-100 px-1 text-xs">VulnerableVault.daml</code>). For
          Daml 3.x, install <code className="rounded bg-neutral-100 px-1 text-xs">dpm</code> (requires
          JDK 17+):
        </p>
        <div className="flex items-center justify-between gap-2 rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 font-mono text-xs text-neutral-800">
          <span>curl -sSL https://get.digitalasset.com/ | sh</span>
          <button
            type="button"
            onClick={copyInstall}
            className="inline-flex items-center gap-1 rounded-md bg-white border border-neutral-200 px-2 py-1 text-[11px] font-sans font-medium text-neutral-600 hover:text-neutral-900 cursor-pointer"
          >
            {copied ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <p className="text-xs text-neutral-500">
          Note: Older 2.x repos and the bootcamp README mention <code className="rounded bg-neutral-100 px-1">get.daml.com</code>;
          Canton/Daml 3.x uses <code className="rounded bg-neutral-100 px-1">dpm</code> from{" "}
          <code className="rounded bg-neutral-100 px-1">get.digitalasset.com</code>.
        </p>
        <a
          href="https://github.com/digital-asset/daml"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-medium text-sky-700 hover:underline"
        >
          Open github.com/digital-asset/daml <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      <VideoLauncherCard video={DAY1_VIDEOS.damlTemplates} />

      <VerificationBadge
        notes={VERIFICATION_NOTES}
        title="All 6 Canton 3.x & Splice documentation checks"
      />
    </div>
  );
}
