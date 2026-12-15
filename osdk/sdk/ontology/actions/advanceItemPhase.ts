import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceItemPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentPhase: {
      displayName: 'CurrentPhase';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    intakeId: {
      displayName: 'IntakeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    itemCondition: {
      displayName: 'ItemCondition';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    itemId: {
      displayName: 'ItemId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repairCompleted: {
      displayName: 'RepairCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    verificationStatus: {
      displayName: 'VerificationStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Transition the item's workflow phase forward through the state graph (intake → advise → govern → decide).
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentPhase: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly itemCondition: ActionParam.PrimitiveType<'string'>;

    readonly itemId: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repairCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationStatus: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transition the item's workflow phase forward through the state graph (intake → advise → govern → decide).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceItemPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceItemPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transition the item's workflow phase forward through the state graph (intake → advise → govern → decide).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentPhase
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [intakeId]
 * @param {ActionParam.PrimitiveType<"string">} itemCondition
 * @param {ActionParam.PrimitiveType<"string">} itemId
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"boolean">} [repairCompleted]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verificationStatus
 */
export interface advanceItemPhase extends ActionDefinition<advanceItemPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceItemPhase';
    description: "Transition the item's workflow phase forward through the state graph (intake → advise → govern → decide).";
    displayName: 'Advance Item Phase';
    modifiedEntities: {
      RepairItem: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceItemPhase.ParamsDefinition;
    rid: 'ri.action.advance-item-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-item-phase';

    signatures: advanceItemPhase.Signatures;
  };
  apiName: 'advanceItemPhase';
  type: 'action';
  unsanitizedApiName: 'advance-item-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceItemPhase: advanceItemPhase = {
  apiName: 'advanceItemPhase',
  type: 'action',
  unsanitizedApiName: 'advance-item-phase',
  osdkMetadata: $osdkMetadata,
};
