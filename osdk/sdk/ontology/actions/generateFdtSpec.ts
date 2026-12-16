import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateFdtSpec {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    compatibleString: {
      displayName: 'CompatibleString';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fdtCoreRef: {
      displayName: 'FdtCoreRef';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    interruptCount: {
      displayName: 'InterruptCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    isHotpluggable: {
      displayName: 'IsHotpluggable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastGenerated: {
      displayName: 'LastGenerated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    mmioBaseAddress: {
      displayName: 'MmioBaseAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Generate or regenerate a flattened device tree specification from the FDT core decision.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly compatibleString: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fdtCoreRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly interruptCount: ActionParam.PrimitiveType<'integer'>;

    readonly isHotpluggable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastGenerated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly mmioBaseAddress: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generate or regenerate a flattened device tree specification from the FDT core decision.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateFdtSpec.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateFdtSpec.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generate or regenerate a flattened device tree specification from the FDT core decision.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} compatibleString
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [fdtCoreRef]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} interruptCount
 * @param {ActionParam.PrimitiveType<"boolean">} [isHotpluggable]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastGenerated]
 * @param {ActionParam.PrimitiveType<"string">} mmioBaseAddress
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateFdtSpec extends ActionDefinition<generateFdtSpec.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateFdtSpec';
    description: 'Generate or regenerate a flattened device tree specification from the FDT core decision.';
    displayName: 'Generate FDT Spec';
    modifiedEntities: {
      DeviceTreeSpec: {
        created: true;
        modified: false;
      };
    };
    parameters: generateFdtSpec.ParamsDefinition;
    rid: 'ri.action.generate-fdt-spec';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-fdt-spec';

    signatures: generateFdtSpec.Signatures;
  };
  apiName: 'generateFdtSpec';
  type: 'action';
  unsanitizedApiName: 'generate-fdt-spec';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateFdtSpec: generateFdtSpec = {
  apiName: 'generateFdtSpec',
  type: 'action',
  unsanitizedApiName: 'generate-fdt-spec',
  osdkMetadata: $osdkMetadata,
};
