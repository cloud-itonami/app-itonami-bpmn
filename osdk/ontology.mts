import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-bpmn under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBpmnProcessDefinition = defineObject({
  apiName: "BpmnProcessDefinition",
  displayName: "BPMN Process Definition",
  pluralDisplayName: "BPMN Process Definitions",
  description: "A BPMN 2.0 process definition stored as an AT Protocol record in collection com.etzhayyim.bpmn.process.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    processId: str(),
    processName: str(),
    processVersion: str(),
    xmlBlobUri: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBpmnProcessInstance = defineObject({
  apiName: "BpmnProcessInstance",
  displayName: "BPMN Process Instance",
  pluralDisplayName: "BPMN Process Instances",
  description: "A running or completed instance started from a BPMN process definition, stored as an AT Protocol record in collection com.etzhayyim.bpmn.instance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    instanceId: str(),
    processDefinitionId: str(),
    startedBy: str(),
    startedAt: ts(),
    completedAt: ts(),
    instanceState: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBpmnActivityLogEntry = defineObject({
  apiName: "BpmnActivityLogEntry",
  displayName: "BPMN Activity Log Entry",
  pluralDisplayName: "BPMN Activity Log Entrys",
  description: "A single event log entry recording the execution of one activity within a process instance, stored in collection com.etzhayyim.bpmn.activityLog.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    activityId: str(),
    activityType: str(),
    activityState: str(),
    payloadJson: str(),
    occurredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaProcessModel = defineObject({
  apiName: "KotobaProcessModel",
  displayName: "Kotoba Process Model",
  pluralDisplayName: "Kotoba Process Models",
  description: "A Kotoba S-form process model definition that maps BPMN semantics onto the Kotoba activity/process type system (kotoba/src/process.ts).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelName: str(),
    sourceProcessId: str(),
    activityCount: int(),
    compiledAt: ts(),
    isCompiled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaActivityDefinition = defineObject({
  apiName: "KotobaActivityDefinition",
  displayName: "Kotoba Activity Definition",
  pluralDisplayName: "Kotoba Activity Definitions",
  description: "A Kotoba S-form activity definition representing a single executable step within a Kotoba process model (kotoba/src/activity.ts).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    activityName: str(),
    activityKind: str(),
    inputSchema: str(),
    outputSchema: str(),
    timeoutMs: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmEngineArtifact = defineObject({
  apiName: "WasmEngineArtifact",
  displayName: "WASM Engine Artifact",
  pluralDisplayName: "WASM Engine Artifacts",
  description: "A compiled WebAssembly artifact (bpmn_process.wasm) produced from a Kotoba process model, with provenance and publication metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactUri: str(),
    sourceModelId: str(),
    provenanceEdnUri: str(),
    publicationEdnUri: str(),
    publishedAt: ts(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProcessDefinitionHasInstances = defineLink({
  apiName: "processDefinitionHasInstances",
  one: {
    object: objBpmnProcessDefinition,
    metadata: {
      apiName: "instances",
      displayName: "instances",
      pluralDisplayName: "instances",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBpmnProcessInstance,
    metadata: {
      apiName: "definition",
      displayName: "definition",
      pluralDisplayName: "definition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcessInstanceHasActivityLogs = defineLink({
  apiName: "processInstanceHasActivityLogs",
  one: {
    object: objBpmnProcessInstance,
    metadata: {
      apiName: "activityLogs",
      displayName: "activityLogs",
      pluralDisplayName: "activityLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBpmnActivityLogEntry,
    metadata: {
      apiName: "instance",
      displayName: "instance",
      pluralDisplayName: "instance",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcessDefinitionHasKotobaModel = defineLink({
  apiName: "processDefinitionHasKotobaModel",
  one: {
    object: objBpmnProcessDefinition,
    metadata: {
      apiName: "kotobaModels",
      displayName: "kotobaModels",
      pluralDisplayName: "kotobaModels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaProcessModel,
    metadata: {
      apiName: "sourceDefinition",
      displayName: "sourceDefinition",
      pluralDisplayName: "sourceDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKotobaModelHasActivityDefinitions = defineLink({
  apiName: "kotobaModelHasActivityDefinitions",
  one: {
    object: objKotobaProcessModel,
    metadata: {
      apiName: "activityDefinitions",
      displayName: "activityDefinitions",
      pluralDisplayName: "activityDefinitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaActivityDefinition,
    metadata: {
      apiName: "parentModel",
      displayName: "parentModel",
      pluralDisplayName: "parentModel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKotobaModelCompiledToWasm = defineLink({
  apiName: "kotobaModelCompiledToWasm",
  one: {
    object: objKotobaProcessModel,
    metadata: {
      apiName: "wasmArtifacts",
      displayName: "wasmArtifacts",
      pluralDisplayName: "wasmArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmEngineArtifact,
    metadata: {
      apiName: "sourceModel",
      displayName: "sourceModel",
      pluralDisplayName: "sourceModel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishProcessDefinition = defineCreateObjectAction({
  objectType: objBpmnProcessDefinition,
  apiName: "publish-process-definition",
  displayName: "Publish Process Definition",
  description: "Publishes a new BPMN 2.0 process definition to the AT Protocol registry (collection com.etzhayyim.bpmn.process) and sets isActive to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    processId: reqStr(),
    processName: reqStr(),
    processVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionStartProcessInstance = defineCreateObjectAction({
  objectType: objBpmnProcessInstance,
  apiName: "start-process-instance",
  displayName: "Start Process Instance",
  description: "Starts a new process instance from an active process definition, recording the startedBy actor and startedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    instanceId: reqStr(),
    processDefinitionId: reqStr(),
    startedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteProcessInstance = defineCreateObjectAction({
  objectType: objBpmnProcessInstance,
  apiName: "complete-process-instance",
  displayName: "Complete Process Instance",
  description: "Marks a running process instance as completed, setting completedAt and instanceState to 'completed'.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    instanceId: reqStr(),
    processDefinitionId: reqStr(),
    startedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompileKotobaModel = defineCreateObjectAction({
  objectType: objKotobaProcessModel,
  apiName: "compile-kotoba-model",
  displayName: "Compile Kotoba Model",
  description: "Compiles a Kotoba S-form process model to WASM, updating compiledAt and setting isCompiled to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelName: reqStr(),
    sourceProcessId: reqStr(),
    activityCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishWasmArtifact = defineCreateObjectAction({
  objectType: objWasmEngineArtifact,
  apiName: "publish-wasm-artifact",
  displayName: "Publish WASM Artifact",
  description: "Publishes a compiled WASM artifact to the registry, recording provenance and publication metadata and setting isPublished to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactUri: reqStr(),
    sourceModelId: reqStr(),
    provenanceEdnUri: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
