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
    bootSeqId: {
      displayName: 'BootSeqId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    compatibleStrings: {
      displayName: 'CompatibleStrings';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cpuCount: {
      displayName: 'CpuCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    fdtSpecId: {
      displayName: 'FdtSpecId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    interruptControllerType: {
      displayName: 'InterruptControllerType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    postureId: {
      displayName: 'PostureId';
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
   * Generate or regenerate a flattened device tree specification based on guest posture and boot sequence constraints.
   */
  export interface Params {
    readonly bootSeqId?: ActionParam.PrimitiveType<'string'> | null;

    readonly compatibleStrings: ActionParam.PrimitiveType<'string'>;

    readonly cpuCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fdtSpecId: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly interruptControllerType: ActionParam.PrimitiveType<'string'>;

    readonly postureId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generate or regenerate a flattened device tree specification based on guest posture and boot sequence constraints.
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
 * Generate or regenerate a flattened device tree specification based on guest posture and boot sequence constraints.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [bootSeqId]
 * @param {ActionParam.PrimitiveType<"string">} compatibleStrings
 * @param {ActionParam.PrimitiveType<"integer">} cpuCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fdtSpecId
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} interruptControllerType
 * @param {ActionParam.PrimitiveType<"string">} [postureId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateFdtSpec extends ActionDefinition<generateFdtSpec.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateFdtSpec';
    description: 'Generate or regenerate a flattened device tree specification based on guest posture and boot sequence constraints.';
    displayName: 'Generate FDT Specification';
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
