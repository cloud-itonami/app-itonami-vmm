import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BootSequence } from './BootSequence.js';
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

export namespace DeviceTreeSpec {
  export type PropertyKeys =
    | 'bootSeqId'
    | 'compatibleStrings'
    | 'cpuCount'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'fdtSpecId'
    | 'generatedAt'
    | 'governanceStatus'
    | 'interruptControllerType'
    | 'postureId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly constrainingPosture: $SingleLinkAccessor<GuestPosture>;
    readonly referencingBootSequences: $SingleLinkAccessor<BootSequence>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BootSeqId'
     */
    readonly bootSeqId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CompatibleStrings'
     */
    readonly compatibleStrings: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CpuCount'
     */
    readonly cpuCount: $PropType['integer'] | undefined;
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FdtSpecId'
     */
    readonly fdtSpecId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GeneratedAt'
     */
    readonly generatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InterruptControllerType'
     */
    readonly interruptControllerType: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DeviceTreeSpec, DeviceTreeSpec.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DeviceTreeSpec.Props = keyof DeviceTreeSpec.Props,
  > = $Osdk.Instance<DeviceTreeSpec, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DeviceTreeSpec.Props = keyof DeviceTreeSpec.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DeviceTreeSpec extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DeviceTreeSpec';
  primaryKeyApiName: 'fdtSpecId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DeviceTreeSpec.ObjectSet;
    props: DeviceTreeSpec.Props;
    linksType: DeviceTreeSpec.Links;
    strictProps: DeviceTreeSpec.StrictProps;
    requiredProps: 'fdtSpecId';
    apiName: 'DeviceTreeSpec';
    description: 'A specification for the flattened device tree (FDT) passed to a foreign guest at boot time.';
    displayName: 'Device Tree Specification';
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
      constrainingPosture: $ObjectMetadata.Link<GuestPosture, false>;
      referencingBootSequences: $ObjectMetadata.Link<BootSequence, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'fdtSpecId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BootSeqId'
       */
      bootSeqId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CompatibleStrings'
       */
      compatibleStrings: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CpuCount'
       */
      cpuCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FdtSpecId'
       */
      fdtSpecId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GeneratedAt'
       */
      generatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InterruptControllerType'
       */
      interruptControllerType: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.DeviceTreeSpec';
    status: 'ACTIVE';
    titleProperty: 'fdtSpecId';
    type: 'object';
    visibility: undefined;
  };
}

export const DeviceTreeSpec = {
  type: 'object',
  apiName: 'DeviceTreeSpec',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'fdtSpecId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DeviceTreeSpec',
  },
} satisfies DeviceTreeSpec & { internalDoNotUseMetadata: { rid: string } } as DeviceTreeSpec;
