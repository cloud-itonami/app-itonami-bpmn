import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBpmnProcessDefinition = defineObject({
  apiName: "BpmnProcessDefinition",
  displayName: "BPMN Process Definition",
  pluralDisplayName: "BPMN Process Definitions",
  description: "A BPMN 2.0 process definition registered in the process plane, containing the abstract workflow model before instantiation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    processId: str(),
    processName: str(),
    processVersion: str(),
    isPublished: bool(),
    publishedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBpmnProcessInstance = defineObject({
  apiName: "BpmnProcessInstance",
  displayName: "BPMN Process Instance",
  pluralDisplayName: "BPMN Process Instances",
  description: "A running or completed instance of a BPMN process definition, tracking execution state and lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    processDefinitionId: str(),
    instanceState: str(),
    startedAt: ts(),
    completedAt: ts(),
    activityCount: int(),
    isCompleted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBpmnActivityLogEntry = defineObject({
  apiName: "BpmnActivityLogEntry",
  displayName: "BPMN Activity Log Entry",
  pluralDisplayName: "BPMN Activity Log Entrys",
  description: "A single event log entry recording the execution of one activity within a process instance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    processInstanceId: str(),
    activityId: str(),
    activityType: str(),
    eventTimestamp: ts(),
    payloadDigest: str(),
    isError: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaProcessModel = defineObject({
  apiName: "KotobaProcessModel",
  displayName: "Kotoba Process Model",
  pluralDisplayName: "Kotoba Process Models",
  description: "A Kotoba S-form process model definition used to compile and validate BPMN workflows through the Kotoba type system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelName: str(),
    modelVersion: str(),
    compiledAt: ts(),
    compilationDigest: str(),
    isValidated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaActivityDefinition = defineObject({
  apiName: "KotobaActivityDefinition",
  displayName: "Kotoba Activity Definition",
  pluralDisplayName: "Kotoba Activity Definitions",
  description: "A Kotoba S-form activity definition that maps to a BPMN activity within a process model.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    activityName: str(),
    activityKind: str(),
    inputSchemaDigest: str(),
    outputSchemaDigest: str(),
    isAsync: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmEngineArtifact = defineObject({
  apiName: "WasmEngineArtifact",
  displayName: "WASM Engine Artifact",
  pluralDisplayName: "WASM Engine Artifacts",
  description: "A compiled WebAssembly artifact produced from the BPMN process engine, used for execution in the appview plane.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactDigest: str(),
    artifactSizeBytes: int(),
    compiledAt: ts(),
    sourceProvenanceDigest: str(),
    isPublished: bool(),
    publicationDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProcessInstanceBelongsToDefinition = defineLink({
  apiName: "processInstanceBelongsToDefinition",
  one: {
    object: objBpmnProcessInstance,
    metadata: {
      apiName: "processInstances",
      displayName: "processInstances",
      pluralDisplayName: "processInstances",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBpmnProcessDefinition,
    metadata: {
      apiName: "originatingDefinition",
      displayName: "originatingDefinition",
      pluralDisplayName: "originatingDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActivityLogBelongsToInstance = defineLink({
  apiName: "activityLogBelongsToInstance",
  one: {
    object: objBpmnActivityLogEntry,
    metadata: {
      apiName: "activityLogEntries",
      displayName: "activityLogEntries",
      pluralDisplayName: "activityLogEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBpmnProcessInstance,
    metadata: {
      apiName: "parentInstance",
      displayName: "parentInstance",
      pluralDisplayName: "parentInstance",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActivityDefinitionBelongsToModel = defineLink({
  apiName: "activityDefinitionBelongsToModel",
  one: {
    object: objKotobaActivityDefinition,
    metadata: {
      apiName: "activityDefinitions",
      displayName: "activityDefinitions",
      pluralDisplayName: "activityDefinitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaProcessModel,
    metadata: {
      apiName: "parentModel",
      displayName: "parentModel",
      pluralDisplayName: "parentModel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWasmArtifactCompiledFromModel = defineLink({
  apiName: "wasmArtifactCompiledFromModel",
  one: {
    object: objWasmEngineArtifact,
    metadata: {
      apiName: "compiledArtifacts",
      displayName: "compiledArtifacts",
      pluralDisplayName: "compiledArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaProcessModel,
    metadata: {
      apiName: "sourceModel",
      displayName: "sourceModel",
      pluralDisplayName: "sourceModel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcessDefinitionValidatedByModel = defineLink({
  apiName: "processDefinitionValidatedByModel",
  one: {
    object: objBpmnProcessDefinition,
    metadata: {
      apiName: "validatedByModels",
      displayName: "validatedByModels",
      pluralDisplayName: "validatedByModels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaProcessModel,
    metadata: {
      apiName: "validatingModel",
      displayName: "validatingModel",
      pluralDisplayName: "validatingModel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "bpmnProcessPlaneToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "bpmnProcessPlaneGovernedRecords",
      displayName: "bpmnProcessPlaneGovernedRecords",
      pluralDisplayName: "bpmnProcessPlaneGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBpmnProcessDefinition,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "bpmnProcessPlaneToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "bpmnProcessPlaneDomainItems",
      displayName: "bpmnProcessPlaneDomainItems",
      pluralDisplayName: "bpmnProcessPlaneDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBpmnProcessDefinition,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPublishProcessDefinition = defineCreateObjectAction({
  objectType: objBpmnProcessDefinition,
  apiName: "publish-process-definition",
  displayName: "Publish Process Definition",
  description: "Publishes a BPMN process definition to the registry, setting isPublished to true and recording the publishedAt timestamp.",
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
  description: "Creates a new process instance from a published process definition, initializing state to STARTED and recording startedAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    processDefinitionId: reqStr(),
    instanceState: reqStr(),
    startedAt: reqTs(),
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
  description: "Marks a running process instance as completed, setting isCompleted to true and recording completedAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    processDefinitionId: reqStr(),
    instanceState: reqStr(),
    startedAt: reqTs(),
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
  description: "Publishes a compiled WASM engine artifact to the registry, setting isPublished to true and recording the publication digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactDigest: reqStr(),
    artifactSizeBytes: reqInt(),
    compiledAt: reqTs(),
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
  description: "Compiles a Kotoba S-form process model, updating compiledAt, compilationDigest, and isValidated status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelName: reqStr(),
    modelVersion: reqStr(),
    compiledAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
