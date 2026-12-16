import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objShelvingRobot = defineObject({
  apiName: "ShelvingRobot",
  displayName: "Shelving & Sorting Robot",
  pluralDisplayName: "Shelving & Sorting Robots",
  description: "A physical robotics unit that performs book/media reshelving, sorting and hold-shelf retrieval under actor governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotModel: str(),
    deploymentZone: str(),
    batteryLevel: dbl(),
    lastMaintenance: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCirculationRecord = defineObject({
  apiName: "CirculationRecord",
  displayName: "Circulation Record",
  pluralDisplayName: "Circulation Records",
  description: "A record of a lending, return, or hold event on a library item, maintained independently of any closed SaaS.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemBarcode: str(),
    patronId: str(),
    eventType: str(),
    eventTimestamp: ts(),
    isOverdue: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Library Services Governor Policy",
  pluralDisplayName: "Library Services Governor Policys",
  description: "A governance rule that gates actor-proposed actions, requiring human sign-off for high or safety-critical operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyLevel: str(),
    requiresHumanSignoff: bool(),
    scopeDescription: str(),
    effectiveFrom: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objArchiveItem = defineObject({
  apiName: "ArchiveItem",
  displayName: "Archive Item",
  pluralDisplayName: "Archive Items",
  description: "A restricted or archival material held in the collection, subject to special handling and release governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    collectionSeries: str(),
    accessClassification: str(),
    storageLocation: str(),
    lastAccessed: ts(),
    isDigitized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorProposal = defineObject({
  apiName: "ActorProposal",
  displayName: "Actor Proposal",
  pluralDisplayName: "Actor Proposals",
  description: "A proposed physical action by the governance actor, pending governor approval or human sign-off.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposedAction: str(),
    riskLevel: str(),
    submittedAt: ts(),
    isApproved: bool(),
    approverId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record of a governance decision, action execution, or policy change for traceability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    actorId: str(),
    occurredAt: ts(),
    evidenceHash: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRobotOperatesInZone = defineLink({
  apiName: "robotOperatesInZone",
  one: {
    object: objShelvingRobot,
    metadata: {
      apiName: "circulationRecords",
      displayName: "circulationRecords",
      pluralDisplayName: "circulationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCirculationRecord,
    metadata: {
      apiName: "operatingRobot",
      displayName: "operatingRobot",
      pluralDisplayName: "operatingRobot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorPolicyGatesProposal = defineLink({
  apiName: "governorPolicyGatesProposal",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "gatedProposals",
      displayName: "gatedProposals",
      pluralDisplayName: "gatedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorProposal,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArchiveItemRequiresGovernance = defineLink({
  apiName: "archiveItemRequiresGovernance",
  one: {
    object: objArchiveItem,
    metadata: {
      apiName: "governingPolicies",
      displayName: "governingPolicies",
      pluralDisplayName: "governingPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "requiringItem",
      displayName: "requiringItem",
      pluralDisplayName: "requiringItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalRecordedInLedger = defineLink({
  apiName: "proposalRecordedInLedger",
  one: {
    object: objActorProposal,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceProposal",
      displayName: "sourceProposal",
      pluralDisplayName: "sourceProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotHandlesArchiveItem = defineLink({
  apiName: "robotHandlesArchiveItem",
  one: {
    object: objShelvingRobot,
    metadata: {
      apiName: "handledItems",
      displayName: "handledItems",
      pluralDisplayName: "handledItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArchiveItem,
    metadata: {
      apiName: "handlingRobot",
      displayName: "handlingRobot",
      pluralDisplayName: "handlingRobot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveProposal = defineCreateObjectAction({
  objectType: objActorProposal,
  apiName: "approve-proposal",
  displayName: "Approve Actor Proposal",
  description: "Governor approves a pending actor proposal, allowing the robot to execute the proposed physical action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposedAction: reqStr(),
    riskLevel: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagCirculationOverdue = defineCreateObjectAction({
  objectType: objCirculationRecord,
  apiName: "flag-circulation-overdue",
  displayName: "Flag Circulation Overdue",
  description: "Marks a circulation record as overdue and triggers a notice workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemBarcode: reqStr(),
    patronId: reqStr(),
    eventType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Applies an immutability seal to an audit ledger entry, preventing further modification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReclassifyArchiveAccess = defineCreateObjectAction({
  objectType: objArchiveItem,
  apiName: "reclassify-archive-access",
  displayName: "Reclassify Archive Access",
  description: "Changes the access classification of an archive item, requiring governor policy review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    collectionSeries: reqStr(),
    accessClassification: reqStr(),
    storageLocation: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateRobot = defineCreateObjectAction({
  objectType: objShelvingRobot,
  apiName: "deactivate-robot",
  displayName: "Deactivate Shelving Robot",
  description: "Sets a robot unit to non-operational status, halting all physical actions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    robotModel: reqStr(),
    deploymentZone: reqStr(),
    batteryLevel: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
