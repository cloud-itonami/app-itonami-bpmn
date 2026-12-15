import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace startProcessInstance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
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
    instanceId: {
      displayName: 'InstanceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    instanceState: {
      displayName: 'InstanceState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    processDefinitionId: {
      displayName: 'ProcessDefinitionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    startedBy: {
      displayName: 'StartedBy';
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
   * Starts a new process instance from an active process definition, recording the startedBy actor and startedAt timestamp.
   */
  export interface Params {
    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly instanceId: ActionParam.PrimitiveType<'string'>;

    readonly instanceState?: ActionParam.PrimitiveType<'string'> | null;

    readonly processDefinitionId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly startedBy: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Starts a new process instance from an active process definition, recording the startedBy actor and startedAt timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: startProcessInstance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<startProcessInstance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Starts a new process instance from an active process definition, recording the startedBy actor and startedAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} instanceId
 * @param {ActionParam.PrimitiveType<"string">} [instanceState]
 * @param {ActionParam.PrimitiveType<"string">} processDefinitionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"string">} startedBy
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface startProcessInstance extends ActionDefinition<startProcessInstance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'startProcessInstance';
    description: 'Starts a new process instance from an active process definition, recording the startedBy actor and startedAt timestamp.';
    displayName: 'Start Process Instance';
    modifiedEntities: {
      BpmnProcessInstance: {
        created: true;
        modified: false;
      };
    };
    parameters: startProcessInstance.ParamsDefinition;
    rid: 'ri.action.start-process-instance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'start-process-instance';

    signatures: startProcessInstance.Signatures;
  };
  apiName: 'startProcessInstance';
  type: 'action';
  unsanitizedApiName: 'start-process-instance';
  osdkMetadata: typeof $osdkMetadata;
}

export const startProcessInstance: startProcessInstance = {
  apiName: 'startProcessInstance',
  type: 'action',
  unsanitizedApiName: 'start-process-instance',
  osdkMetadata: $osdkMetadata,
};
