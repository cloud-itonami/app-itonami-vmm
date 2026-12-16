import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace admitDecisionCore {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    coreName: {
      displayName: 'CoreName';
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
    decisionDomain: {
      displayName: 'DecisionDomain';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    invariantCount: {
      displayName: 'InvariantCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    isAdmitted: {
      displayName: 'IsAdmitted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastAdmitted: {
      displayName: 'LastAdmitted';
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
   * Run VALIDATE_AND_EXECUTE admission on a decision core, computing the validation digest and marking it admitted.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly coreName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionDomain: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly invariantCount: ActionParam.PrimitiveType<'integer'>;

    readonly isAdmitted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastAdmitted?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run VALIDATE_AND_EXECUTE admission on a decision core, computing the validation digest and marking it admitted.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: admitDecisionCore.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<admitDecisionCore.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run VALIDATE_AND_EXECUTE admission on a decision core, computing the validation digest and marking it admitted.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} coreName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionDomain
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} invariantCount
 * @param {ActionParam.PrimitiveType<"boolean">} [isAdmitted]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAdmitted]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface admitDecisionCore extends ActionDefinition<admitDecisionCore.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'admitDecisionCore';
    description: 'Run VALIDATE_AND_EXECUTE admission on a decision core, computing the validation digest and marking it admitted.';
    displayName: 'Admit Decision Core';
    modifiedEntities: {
      DecisionCore: {
        created: true;
        modified: false;
      };
    };
    parameters: admitDecisionCore.ParamsDefinition;
    rid: 'ri.action.admit-decision-core';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'admit-decision-core';

    signatures: admitDecisionCore.Signatures;
  };
  apiName: 'admitDecisionCore';
  type: 'action';
  unsanitizedApiName: 'admit-decision-core';
  osdkMetadata: typeof $osdkMetadata;
}

export const admitDecisionCore: admitDecisionCore = {
  apiName: 'admitDecisionCore',
  type: 'action',
  unsanitizedApiName: 'admit-decision-core',
  osdkMetadata: $osdkMetadata,
};
