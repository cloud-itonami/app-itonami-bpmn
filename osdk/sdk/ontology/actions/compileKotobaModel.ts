import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace compileKotobaModel {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    compilationDigest: {
      displayName: 'CompilationDigest';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    compiledAt: {
      displayName: 'CompiledAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isValidated: {
      displayName: 'IsValidated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    modelName: {
      displayName: 'ModelName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    modelVersion: {
      displayName: 'ModelVersion';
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
   * Compiles a Kotoba S-form process model, updating compiledAt, compilationDigest, and isValidated status.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly compilationDigest?: ActionParam.PrimitiveType<'string'> | null;

    readonly compiledAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isValidated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly modelName: ActionParam.PrimitiveType<'string'>;

    readonly modelVersion: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Compiles a Kotoba S-form process model, updating compiledAt, compilationDigest, and isValidated status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: compileKotobaModel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<compileKotobaModel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Compiles a Kotoba S-form process model, updating compiledAt, compilationDigest, and isValidated status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} [compilationDigest]
 * @param {ActionParam.PrimitiveType<"timestamp">} compiledAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isValidated]
 * @param {ActionParam.PrimitiveType<"string">} modelName
 * @param {ActionParam.PrimitiveType<"string">} modelVersion
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface compileKotobaModel extends ActionDefinition<compileKotobaModel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'compileKotobaModel';
    description: 'Compiles a Kotoba S-form process model, updating compiledAt, compilationDigest, and isValidated status.';
    displayName: 'Compile Kotoba Model';
    modifiedEntities: {
      KotobaProcessModel: {
        created: true;
        modified: false;
      };
    };
    parameters: compileKotobaModel.ParamsDefinition;
    rid: 'ri.action.compile-kotoba-model';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compile-kotoba-model';

    signatures: compileKotobaModel.Signatures;
  };
  apiName: 'compileKotobaModel';
  type: 'action';
  unsanitizedApiName: 'compile-kotoba-model';
  osdkMetadata: typeof $osdkMetadata;
}

export const compileKotobaModel: compileKotobaModel = {
  apiName: 'compileKotobaModel',
  type: 'action',
  unsanitizedApiName: 'compile-kotoba-model',
  osdkMetadata: $osdkMetadata,
};
