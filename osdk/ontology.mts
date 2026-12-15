import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-952 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRepairIntake = defineObject({
  apiName: "RepairIntake",
  displayName: "Repair Intake Record",
  pluralDisplayName: "Repair Intake Records",
  description: "An intake request for a personal or household item brought in for repair, capturing scheduling and item metadata.",
  primaryKeyPropertyApiName: "intakeId",
  titlePropertyApiName: "intakeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    intakeId: str(),
    itemDescription: str(),
    itemCategory: str(),
    intakeTimestamp: ts(),
    scheduledRepairDate: ts(),
    priorityLevel: int(),
    isUrgent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepairItem = defineObject({
  apiName: "RepairItem",
  displayName: "Repair Item",
  pluralDisplayName: "Repair Items",
  description: "The physical item under repair, with lifecycle state tracking from intake through completion.",
  primaryKeyPropertyApiName: "itemId",
  titlePropertyApiName: "itemId",
  implementsInterfaces: interfaceMapping,
  properties: {
    itemId: str(),
    itemCondition: str(),
    currentPhase: str(),
    verificationStatus: str(),
    lastUpdated: ts(),
    repairCompleted: bool(),
    intakeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPartsSupply = defineObject({
  apiName: "PartsSupply",
  displayName: "Parts & Supply Record",
  pluralDisplayName: "Parts & Supply Records",
  description: "A parts or supply item required for a repair job, tracked through procurement and availability.",
  primaryKeyPropertyApiName: "supplyId",
  titlePropertyApiName: "supplyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    supplyId: str(),
    partName: str(),
    quantityNeeded: int(),
    isAvailable: bool(),
    estimatedArrival: ts(),
    supplierName: str(),
    itemId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceCheck = defineObject({
  apiName: "GovernanceCheck",
  displayName: "Governance Check",
  pluralDisplayName: "Governance Checks",
  description: "A hard governance check performed by the governor module — no overrides permitted.",
  primaryKeyPropertyApiName: "checkId",
  titlePropertyApiName: "checkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkId: str(),
    checkType: str(),
    checkResult: str(),
    checkTimestamp: ts(),
    isOverridePermitted: bool(),
    reasoning: str(),
    itemId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkflowPhase = defineObject({
  apiName: "WorkflowPhase",
  displayName: "Workflow Phase",
  pluralDisplayName: "Workflow Phases",
  description: "A rollout phase (0–3) defining which operations auto-commit and which require escalation.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    autoCommitOperations: str(),
    escalationOperations: str(),
    isActive: bool(),
    activatedAt: ts(),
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
  description: "An append-only ledger entry recording state transitions and decisions for transparency.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    operationName: str(),
    entryTimestamp: ts(),
    outcome: str(),
    confidenceScore: dbl(),
    isImmutable: bool(),
    phaseId: str(),
    checkId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIntakeForItem = defineLink({
  apiName: "intakeForItem",
  one: {
    object: objRepairIntake,
    metadata: {
      apiName: "intakeRecords",
      displayName: "intakeRecords",
      pluralDisplayName: "intakeRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepairItem,
    metadata: {
      apiName: "item",
      displayName: "item",
      pluralDisplayName: "item",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "intakeId",
});

export const linkItemRequiresSupply = defineLink({
  apiName: "itemRequiresSupply",
  one: {
    object: objRepairItem,
    metadata: {
      apiName: "requiredSupplies",
      displayName: "requiredSupplies",
      pluralDisplayName: "requiredSupplies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPartsSupply,
    metadata: {
      apiName: "item",
      displayName: "item",
      pluralDisplayName: "item",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "itemId",
});

export const linkItemSubjectToCheck = defineLink({
  apiName: "itemSubjectToCheck",
  one: {
    object: objRepairItem,
    metadata: {
      apiName: "governanceChecks",
      displayName: "governanceChecks",
      pluralDisplayName: "governanceChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceCheck,
    metadata: {
      apiName: "item",
      displayName: "item",
      pluralDisplayName: "item",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "itemId",
});

export const linkPhaseGovernsOperation = defineLink({
  apiName: "phaseGovernsOperation",
  one: {
    object: objWorkflowPhase,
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
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkCheckRecordedInLedger = defineLink({
  apiName: "checkRecordedInLedger",
  one: {
    object: objGovernanceCheck,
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
      apiName: "check",
      displayName: "check",
      pluralDisplayName: "check",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "checkId",
});

export const actionScheduleRepairIntake = defineCreateObjectAction({
  objectType: objRepairIntake,
  apiName: "schedule-repair-intake",
  displayName: "Schedule Repair Intake",
  description: "Create a new repair intake record, scheduling the item for repair and assigning priority.",
  status: "active",
  parameterConfiguration: {
    intakeId: reqStr(),
    itemDescription: reqStr(),
    itemCategory: reqStr(),
    intakeTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceItemPhase = defineCreateObjectAction({
  objectType: objRepairItem,
  apiName: "advance-item-phase",
  displayName: "Advance Item Phase",
  description: "Transition the item's workflow phase forward through the state graph (intake → advise → govern → decide).",
  status: "active",
  parameterConfiguration: {
    itemId: reqStr(),
    itemCondition: reqStr(),
    currentPhase: reqStr(),
    verificationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernanceCheck = defineCreateObjectAction({
  objectType: objGovernanceCheck,
  apiName: "record-governance-check",
  displayName: "Record Governance Check",
  description: "Execute and record a hard governance check against an item, with no override capability.",
  status: "active",
  parameterConfiguration: {
    checkId: reqStr(),
    checkType: reqStr(),
    checkResult: reqStr(),
    checkTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReservePartsSupply = defineCreateObjectAction({
  objectType: objPartsSupply,
  apiName: "reserve-parts-supply",
  displayName: "Reserve Parts Supply",
  description: "Reserve a required part for an item's repair, updating availability status.",
  status: "active",
  parameterConfiguration: {
    supplyId: reqStr(),
    partName: reqStr(),
    quantityNeeded: reqInt(),
    isAvailable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Append an immutable entry to the audit ledger recording an operation outcome.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    operationName: reqStr(),
    entryTimestamp: reqTs(),
    outcome: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateWorkflowPhase = defineCreateObjectAction({
  objectType: objWorkflowPhase,
  apiName: "activate-workflow-phase",
  displayName: "Activate Workflow Phase",
  description: "Activate a new rollout phase, determining which operations auto-commit and which escalate.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    autoCommitOperations: reqStr(),
    escalationOperations: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
