import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateBootSequence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bootSeqId: {
      displayName: 'BootSeqId';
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
    entryPointOffset: {
      displayName: 'EntryPointOffset';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isWarmBoot: {
      displayName: 'IsWarmBoot';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastUpdatedAt: {
      displayName: 'LastUpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    postureId: {
      displayName: 'PostureId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    psciMethod: {
      displayName: 'PsciMethod';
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
   * Modify the PSCI method, entry point offset, or warm/cold boot flag for an existing boot sequence.
   */
  export interface Params {
    readonly bootSeqId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryPointOffset: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isWarmBoot: ActionParam.PrimitiveType<'boolean'>;

    readonly lastUpdatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly postureId?: ActionParam.PrimitiveType<'string'> | null;

    readonly psciMethod: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Modify the PSCI method, entry point offset, or warm/cold boot flag for an existing boot sequence.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateBootSequence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateBootSequence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Modify the PSCI method, entry point offset, or warm/cold boot flag for an existing boot sequence.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bootSeqId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} entryPointOffset
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isWarmBoot
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdatedAt]
 * @param {ActionParam.PrimitiveType<"string">} [postureId]
 * @param {ActionParam.PrimitiveType<"string">} psciMethod
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateBootSequence extends ActionDefinition<updateBootSequence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateBootSequence';
    description: 'Modify the PSCI method, entry point offset, or warm/cold boot flag for an existing boot sequence.';
    displayName: 'Update Boot Sequence';
    modifiedEntities: {
      BootSequence: {
        created: true;
        modified: false;
      };
    };
    parameters: updateBootSequence.ParamsDefinition;
    rid: 'ri.action.update-boot-sequence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-boot-sequence';

    signatures: updateBootSequence.Signatures;
  };
  apiName: 'updateBootSequence';
  type: 'action';
  unsanitizedApiName: 'update-boot-sequence';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateBootSequence: updateBootSequence = {
  apiName: 'updateBootSequence',
  type: 'action',
  unsanitizedApiName: 'update-boot-sequence',
  osdkMetadata: $osdkMetadata,
};
