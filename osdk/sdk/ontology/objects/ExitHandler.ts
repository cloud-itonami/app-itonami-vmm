import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GuestPosture } from './GuestPosture.js';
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

export namespace ExitHandler {
  export type PropertyKeys =
    | 'createdAt'
    | 'dispatchPriority'
    | 'egressPermitted'
    | 'executionMode'
    | 'exitType'
    | 'governanceStatus'
    | 'handlerId'
    | 'isBlocking'
    | 'lastModifiedAt'
    | 'postureId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly boundPosture: $SingleLinkAccessor<GuestPosture>;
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
     *   display name: 'DispatchPriority'
     */
    readonly dispatchPriority: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExitType'
     */
    readonly exitType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HandlerId'
     */
    readonly handlerId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'IsBlocking'
     */
    readonly isBlocking: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastModifiedAt'
     */
    readonly lastModifiedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PostureId'
     */
    readonly postureId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ExitHandler, ExitHandler.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ExitHandler.Props = keyof ExitHandler.Props,
  > = $Osdk.Instance<ExitHandler, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ExitHandler.Props = keyof ExitHandler.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ExitHandler extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ExitHandler';
  primaryKeyApiName: 'handlerId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ExitHandler.ObjectSet;
    props: ExitHandler.Props;
    linksType: ExitHandler.Links;
    strictProps: ExitHandler.StrictProps;
    requiredProps: 'handlerId';
    apiName: 'ExitHandler';
    description: 'A decision rule governing how a specific MMIO or hypercall exit from a guest is dispatched and handled by the monitor.';
    displayName: 'Exit Handler';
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
      boundPosture: $ObjectMetadata.Link<GuestPosture, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'handlerId';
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
       *   display name: 'DispatchPriority'
       */
      dispatchPriority: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExitType'
       */
      exitType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HandlerId'
       */
      handlerId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsBlocking'
       */
      isBlocking: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastModifiedAt'
       */
      lastModifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PostureId'
       */
      postureId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ExitHandler';
    status: 'ACTIVE';
    titleProperty: 'handlerId';
    type: 'object';
    visibility: undefined;
  };
}

export const ExitHandler = {
  type: 'object',
  apiName: 'ExitHandler',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'handlerId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ExitHandler',
  },
} satisfies ExitHandler & { internalDoNotUseMetadata: { rid: string } } as ExitHandler;
