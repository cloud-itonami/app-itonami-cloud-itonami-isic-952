export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-952" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-952-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.repairshopcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic952" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 952 Repair Shop Administrative Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for administrative logistics of repair shops — intake scheduling, item tracking, parts coordination, and governance-driven workflow state management." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/repair-shop-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RepairIntake": "intakeId",
  "RepairItem": "itemId",
  "PartsSupply": "supplyId",
  "GovernanceCheck": "checkId",
  "WorkflowPhase": "phaseId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "schedule-repair-intake": {
    "objectType": "RepairIntake",
    "primaryKey": "intakeId"
  },
  "advance-item-phase": {
    "objectType": "RepairItem",
    "primaryKey": "itemId"
  },
  "record-governance-check": {
    "objectType": "GovernanceCheck",
    "primaryKey": "checkId"
  },
  "reserve-parts-supply": {
    "objectType": "PartsSupply",
    "primaryKey": "supplyId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "activate-workflow-phase": {
    "objectType": "WorkflowPhase",
    "primaryKey": "phaseId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
