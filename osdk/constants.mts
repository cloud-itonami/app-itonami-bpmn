export const REPO_FULL_NAME = "cloud-itonami/app-itonami-bpmn" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-bpmn-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.bpmnprocessplane" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiBpmn" as const;
export const ONTOLOGY_DISPLAY_NAME = "BPMN Process Plane Ontology" as const;
export const ONTOLOGY_SUMMARY = "A domain ontology for the BPMN 2.0 process plane: process definitions, started instances, per-activity event logs, and the Kotoba S-form activity/process model that governs them." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "compile-kotoba-model": {
    "objectType": "KotobaProcessModel",
    "primaryKey": "entityId"
  },
  "publish-wasm-artifact": {
    "objectType": "WasmEngineArtifact",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
