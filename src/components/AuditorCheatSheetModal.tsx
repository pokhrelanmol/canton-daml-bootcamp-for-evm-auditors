"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { ConceptLink } from "./ConceptLink";

interface AuditorCheatSheetModalProps {
  open: boolean;
  onClose: () => void;
}

export function AuditorCheatSheetModal({ open, onClose }: AuditorCheatSheetModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/40 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-neutral-200 bg-white p-6 shadow-xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-neutral-100 pb-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-sky-700">
              Day 1 essentials
            </p>
            <h2 className="mt-1 text-2xl font-bold text-neutral-900">
              Canton mental model
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
            aria-label="Close cheat sheet"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-6 text-base text-neutral-700">
          <section>
            <h3 className="font-semibold text-neutral-900">The three layers</h3>
            <ul className="mt-3 space-y-2 text-neutral-600">
              <li><ConceptLink concept="party" /> acts.</li>
              <li>A <ConceptLink concept="participantNode">participant node</ConceptLink> executes Daml-LF and stores private state.</li>
              <li><ConceptLink concept="synchronizer" /> coordinates ordering and confirmations.</li>
            </ul>
          </section>

          <section className="border-t border-neutral-100 pt-5">
            <h3 className="font-semibold text-neutral-900">One transaction</h3>
            <p className="mt-3 text-neutral-600">
              Prepare the update, order encrypted messages, and collect required confirmations.
              On approval, archive Alice’s holding and activate Bob’s replacement.
            </p>
          </section>

          <section className="border-t border-neutral-100 pt-5">
            <h3 className="font-semibold text-neutral-900">Who sees what</h3>
            <ul className="mt-3 space-y-2 text-neutral-600">
              <li><strong className="text-neutral-900">Affected Validators:</strong> only their entitled <ConceptLink concept="transactionView">transaction views</ConceptLink>.</li>
              <li><strong className="text-neutral-900">Sequencer:</strong> encrypted messages and routing information, not trade contents.</li>
              <li><strong className="text-neutral-900">Mediator:</strong> confirmation information needed to coordinate the result, not plaintext terms.</li>
              <li><strong className="text-neutral-900">Unrelated Validators:</strong> no transaction view.</li>
            </ul>
          </section>

          <section className="border-t border-neutral-100 pt-5">
            <h3 className="font-semibold text-neutral-900">First audit questions</h3>
            <ul className="mt-3 space-y-2 text-neutral-600">
              <li><strong className="text-neutral-900">Who can act?</strong> Review <ConceptLink concept="signatory">Signatories</ConceptLink>, <ConceptLink concept="controller">Controllers</ConceptLink>, and Choices.</li>
              <li><strong className="text-neutral-900">Who can see?</strong> Check who sees each action and <ConceptLink concept="actionConsequences">its consequences</ConceptLink>.</li>
              <li><strong className="text-neutral-900">Can the workflow finish safely?</strong> Trace completion, cancellation, timeout, and recovery paths.</li>
              <li><strong className="text-neutral-900">Do assets add up?</strong> Check that an ordinary transfer preserves the quantity held.</li>
            </ul>
          </section>

          <section className="rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm leading-relaxed text-sky-950">
            Every linked term opens its current official Canton documentation page. Use the links as
            references; you do not need to memorize protocol internals on Day 1.
          </section>
        </div>
      </div>
    </div>
  );
}
