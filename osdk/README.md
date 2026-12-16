<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-forms — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-forms-v1`
- **Display Name**: Itonami Forms Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiFormsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiFormsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `FormDefinition` (PK: `entityId`) — A versioned Kotoba S-form definition that describes the structure and intent of a form artifact.
- `FormField` (PK: `entityId`) — A single field within a FormDefinition, carrying type, label, and validation constraints.
- `ValidationRule` (PK: `entityId`) — A constraint rule attached to a FormField, enforcing data quality at admission time.
- `FormResponse` (PK: `entityId`) — A captured respondent submission against a published FormDefinition.
- `SchemaVersion` (PK: `entityId`) — An immutable snapshot of the form schema at a point in time, used for version pinning and drift detection.
- `WireEnvelope` (PK: `entityId`) — A Kotoba office envelope wrapping a form payload for transit, using application/json and :forms/form resource kind.
