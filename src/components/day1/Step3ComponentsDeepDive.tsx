"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Lock, Check, X } from "lucide-react";
import { DAY1_VIDEOS } from "@/data/day1";
import { STEP_QUIZZES } from "@/data/day1Quizzes";
import { VideoLauncherCard } from "@/components/VideoLauncherCard";
import { SectionQuiz } from "@/components/SectionQuiz";

type ComponentId = "party" | "participant" | "sequencer" | "mediator";

export function Step3ComponentsDeepDive({ onSolved }: { onSolved?: () => void }) {
  const [active, setActive] = useState<ComponentId>("party");
  const [showBackends, setShowBackends] = useState(false);

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">
          Step 3 of 10
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
          The core components of Canton
        </h1>
        <p className="text-base leading-relaxed text-neutral-600">
          Every Canton deployment is built from three layers: <strong className="text-neutral-900">Parties</strong>{" "}
          (identities), <strong className="text-neutral-900">Participant Nodes</strong> (each
          institution&apos;s server), and a <strong className="text-neutral-900">Synchronizer</strong>{" "}
          split into a <strong className="text-neutral-900">Sequencer</strong> and a{" "}
          <strong className="text-neutral-900">Mediator</strong>. Click any block in the diagram
          below to inspect how it works with a concrete example.
        </p>
      </div>

      {/* Main Card: Interactive Architecture SVG + Detailed Inspector */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 shadow-xs space-y-6">
        {/* Clean Interactive Architecture SVG Diagram */}
        <div className="rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 overflow-x-auto">
          <svg
            viewBox="0 0 680 245"
            className="w-full min-w-[540px] h-auto select-none"
            role="img"
            aria-label="Canton Network architecture diagram showing Participant A, Synchronizer with Sequencer and Mediator, and Participant B"
          >
            {/* Encrypted Connection Arrows */}
            <line
              x1="196"
              y1="95"
              x2="242"
              y2="95"
              stroke="#94a3b8"
              strokeWidth="1.75"
              strokeDasharray="4 3"
            />
            <line
              x1="438"
              y1="95"
              x2="484"
              y2="95"
              stroke="#94a3b8"
              strokeWidth="1.75"
              strokeDasharray="4 3"
            />
            <text x="219" y="84" textAnchor="middle" fontSize="9.5" fill="#64748b" fontFamily="monospace">
              enc
            </text>
            <text x="461" y="84" textAnchor="middle" fontSize="9.5" fill="#64748b" fontFamily="monospace">
              enc
            </text>

            {/* PARTICIPANT A (Left) */}
            <g
              onClick={() => setActive("participant")}
              className="cursor-pointer"
            >
              <rect
                x="14"
                y="18"
                width="182"
                height="160"
                rx="12"
                fill={active === "participant" ? "#eff6ff" : "#ffffff"}
                stroke={active === "participant" ? "#0284c7" : "#d4d4d8"}
                strokeWidth={active === "participant" ? "2" : "1.25"}
              />
              <text x="28" y="39" fontSize="11.5" fontWeight="700" fill="#111827">
                Participant A
              </text>
              <text x="28" y="53" fontSize="9.5" fill="#6b7280">
                Goldman&apos;s server
              </text>

              {/* Nested Party Box inside Participant A */}
              <g
                onClick={(e) => {
                  e.stopPropagation();
                  setActive("party");
                }}
                className="cursor-pointer"
              >
                <rect
                  x="26"
                  y="64"
                  width="158"
                  height="38"
                  rx="8"
                  fill={active === "party" ? "#111827" : "#f4f4f5"}
                  stroke={active === "party" ? "#111827" : "#d4d4d8"}
                  strokeWidth="1.25"
                />
                <text
                  x="37"
                  y="81"
                  fontSize="10.5"
                  fontWeight="700"
                  fill={active === "party" ? "#ffffff" : "#111827"}
                >
                  Party: Alice::a9f
                </text>
                <text
                  x="37"
                  y="94"
                  fontSize="9"
                  fill={active === "party" ? "#d1d5db" : "#6b7280"}
                >
                  Logical actor (signatory)
                </text>
              </g>

              {/* VM + DB pills inside Participant A */}
              <rect x="26" y="110" width="158" height="24" rx="6" fill="#f8fafc" stroke="#e2e8f0" />
              <text x="36" y="125.5" fontSize="9.5" fill="#334155" fontFamily="monospace">
                Daml-LF VM (local)
              </text>
              <rect x="26" y="140" width="158" height="24" rx="6" fill="#f8fafc" stroke="#e2e8f0" />
              <text x="36" y="155.5" fontSize="9.5" fill="#334155" fontFamily="monospace">
                Postgres ACS (Alice)
              </text>
            </g>

            {/* SYNCHRONIZER CONTAINER (Center) */}
            <rect
              x="242"
              y="18"
              width="196"
              height="160"
              rx="12"
              fill="#ffffff"
              stroke="#cbd5e1"
              strokeWidth="1.25"
              strokeDasharray="5 3"
            />
            <text x="340" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="#111827">
              Synchronizer (No VM)
            </text>
            <text x="340" y="51" textAnchor="middle" fontSize="9" fill="#6b7280">
              Formerly called &quot;Domain&quot;
            </text>

            {/* SEQUENCER */}
            <g
              onClick={() => setActive("sequencer")}
              className="cursor-pointer"
            >
              <rect
                x="256"
                y="62"
                width="168"
                height="48"
                rx="8"
                fill={active === "sequencer" ? "#111827" : "#fefce8"}
                stroke={active === "sequencer" ? "#111827" : "#fde047"}
                strokeWidth="1.5"
              />
              <text
                x="268"
                y="82"
                fontSize="11"
                fontWeight="700"
                fill={active === "sequencer" ? "#ffffff" : "#111827"}
              >
                Sequencer (BFT)
              </text>
              <text
                x="268"
                y="98"
                fontSize="9"
                fill={active === "sequencer" ? "#d1d5db" : "#713f12"}
              >
                Orders encrypted envelopes
              </text>
            </g>

            {/* MEDIATOR */}
            <g
              onClick={() => setActive("mediator")}
              className="cursor-pointer"
            >
              <rect
                x="256"
                y="118"
                width="168"
                height="48"
                rx="8"
                fill={active === "mediator" ? "#111827" : "#ecfdf5"}
                stroke={active === "mediator" ? "#111827" : "#6ee7b7"}
                strokeWidth="1.5"
              />
              <text
                x="268"
                y="138"
                fontSize="11"
                fontWeight="700"
                fill={active === "mediator" ? "#ffffff" : "#111827"}
              >
                Mediator (2PC)
              </text>
              <text
                x="268"
                y="154"
                fontSize="9"
                fill={active === "mediator" ? "#d1d5db" : "#065f46"}
              >
                Tallies votes on tx hash
              </text>
            </g>

            {/* PARTICIPANT B (Right) */}
            <g
              onClick={() => setActive("participant")}
              className="cursor-pointer"
            >
              <rect
                x="484"
                y="18"
                width="182"
                height="160"
                rx="12"
                fill={active === "participant" ? "#eff6ff" : "#ffffff"}
                stroke={active === "participant" ? "#0284c7" : "#d4d4d8"}
                strokeWidth={active === "participant" ? "2" : "1.25"}
              />
              <text x="498" y="39" fontSize="11.5" fontWeight="700" fill="#111827">
                Participant B
              </text>
              <text x="498" y="53" fontSize="9.5" fill="#6b7280">
                JPMorgan&apos;s server
              </text>

              <g
                onClick={(e) => {
                  e.stopPropagation();
                  setActive("party");
                }}
                className="cursor-pointer"
              >
                <rect
                  x="496"
                  y="64"
                  width="158"
                  height="38"
                  rx="8"
                  fill={active === "party" ? "#111827" : "#f4f4f5"}
                  stroke={active === "party" ? "#111827" : "#d4d4d8"}
                  strokeWidth="1.25"
                />
                <text
                  x="507"
                  y="81"
                  fontSize="10.5"
                  fontWeight="700"
                  fill={active === "party" ? "#ffffff" : "#111827"}
                >
                  Party: Bob::4c2
                </text>
                <text
                  x="507"
                  y="94"
                  fontSize="9"
                  fill={active === "party" ? "#d1d5db" : "#6b7280"}
                >
                  Logical actor (controller)
                </text>
              </g>

              <rect x="496" y="110" width="158" height="24" rx="6" fill="#f8fafc" stroke="#e2e8f0" />
              <text x="506" y="125.5" fontSize="9.5" fill="#334155" fontFamily="monospace">
                Daml-LF VM (local)
              </text>
              <rect x="496" y="140" width="158" height="24" rx="6" fill="#f8fafc" stroke="#e2e8f0" />
              <text x="506" y="155.5" fontSize="9.5" fill="#334155" fontFamily="monospace">
                Postgres ACS (Bob)
              </text>
            </g>

            {/* Bottom Strip: Uninvolved Participant C (Citi) */}
            <rect
              x="210"
              y="196"
              width="260"
              height="36"
              rx="8"
              fill="#f4f4f5"
              stroke="#e4e4e7"
            />
            <text x="340" y="212" textAnchor="middle" fontSize="10" fontWeight="600" fill="#52525b">
              Participant C (Citi) on the same Synchronizer
            </text>
            <text x="340" y="224" textAnchor="middle" fontSize="9" fill="#71717a">
              Not a stakeholder in Alice/Bob trades -&gt; receives 0 packets
            </text>
          </svg>
        </div>

        {/* Clean 4-Tab Selector */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            { id: "party", label: "1. Party" },
            { id: "participant", label: "2. Participant" },
            { id: "sequencer", label: "3. Sequencer" },
            { id: "mediator", label: "4. Mediator" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActive(tab.id as ComponentId)}
              className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-all cursor-pointer ${
                active === tab.id
                  ? "border-neutral-900 bg-neutral-900 text-white"
                  : "border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-neutral-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Component Deep Dive + Concrete Example */}
        <div className="border-t border-neutral-100 pt-5 space-y-5">
          {active === "party" && (
            <>
              <div className="space-y-2">
                <h2 className="text-lg font-bold text-neutral-900">
                  Party: a logical actor, not a wallet key
                </h2>
                <p className="text-sm leading-relaxed text-neutral-600">
                  A Party (formatted like <code className="rounded bg-neutral-100 px-1 text-xs">Alice::1220a9f...</code>)
                  represents a legal or business actor. Contracts reference Parties in three roles:
                  <strong className="text-neutral-900"> signatory</strong> (must authorize creation),
                  <strong className="text-neutral-900"> controller</strong> (allowed to call a choice), and
                  <strong className="text-neutral-900"> observer</strong> (can read the contract).
                </p>
              </div>

              {/* Concrete Example: EVM Mapping vs Canton UTXO Contracts */}
              <div className="rounded-xl border border-neutral-200 bg-neutral-50/80 p-4 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Concrete Example: How Alice holds $100
                </p>
                <div className="grid gap-3 sm:grid-cols-2 text-xs">
                  <div className="rounded-lg border border-neutral-200 bg-white p-3.5 space-y-1.5">
                    <p className="font-semibold text-neutral-900">Solidity (Account mapping)</p>
                    <pre className="font-mono text-[11px] text-neutral-600 leading-relaxed">
{`mapping(address => uint) balances;
balances[0xAlice] = 100;`}
                    </pre>
                    <p className="text-neutral-500">One mutable storage slot inside USDC.</p>
                  </div>

                  <div className="rounded-lg border border-sky-200 bg-sky-50/50 p-3.5 space-y-1.5">
                    <p className="font-semibold text-neutral-900">Canton (Active contracts)</p>
                    <pre className="font-mono text-[11px] text-sky-950 leading-relaxed">
{`Iou#01 { owner: Alice, amount: 60 }
Iou#02 { owner: Alice, amount: 40 }
// Balance = sum of active Ious ($100)`}
                    </pre>
                    <p className="text-sky-900/80">
                      Discrete immutable contracts. Spending archives old IDs and creates new ones.
                    </p>
                  </div>
                </div>

                {/* Role example on a real contract */}
                <div className="rounded-lg border border-neutral-200 bg-white p-3.5 text-xs space-y-1.5">
                  <p className="font-semibold text-neutral-900">
                    Example roles on a BondOffer contract:
                  </p>
                  <div className="grid gap-2 sm:grid-cols-3 pt-1">
                    <div className="rounded bg-neutral-50 p-2">
                      <span className="font-mono font-semibold text-neutral-900">signatory:</span>{" "}
                      <span className="text-neutral-600">Goldman (created the offer)</span>
                    </div>
                    <div className="rounded bg-neutral-50 p-2">
                      <span className="font-mono font-semibold text-neutral-900">controller:</span>{" "}
                      <span className="text-neutral-600">JPMorgan (can call Accept)</span>
                    </div>
                    <div className="rounded bg-neutral-50 p-2">
                      <span className="font-mono font-semibold text-neutral-900">observer:</span>{" "}
                      <span className="text-neutral-600">SEC / Regulator (read-only)</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {active === "participant" && (
            <>
              <div className="space-y-2">
                <h2 className="text-lg font-bold text-neutral-900">
                  Participant Node: where Daml executes and private state lives
                </h2>
                <p className="text-sm leading-relaxed text-neutral-600">
                  An institution runs a Participant Node to connect to synchronizers. One
                  Participant can host multiple Parties (for example, both{" "}
                  <code className="rounded bg-neutral-100 px-1 text-xs">Goldman-Treasury</code> and{" "}
                  <code className="rounded bg-neutral-100 px-1 text-xs">Goldman-Custody</code>).
                  Parties trust their Participant operator with full signing custody.
                </p>
              </div>

              {/* Concrete Internal Stack Diagram of a Participant Node */}
              <div className="rounded-xl border border-neutral-200 bg-neutral-50/80 p-4 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Inside Goldman&apos;s Participant Node (4 internal layers)
                </p>
                <div className="grid gap-2 text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 rounded-lg border border-neutral-200 bg-white px-3.5 py-2.5">
                    <span className="font-semibold text-neutral-900">1. Ledger API (gRPC + JWT)</span>
                    <span className="text-neutral-500">Checks actAs=[Goldman-Treasury] token from Goldman&apos;s backend app</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 rounded-lg border border-sky-200 bg-sky-50/50 px-3.5 py-2.5">
                    <span className="font-semibold text-neutral-900">2. Daml-LF Interpreter (VM)</span>
                    <span className="text-sky-900/80">Runs smart contract logic locally and builds the transaction tree</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 rounded-lg border border-neutral-200 bg-white px-3.5 py-2.5">
                    <span className="font-semibold text-neutral-900">3. PostgreSQL Active Contract Set (ACS)</span>
                    <span className="text-neutral-500">Private DB holding active contracts for Goldman&apos;s parties only</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 rounded-lg border border-amber-200 bg-amber-50/50 px-3.5 py-2.5">
                    <span className="font-semibold text-neutral-900">4. Confirmation Signer &amp; Sync Client</span>
                    <span className="text-amber-950/80">Encrypts views, locks active inputs, signs Stage 4 Approve/Reject votes</span>
                  </div>
                </div>
                <p className="text-xs text-neutral-600">
                  <strong className="text-neutral-900">Audit angle:</strong> A party can be hosted
                  on multiple participants for high availability, with{" "}
                  <code className="rounded bg-white px-1 border border-neutral-200">Submission</code>,{" "}
                  <code className="rounded bg-white px-1 border border-neutral-200">Confirmation</code>, or{" "}
                  <code className="rounded bg-white px-1 border border-neutral-200">Observation</code>{" "}
                  permissions set in topology state. You will test a hack on this exact boundary in Step 5.
                </p>
              </div>
            </>
          )}

          {active === "sequencer" && (
            <>
              <div className="space-y-2">
                <h2 className="text-lg font-bold text-neutral-900">
                  Sequencer: blind ordering and traffic metering
                </h2>
                <p className="text-sm leading-relaxed text-neutral-600">
                  The Sequencer is the first half of a Synchronizer. It accepts encrypted batches
                  from participants, runs consensus to assign monotonic sequence numbers and
                  timestamps, deducts traffic quota, and delivers signed batches to recipients.
                </p>
              </div>

              {/* Concrete Envelope Example: Visible Header vs Encrypted Body */}
              <div className="rounded-xl border border-neutral-200 bg-neutral-50/80 p-4 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Concrete Example: What a Sequencer sees on one envelope
                </p>
                <div className="grid gap-3 sm:grid-cols-2 text-xs">
                  <div className="rounded-lg border border-neutral-200 bg-white p-3.5 space-y-1.5">
                    <p className="font-semibold text-neutral-900">Visible routing header</p>
                    <pre className="font-mono text-[11px] text-neutral-700 leading-relaxed">
{`seq_no:    #481,902
timestamp: 11:20:01.042Z
sender:    Participant_A
to:        [P_A, P_B, Mediator]
size:      3,840 bytes`}
                    </pre>
                  </div>

                  <div className="rounded-lg border border-amber-200 bg-amber-50/60 p-3.5 space-y-1.5">
                    <div className="flex items-center gap-1.5 font-semibold text-amber-950">
                      <Lock className="h-3.5 w-3.5" />
                      Unreadable encrypted body
                    </div>
                    <pre className="font-mono text-[11px] text-amber-900/80 leading-relaxed">
{`0x8f2e91c4a0b7d31e5f...
0x44ab90e1c7f209118a...
// Cannot read $100M, Iou,
// or any Daml arguments`}
                    </pre>
                  </div>
                </div>
                <p className="text-xs text-neutral-600">
                  <strong className="text-neutral-900">Audit angle:</strong> Content-based
                  frontrunning is blocked, while sender censorship and metadata traffic analysis
                  remain possible if the Sequencer is not BFT.
                </p>
              </div>
            </>
          )}

          {active === "mediator" && (
            <>
              <div className="space-y-2">
                <h2 className="text-lg font-bold text-neutral-900">
                  Mediator: the 2-phase commit referee
                </h2>
                <p className="text-sm leading-relaxed text-neutral-600">
                  The Mediator is the second half of a Synchronizer. While the Sequencer handles
                  ordering, the Mediator handles finality. It receives the transaction&apos;s Merkle
                  root hash and the list of confirming parties, waits for signed confirmation
                  responses, and broadcasts a signed <code className="rounded bg-neutral-100 px-1 text-xs">Approve</code> or{" "}
                  <code className="rounded bg-neutral-100 px-1 text-xs">Reject</code> verdict.
                </p>
              </div>

              {/* Concrete 2PC Vote Tally Diagram */}
              <div className="rounded-xl border border-neutral-200 bg-neutral-50/80 p-4 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Concrete Example: How the Mediator decides commit vs. abort
                </p>
                <div className="grid gap-3 sm:grid-cols-2 text-xs">
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-3.5 space-y-2">
                    <div className="flex items-center gap-1.5 font-semibold text-emerald-950">
                      <Check className="h-3.5 w-3.5 text-emerald-700" />
                      All confirmers approve before timeout
                    </div>
                    <pre className="font-mono text-[11px] text-emerald-950/90 leading-relaxed">
{`TxHash: 0x7f3a...e91b
P_A (Alice): APPROVE (sig ok)
P_B (Bob):   APPROVE (sig ok)
-> Verdict:  APPROVE (final)`}
                    </pre>
                  </div>

                  <div className="rounded-lg border border-rose-200 bg-rose-50/60 p-3.5 space-y-2">
                    <div className="flex items-center gap-1.5 font-semibold text-rose-950">
                      <X className="h-3.5 w-3.5 text-rose-700" />
                      Any reject or timeout expires
                    </div>
                    <pre className="font-mono text-[11px] text-rose-950/90 leading-relaxed">
{`TxHash: 0x7f3a...e91b
P_A (Alice): APPROVE
P_B (Bob):   REJECT (input spent)
-> Verdict:  REJECT (0 changes)`}
                    </pre>
                  </div>
                </div>
                <p className="text-xs text-neutral-600">
                  <strong className="text-neutral-900">Audit angle:</strong> Just like the
                  Sequencer, the Mediator never sees plaintext contract data. In production it runs
                  as a BFT committee so one faulty operator cannot forge or stall verdicts.
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Collapsible Sequencer Backends & Naming Note */}
      <div className="rounded-xl border border-neutral-200 bg-white">
        <button
          type="button"
          onClick={() => setShowBackends((v) => !v)}
          className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-semibold text-neutral-700 hover:text-neutral-900 cursor-pointer"
        >
          <span>Reference: Sequencer consensus backends and Domain vs. Synchronizer naming</span>
          {showBackends ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {showBackends && (
          <div className="border-t border-neutral-100 px-4 py-4 space-y-3 text-xs leading-relaxed text-neutral-600">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-neutral-200 text-neutral-500">
                    <th className="py-1.5 pr-3 font-semibold">Backend</th>
                    <th className="py-1.5 pr-3 font-semibold">Consensus</th>
                    <th className="py-1.5 font-semibold">Trust assumption</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  <tr>
                    <td className="py-1.5 pr-3 font-medium text-neutral-900">Canton BFT (default)</td>
                    <td className="py-1.5 pr-3">PBFT-lineage (f &lt; n/3)</td>
                    <td className="py-1.5">Decentralized committee</td>
                  </tr>
                  <tr>
                    <td className="py-1.5 pr-3 font-medium text-neutral-900">Reference (DB)</td>
                    <td className="py-1.5 pr-3">Single operator + Postgres</td>
                    <td className="py-1.5">Full trust in one operator</td>
                  </tr>
                  <tr>
                    <td className="py-1.5 pr-3 font-medium text-neutral-900">Besu / Fabric</td>
                    <td className="py-1.5 pr-3">Legacy (wound down)</td>
                    <td className="py-1.5">Inherited external chain trust</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              <strong className="text-neutral-900">Naming note:</strong> Pre-Canton 3.x docs and
              older deployments use <code className="rounded bg-neutral-100 px-1">domain</code> where
              Canton 3.x uses <code className="rounded bg-neutral-100 px-1">synchronizer</code>.
            </p>
          </div>
        )}
      </div>

      {/* Exact Playlist Video: Lesson 2 - Components of Canton */}
      <VideoLauncherCard video={DAY1_VIDEOS.componentsOfCanton} />

      <SectionQuiz questions={STEP_QUIZZES.step3} onAllCorrect={onSolved} />
    </div>
  );
}
