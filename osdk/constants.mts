export const REPO_FULL_NAME = "cloud-itonami/app-itonami-bpmn" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-bpmn-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.bpmnprocessplane" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiBpmn" as const;
export const ONTOLOGY_DISPLAY_NAME = "BPMN Process Plane Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for BPMN 2.0 process definitions, running instances, activity logs, Kotoba process models, and WASM engine artifacts within the etzhayyim BPMN plane." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "bpmnProcessPlaneToRepositoryAnchor",
    "fromObject": "BpmnProcessDefinition",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "bpmnProcessPlaneToCanonicalParent",
    "fromObject": "BpmnProcessDefinition",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 15 as const;
export const SDK_PACKAGE_NAME = "@itonami/bpmn-process-plane-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BpmnProcessDefinition": "entityId",
  "BpmnProcessInstance": "entityId",
  "BpmnActivityLogEntry": "entityId",
  "KotobaProcessModel": "entityId",
  "KotobaActivityDefinition": "entityId",
  "WasmEngineArtifact": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-process-definition": {
    "objectType": "BpmnProcessDefinition",
    "primaryKey": "entityId"
  },
  "start-process-instance": {
    "objectType": "BpmnProcessInstance",
    "primaryKey": "entityId"
  },
  "complete-process-instance": {
    "objectType": "BpmnProcessInstance",
    "primaryKey": "entityId"
  },
  "publish-wasm-artifact": {
    "objectType": "WasmEngineArtifact",
    "primaryKey": "entityId"
  },
  "compile-kotoba-model": {
    "objectType": "KotobaProcessModel",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
