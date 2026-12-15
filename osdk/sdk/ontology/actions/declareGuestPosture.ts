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
    bootProtocol: {
      displayName: 'BootProtocol';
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
    declaredAt: {
      displayName: 'DeclaredAt';
      multiplicity: false;
      nullable: true;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAttestationRequired: {
      displayName: 'IsAttestationRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    postureId: {
      displayName: 'PostureId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    teeMode: {
      displayName: 'TeeMode';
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
   * Create or update a guest posture declaration specifying TEE mode, boot protocol, and attestation requirements.
   */
  export interface Params {
    readonly bootProtocol: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly declaredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAttestationRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly postureId: ActionParam.PrimitiveType<'string'>;

    readonly teeMode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a guest posture declaration specifying TEE mode, boot protocol, and attestation requirements.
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
 * Create or update a guest posture declaration specifying TEE mode, boot protocol, and attestation requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bootProtocol
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [declaredAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isAttestationRequired
 * @param {ActionParam.PrimitiveType<"string">} postureId
 * @param {ActionParam.PrimitiveType<"string">} teeMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface declareGuestPosture extends ActionDefinition<declareGuestPosture.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'declareGuestPosture';
    description: 'Create or update a guest posture declaration specifying TEE mode, boot protocol, and attestation requirements.';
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
