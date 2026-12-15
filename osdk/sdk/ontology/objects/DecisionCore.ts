import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OracleArtifact } from './OracleArtifact.js';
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

export namespace DecisionCore {
  export type PropertyKeys =
    | 'coreId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isFresh'
    | 'kirArtifactPath'
    | 'lastCompiledAt'
    | 'sourcePath'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly producedArtifacts: OracleArtifact.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CoreId'
     */
    readonly coreId: $PropType['string'];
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsFresh'
     */
    readonly isFresh: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KirArtifactPath'
     */
    readonly kirArtifactPath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastCompiledAt'
     */
    readonly lastCompiledAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourcePath'
     */
    readonly sourcePath: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DecisionCore, DecisionCore.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DecisionCore.Props = keyof DecisionCore.Props,
  > = $Osdk.Instance<DecisionCore, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DecisionCore.Props = keyof DecisionCore.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DecisionCore extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DecisionCore';
  primaryKeyApiName: 'coreId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DecisionCore.ObjectSet;
    props: DecisionCore.Props;
    linksType: DecisionCore.Links;
    strictProps: DecisionCore.StrictProps;
    requiredProps: 'coreId';
    apiName: 'DecisionCore';
    description: 'A Kotoba source module that encodes a specific VMM decision domain (boot, exit, fdt, tee) and compiles to a KIR artifact.';
    displayName: 'Decision Core';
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
      producedArtifacts: $ObjectMetadata.Link<OracleArtifact, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'coreId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CoreId'
       */
      coreId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsFresh'
       */
      isFresh: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KirArtifactPath'
       */
      kirArtifactPath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastCompiledAt'
       */
      lastCompiledAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourcePath'
       */
      sourcePath: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.DecisionCore';
    status: 'ACTIVE';
    titleProperty: 'coreId';
    type: 'object';
    visibility: undefined;
  };
}

export const DecisionCore = {
  type: 'object',
  apiName: 'DecisionCore',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'coreId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DecisionCore',
  },
} satisfies DecisionCore & { internalDoNotUseMetadata: { rid: string } } as DecisionCore;
