import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GuestPosture } from './GuestPosture.js';
import type { DeviceTreeSpec } from './DeviceTreeSpec.js';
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

export namespace BootSequence {
  export type PropertyKeys =
    | 'bootSeqId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entryPointOffset'
    | 'executionMode'
    | 'governanceStatus'
    | 'isWarmBoot'
    | 'lastUpdatedAt'
    | 'postureId'
    | 'psciMethod'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governingPosture: $SingleLinkAccessor<GuestPosture>;
    readonly referencedFdtSpecs: DeviceTreeSpec.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BootSeqId'
     */
    readonly bootSeqId: $PropType['string'];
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
     *   display name: 'EntryPointOffset'
     */
    readonly entryPointOffset: $PropType['integer'] | undefined;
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
     *   display name: 'IsWarmBoot'
     */
    readonly isWarmBoot: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastUpdatedAt'
     */
    readonly lastUpdatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PostureId'
     */
    readonly postureId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PsciMethod'
     */
    readonly psciMethod: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<BootSequence, BootSequence.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BootSequence.Props = keyof BootSequence.Props,
  > = $Osdk.Instance<BootSequence, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BootSequence.Props = keyof BootSequence.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BootSequence extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BootSequence';
  primaryKeyApiName: 'bootSeqId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BootSequence.ObjectSet;
    props: BootSequence.Props;
    linksType: BootSequence.Links;
    strictProps: BootSequence.StrictProps;
    requiredProps: 'bootSeqId';
    apiName: 'BootSequence';
    description: 'An ordered sequence of boot decisions for bringing up a foreign guest on AArch64, including PSCI and HVC coordination.';
    displayName: 'Boot Sequence';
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
      governingPosture: $ObjectMetadata.Link<GuestPosture, false>;
      referencedFdtSpecs: $ObjectMetadata.Link<DeviceTreeSpec, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'bootSeqId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BootSeqId'
       */
      bootSeqId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'EntryPointOffset'
       */
      entryPointOffset: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IsWarmBoot'
       */
      isWarmBoot: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastUpdatedAt'
       */
      lastUpdatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PostureId'
       */
      postureId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PsciMethod'
       */
      psciMethod: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.BootSequence';
    status: 'ACTIVE';
    titleProperty: 'bootSeqId';
    type: 'object';
    visibility: undefined;
  };
}

export const BootSequence = {
  type: 'object',
  apiName: 'BootSequence',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'bootSeqId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BootSequence',
  },
} satisfies BootSequence & { internalDoNotUseMetadata: { rid: string } } as BootSequence;
