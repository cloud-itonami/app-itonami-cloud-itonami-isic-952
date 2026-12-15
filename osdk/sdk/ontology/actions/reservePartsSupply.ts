import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reservePartsSupply {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    estimatedArrival: {
      displayName: 'EstimatedArrival';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isAvailable: {
      displayName: 'IsAvailable';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    itemId: {
      displayName: 'ItemId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    partName: {
      displayName: 'PartName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantityNeeded: {
      displayName: 'QuantityNeeded';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    supplierName: {
      displayName: 'SupplierName';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    supplyId: {
      displayName: 'SupplyId';
      multiplicity: false;
      nullable: false;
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
   * Reserve a required part for an item's repair, updating availability status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedArrival?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAvailable: ActionParam.PrimitiveType<'boolean'>;

    readonly itemId?: ActionParam.PrimitiveType<'string'> | null;

    readonly partName: ActionParam.PrimitiveType<'string'>;

    readonly quantityNeeded: ActionParam.PrimitiveType<'integer'>;

    readonly supplierName?: ActionParam.PrimitiveType<'string'> | null;

    readonly supplyId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Reserve a required part for an item's repair, updating availability status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reservePartsSupply.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reservePartsSupply.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Reserve a required part for an item's repair, updating availability status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [estimatedArrival]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isAvailable
 * @param {ActionParam.PrimitiveType<"string">} [itemId]
 * @param {ActionParam.PrimitiveType<"string">} partName
 * @param {ActionParam.PrimitiveType<"integer">} quantityNeeded
 * @param {ActionParam.PrimitiveType<"string">} [supplierName]
 * @param {ActionParam.PrimitiveType<"string">} supplyId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reservePartsSupply extends ActionDefinition<reservePartsSupply.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reservePartsSupply';
    description: "Reserve a required part for an item's repair, updating availability status.";
    displayName: 'Reserve Parts Supply';
    modifiedEntities: {
      PartsSupply: {
        created: true;
        modified: false;
      };
    };
    parameters: reservePartsSupply.ParamsDefinition;
    rid: 'ri.action.reserve-parts-supply';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reserve-parts-supply';

    signatures: reservePartsSupply.Signatures;
  };
  apiName: 'reservePartsSupply';
  type: 'action';
  unsanitizedApiName: 'reserve-parts-supply';
  osdkMetadata: typeof $osdkMetadata;
}

export const reservePartsSupply: reservePartsSupply = {
  apiName: 'reservePartsSupply',
  type: 'action',
  unsanitizedApiName: 'reserve-parts-supply',
  osdkMetadata: $osdkMetadata,
};
