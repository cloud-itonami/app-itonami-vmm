import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BootSequence } from './BootSequence.js';
import type { ExitHandler } from './ExitHandler.js';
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

export namespace GuestPosture {
  export type PropertyKeys =
    | 'bootProtocol'
    | 'createdAt'
    | 'declaredAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isAttestationRequired'
    | 'postureId'
    | 'teeMode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly boundExitHandlers: ExitHandler.ObjectSet;
    readonly constrainedFdtSpecs: DeviceTreeSpec.ObjectSet;
    readonly governedBootSequences: BootSequence.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BootProtocol'
     */
    readonly bootProtocol: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeclaredAt'
     */
    readonly declaredAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsAttestationRequired'
     */
    readonly isAttestationRequired: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PostureId'
     */
    readonly postureId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TeeMode'
     */
    readonly teeMode: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<GuestPosture, GuestPosture.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GuestPosture.Props = keyof GuestPosture.Props,
  > = $Osdk.Instance<GuestPosture, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GuestPosture.Props = keyof GuestPosture.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GuestPosture extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GuestPosture';
  primaryKeyApiName: 'postureId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GuestPosture.ObjectSet;
    props: GuestPosture.Props;
    linksType: GuestPosture.Links;
    strictProps: GuestPosture.StrictProps;
    requiredProps: 'postureId';
    apiName: 'GuestPosture';
    description: 'A declared security and execution posture for a foreign guest, including TEE attestation requirements and boot constraints.';
    displayName: 'Guest Posture';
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
      boundExitHandlers: $ObjectMetadata.Link<ExitHandler, true>;
      constrainedFdtSpecs: $ObjectMetadata.Link<DeviceTreeSpec, true>;
      governedBootSequences: $ObjectMetadata.Link<BootSequence, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'postureId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BootProtocol'
       */
      bootProtocol: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeclaredAt'
       */
      declaredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsAttestationRequired'
       */
      isAttestationRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PostureId'
       */
      postureId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TeeMode'
       */
      teeMode: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.GuestPosture';
    status: 'ACTIVE';
    titleProperty: 'postureId';
    type: 'object';
    visibility: undefined;
  };
}

export const GuestPosture = {
  type: 'object',
  apiName: 'GuestPosture',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'postureId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GuestPosture',
  },
} satisfies GuestPosture & { internalDoNotUseMetadata: { rid: string } } as GuestPosture;
