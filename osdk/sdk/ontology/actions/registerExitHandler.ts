import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerExitHandler {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    avgLatencyUs: {
      displayName: 'AvgLatencyUs';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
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
    exitCoreRef: {
      displayName: 'ExitCoreRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    exitReason: {
      displayName: 'ExitReason';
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
    handlerFunction: {
      displayName: 'HandlerFunction';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isBlocking: {
      displayName: 'IsBlocking';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastRegistered: {
      displayName: 'LastRegistered';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Register a new MMIO or HVC exit handler for a guest posture, binding it to an exit core KIR.
   */
  export interface Params {
    readonly avgLatencyUs?: ActionParam.PrimitiveType<'double'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exitCoreRef: ActionParam.PrimitiveType<'string'>;

    readonly exitReason: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handlerFunction: ActionParam.PrimitiveType<'string'>;

    readonly isBlocking?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastRegistered?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new MMIO or HVC exit handler for a guest posture, binding it to an exit core KIR.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerExitHandler.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerExitHandler.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new MMIO or HVC exit handler for a guest posture, binding it to an exit core KIR.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [avgLatencyUs]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} exitCoreRef
 * @param {ActionParam.PrimitiveType<"string">} exitReason
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} handlerFunction
 * @param {ActionParam.PrimitiveType<"boolean">} [isBlocking]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRegistered]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerExitHandler extends ActionDefinition<registerExitHandler.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerExitHandler';
    description: 'Register a new MMIO or HVC exit handler for a guest posture, binding it to an exit core KIR.';
    displayName: 'Register Exit Handler';
    modifiedEntities: {
      ExitHandler: {
        created: true;
        modified: false;
      };
    };
    parameters: registerExitHandler.ParamsDefinition;
    rid: 'ri.action.register-exit-handler';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-exit-handler';

    signatures: registerExitHandler.Signatures;
  };
  apiName: 'registerExitHandler';
  type: 'action';
  unsanitizedApiName: 'register-exit-handler';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerExitHandler: registerExitHandler = {
  apiName: 'registerExitHandler',
  type: 'action',
  unsanitizedApiName: 'register-exit-handler',
  osdkMetadata: $osdkMetadata,
};
