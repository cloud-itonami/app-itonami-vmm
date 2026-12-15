import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyKirFreshness {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    checksum: {
      displayName: 'Checksum';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    coreId: {
      displayName: 'CoreId';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    sourceCoreId: {
      displayName: 'SourceCoreId';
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
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Recompute the checksum of the shipped KIR artifact and compare against the stored checksum to confirm it matches the current Kotoba source.
   */
  export interface Params {
    readonly artifactId: ActionParam.PrimitiveType<'string'>;

    readonly checksum: ActionParam.PrimitiveType<'string'>;

    readonly coreId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly sourceCoreId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recompute the checksum of the shipped KIR artifact and compare against the stored checksum to confirm it matches the current Kotoba source.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyKirFreshness.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyKirFreshness.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recompute the checksum of the shipped KIR artifact and compare against the stored checksum to confirm it matches the current Kotoba source.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactId
 * @param {ActionParam.PrimitiveType<"string">} checksum
 * @param {ActionParam.PrimitiveType<"string">} [coreId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isVerified
 * @param {ActionParam.PrimitiveType<"string">} sourceCoreId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 */
export interface verifyKirFreshness extends ActionDefinition<verifyKirFreshness.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyKirFreshness';
    description: 'Recompute the checksum of the shipped KIR artifact and compare against the stored checksum to confirm it matches the current Kotoba source.';
    displayName: 'Verify KIR Freshness';
    modifiedEntities: {
      OracleArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyKirFreshness.ParamsDefinition;
    rid: 'ri.action.verify-kir-freshness';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-kir-freshness';

    signatures: verifyKirFreshness.Signatures;
  };
  apiName: 'verifyKirFreshness';
  type: 'action';
  unsanitizedApiName: 'verify-kir-freshness';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyKirFreshness: verifyKirFreshness = {
  apiName: 'verifyKirFreshness',
  type: 'action',
  unsanitizedApiName: 'verify-kir-freshness',
  osdkMetadata: $osdkMetadata,
};
