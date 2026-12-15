export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-4411" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-441-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.libraryarchivesupportpractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco4411" as const;
export const ONTOLOGY_DISPLAY_NAME = "Library & Archive Support Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent library and archive support practice where a shelving, sorting and retrieval robot performs physical collection work under a governor-gated actor model." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/library-archive-support-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ShelvingRobot": "entityId",
  "CirculationRecord": "entityId",
  "GovernorPolicy": "entityId",
  "ArchiveItem": "entityId",
  "ActorProposal": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-proposal": {
    "objectType": "ActorProposal",
    "primaryKey": "entityId"
  },
  "flag-circulation-overdue": {
    "objectType": "CirculationRecord",
    "primaryKey": "entityId"
  },
  "seal-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "reclassify-archive-access": {
    "objectType": "ArchiveItem",
    "primaryKey": "entityId"
  },
  "deactivate-robot": {
    "objectType": "ShelvingRobot",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
