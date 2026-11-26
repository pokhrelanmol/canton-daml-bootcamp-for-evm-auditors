export interface CantonConcept {
  label: string;
  plainEnglish: string;
  href: string;
}

export const CANTON_CONCEPTS = {
  canton: {
    label: "Canton Network",
    plainEnglish:
      "A network where independent institutions can use shared smart-contract workflows without copying every transaction to every node.",
    href: "https://docs.canton.network/overview/understand/what-is-canton",
  },
  daml: {
    label: "Daml",
    plainEnglish:
      "The smart-contract language used to describe parties, agreements, permissions, and allowed actions on Canton.",
    href: "https://docs.canton.network/appdev/reference/daml-language-reference",
  },
  damlLf: {
    label: "Daml-LF",
    plainEnglish:
      "The small compiled form of Daml that validators execute. You write Daml; the compiler produces Daml-LF, similar to source code compiling to bytecode.",
    href: "https://docs.canton.network/appdev/reference/daml-lf-reference",
  },
  party: {
    label: "Party",
    plainEnglish:
      "A logical person or organization on the ledger, such as Alice, a bank, or a regulator. It is an identity, not a wallet address.",
    href: "https://docs.canton.network/overview/understand/glossary#party",
  },
  stakeholder: {
    label: "Contract stakeholder",
    plainEnglish:
      "A Party named as a signatory or observer on a contract. It has an ongoing interest in that contract and receives the disclosures associated with that role.",
    href: "https://docs.canton.network/appdev/deep-dives/privacy-model#stakeholder-consensus-and-privacy",
  },
  validator: {
    label: "Validator (Participant Node)",
    plainEnglish:
      "The server that hosts parties, stores their private ledger view, executes Daml-LF, and validates transactions affecting them.",
    href: "https://docs.canton.network/appdev/modules/m2-network-architecture#validators",
  },
  synchronizer: {
    label: "Synchronizer",
    plainEnglish:
      "Shared coordination infrastructure. It orders encrypted messages and coordinates a consistent result without executing the Daml contract.",
    href: "https://docs.canton.network/appdev/modules/m2-network-architecture#synchronizers",
  },
  sequencer: {
    label: "Sequencer",
    plainEnglish:
      "The part of a synchronizer that orders and delivers encrypted messages. It can route them but cannot read the trade contents.",
    href: "https://docs.canton.network/overview/understand/glossary#sequencer",
  },
  mediator: {
    label: "Mediator",
    plainEnglish:
      "The part of a synchronizer that collects confirmations from the affected validators and coordinates approve or reject.",
    href: "https://docs.canton.network/overview/understand/glossary#mediator",
  },
  consensus: {
    label: "Scoped transaction agreement",
    plainEnglish:
      "Only affected validators validate their permitted views; the synchronizer orders messages and coordinates one consistent approve-or-reject result.",
    href: "https://docs.canton.network/appdev/modules/m2-network-architecture#high-level-architecture",
  },
  bftOrdering: {
    label: "BFT ordering",
    plainEnglish:
      "A way for independently operated sequencer nodes to agree on message order despite faulty nodes. It is an ordering-layer choice, not the Daml authorization model.",
    href: "https://docs.canton.network/global-synchronizer/extension-synchronizers/deployment#ordering-backends",
  },
  ledgerApi: {
    label: "Ledger API",
    plainEnglish:
      "The API an application uses to submit commands, query contracts, and stream updates from a validator.",
    href: "https://docs.canton.network/sdks-tools/api-reference/ledger-api",
  },
  transactionView: {
    label: "Transaction view",
    plainEnglish:
      "The part of a transaction that a particular group of entitled Parties is allowed to see and validate.",
    href: "https://docs.canton.network/appdev/deep-dives/privacy-model#transaction-tree-decomposition",
  },
  acs: {
    label: "Active Contract Set (ACS)",
    plainEnglish:
      "The contracts that are currently active for the parties hosted by a validator—its private view of current ledger state.",
    href: "https://docs.canton.network/overview/understand/glossary#active-contract-set-acs",
  },
  signatory: {
    label: "Signatory",
    plainEnglish:
      "A party whose authority is required to create the contract and whose authority protects its lifecycle.",
    href: "https://docs.canton.network/appdev/modules/m3-authorization",
  },
  controller: {
    label: "Controller",
    plainEnglish:
      "A party authorized to exercise a specific choice on a Daml contract.",
    href: "https://docs.canton.network/appdev/modules/m3-choices",
  },
  observer: {
    label: "Observer",
    plainEnglish:
      "A party allowed to see a contract without automatically receiving authority to act on it.",
    href: "https://docs.canton.network/appdev/deep-dives/privacy-model#observer-disclosure",
  },
  choice: {
    label: "Choice",
    plainEnglish:
      "An action defined on a Daml contract, comparable to a permissioned state transition rather than a freely callable public function.",
    href: "https://docs.canton.network/appdev/modules/m3-choices",
  },
  externalParty: {
    label: "External party",
    plainEnglish:
      "A party that keeps its transaction-authorizing key outside the validator and signs prepared transactions itself.",
    href: "https://docs.canton.network/appdev/deep-dives/external-signing",
  },
  reassignment: {
    label: "Reassignment",
    plainEnglish:
      "The protocol for moving a contract from one synchronizer to another before it is used there.",
    href: "https://docs.canton.network/appdev/modules/m4-multi-synchronizer-tutorial",
  },
  cantonCoin: {
    label: "Canton Coin and traffic",
    plainEnglish:
      "The Global Synchronizer uses Canton Coin to buy traffic credits; fees are based on network traffic rather than EVM opcode gas.",
    href: "https://docs.canton.network/appdev/modules/m4-canton-coin",
  },
  dpm: {
    label: "dpm",
    plainEnglish:
      "The current command-line tool for installing the Daml SDK, creating projects, compiling, testing, and running a local sandbox.",
    href: "https://docs.canton.network/sdks-tools/cli-tools/dpm",
  },
} as const satisfies Record<string, CantonConcept>;

export type CantonConceptId = keyof typeof CANTON_CONCEPTS;
