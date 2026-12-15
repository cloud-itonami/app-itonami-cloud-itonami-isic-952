import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordGovernanceCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkId: {
      displayName: 'CheckId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    checkResult: {
      displayName: 'CheckResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    checkTimestamp: {
      displayName: 'CheckTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    checkType: {
      displayName: 'CheckType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isOverridePermitted: {
      displayName: 'IsOverridePermitted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    itemId: {
      displayName: 'ItemId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reasoning: {
      displayName: 'Reasoning';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Execute and record a hard governance check against an item, with no override capability.
   */
  export interface Params {
    readonly checkId: ActionParam.PrimitiveType<'string'>;

    readonly checkResult: ActionParam.PrimitiveType<'string'>;

    readonly checkTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly checkType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOverridePermitted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly itemId?: ActionParam.PrimitiveType<'string'> | null;

    readonly reasoning?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute and record a hard governance check against an item, with no override capability.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordGovernanceCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordGovernanceCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute and record a hard governance check against an item, with no override capability.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checkId
 * @param {ActionParam.PrimitiveType<"string">} checkResult
 * @param {ActionParam.PrimitiveType<"timestamp">} checkTimestamp
 * @param {ActionParam.PrimitiveType<"string">} checkType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOverridePermitted]
 * @param {ActionParam.PrimitiveType<"string">} [itemId]
 * @param {ActionParam.PrimitiveType<"string">} [reasoning]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordGovernanceCheck extends ActionDefinition<recordGovernanceCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordGovernanceCheck';
    description: 'Execute and record a hard governance check against an item, with no override capability.';
    displayName: 'Record Governance Check';
    modifiedEntities: {
      GovernanceCheck: {
        created: true;
        modified: false;
      };
    };
    parameters: recordGovernanceCheck.ParamsDefinition;
    rid: 'ri.action.record-governance-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-governance-check';

    signatures: recordGovernanceCheck.Signatures;
  };
  apiName: 'recordGovernanceCheck';
  type: 'action';
  unsanitizedApiName: 'record-governance-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordGovernanceCheck: recordGovernanceCheck = {
  apiName: 'recordGovernanceCheck',
  type: 'action',
  unsanitizedApiName: 'record-governance-check',
  osdkMetadata: $osdkMetadata,
};
