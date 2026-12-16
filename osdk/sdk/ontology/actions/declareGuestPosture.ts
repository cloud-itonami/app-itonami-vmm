import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace declareGuestPosture {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    guestName: {
      displayName: 'GuestName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastPostureUpdate: {
      displayName: 'LastPostureUpdate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    memoryMiB: {
      displayName: 'MemoryMiB';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    postureLevel: {
      displayName: 'PostureLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    teeType: {
      displayName: 'TeeType';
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
    vcpuCount: {
      displayName: 'VcpuCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Create or update a guest posture record with TEE type, security level, and resource allocations.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly guestName: ActionParam.PrimitiveType<'string'>;

    readonly lastPostureUpdate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly memoryMiB?: ActionParam.PrimitiveType<'double'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly postureLevel: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly teeType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vcpuCount?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a guest posture record with TEE type, security level, and resource allocations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: declareGuestPosture.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<declareGuestPosture.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a guest posture record with TEE type, security level, and resource allocations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} guestName
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastPostureUpdate]
 * @param {ActionParam.PrimitiveType<"double">} [memoryMiB]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} postureLevel
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} teeType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [vcpuCount]
 */
export interface declareGuestPosture extends ActionDefinition<declareGuestPosture.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'declareGuestPosture';
    description: 'Create or update a guest posture record with TEE type, security level, and resource allocations.';
    displayName: 'Declare Guest Posture';
    modifiedEntities: {
      GuestPosture: {
        created: true;
        modified: false;
      };
    };
    parameters: declareGuestPosture.ParamsDefinition;
    rid: 'ri.action.declare-guest-posture';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'declare-guest-posture';

    signatures: declareGuestPosture.Signatures;
  };
  apiName: 'declareGuestPosture';
  type: 'action';
  unsanitizedApiName: 'declare-guest-posture';
  osdkMetadata: typeof $osdkMetadata;
}

export const declareGuestPosture: declareGuestPosture = {
  apiName: 'declareGuestPosture',
  type: 'action',
  unsanitizedApiName: 'declare-guest-posture',
  osdkMetadata: $osdkMetadata,
};
