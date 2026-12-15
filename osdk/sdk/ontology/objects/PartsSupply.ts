import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RepairItem } from './RepairItem.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PartsSupply {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'estimatedArrival'
    | 'executionMode'
    | 'governanceStatus'
    | 'isAvailable'
    | 'itemId'
    | 'partName'
    | 'quantityNeeded'
    | 'supplierName'
    | 'supplyId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly item: $SingleLinkAccessor<RepairItem>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimatedArrival'
     */
    readonly estimatedArrival: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsAvailable'
     */
    readonly isAvailable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ItemId'
     */
    readonly itemId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PartName'
     */
    readonly partName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuantityNeeded'
     */
    readonly quantityNeeded: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SupplierName'
     */
    readonly supplierName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SupplyId'
     */
    readonly supplyId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PartsSupply, PartsSupply.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PartsSupply.Props = keyof PartsSupply.Props,
  > = $Osdk.Instance<PartsSupply, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PartsSupply.Props = keyof PartsSupply.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PartsSupply extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PartsSupply';
  primaryKeyApiName: 'supplyId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PartsSupply.ObjectSet;
    props: PartsSupply.Props;
    linksType: PartsSupply.Links;
    strictProps: PartsSupply.StrictProps;
    requiredProps: 'supplyId';
    apiName: 'PartsSupply';
    description: 'A parts or supply item required for a repair job, tracked through procurement and availability.';
    displayName: 'Parts & Supply Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      item: $ObjectMetadata.Link<RepairItem, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'supplyId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedArrival'
       */
      estimatedArrival: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsAvailable'
       */
      isAvailable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ItemId'
       */
      itemId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PartName'
       */
      partName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuantityNeeded'
       */
      quantityNeeded: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SupplierName'
       */
      supplierName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SupplyId'
       */
      supplyId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PartsSupply';
    status: 'ACTIVE';
    titleProperty: 'supplyId';
    type: 'object';
    visibility: undefined;
  };
}

export const PartsSupply = {
  type: 'object',
  apiName: 'PartsSupply',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'supplyId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PartsSupply',
  },
} satisfies PartsSupply & { internalDoNotUseMetadata: { rid: string } } as PartsSupply;
