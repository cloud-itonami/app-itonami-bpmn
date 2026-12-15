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
    activityCount: {
      displayName: 'ActivityCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    compiledAt: {
      displayName: 'CompiledAt';
      multiplicity: false;
      nullable: true;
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
    isCompiled: {
      displayName: 'IsCompiled';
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
    sourceProcessId: {
      displayName: 'SourceProcessId';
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
   * Compiles a Kotoba S-form process model to WASM, updating compiledAt and setting isCompiled to true.
   */
  export interface Params {
    readonly activityCount: ActionParam.PrimitiveType<'integer'>;

    readonly compiledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompiled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly modelName: ActionParam.PrimitiveType<'string'>;

    readonly sourceProcessId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Compiles a Kotoba S-form process model to WASM, updating compiledAt and setting isCompiled to true.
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
 * Compiles a Kotoba S-form process model to WASM, updating compiledAt and setting isCompiled to true.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} activityCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [compiledAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompiled]
 * @param {ActionParam.PrimitiveType<"string">} modelName
 * @param {ActionParam.PrimitiveType<"string">} sourceProcessId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface compileKotobaModel extends ActionDefinition<compileKotobaModel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'compileKotobaModel';
    description: 'Compiles a Kotoba S-form process model to WASM, updating compiledAt and setting isCompiled to true.';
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
