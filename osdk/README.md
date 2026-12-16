<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-bpmn — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-bpmn-v1`
- **Display Name**: BPMN Process Plane Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `bpmnProcessPlaneToRepositoryAnchor` -> `gov.RepositoryAnchor`, `bpmnProcessPlaneToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 15 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `BpmnProcessDefinition` (PK: `entityId`) — A BPMN 2.0 process definition registered in the process plane, containing the abstract workflow model before instantiation.
- `BpmnProcessInstance` (PK: `entityId`) — A running or completed instance of a BPMN process definition, tracking execution state and lifecycle.
- `BpmnActivityLogEntry` (PK: `entityId`) — A single event log entry recording the execution of one activity within a process instance.
- `KotobaProcessModel` (PK: `entityId`) — A Kotoba S-form process model definition used to compile and validate BPMN workflows through the Kotoba type system.
- `KotobaActivityDefinition` (PK: `entityId`) — A Kotoba S-form activity definition that maps to a BPMN activity within a process model.
- `WasmEngineArtifact` (PK: `entityId`) — A compiled WebAssembly artifact produced from the BPMN process engine, used for execution in the appview plane.
