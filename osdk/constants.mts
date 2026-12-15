export const REPO_FULL_NAME = "cloud-itonami/app-itonami-forms" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-forms-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiforms" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiForms" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Form Registry" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Kotoba form definitions, field schemas, validation rules, and wire-envelope submissions managed by the itonami-forms CLJC library." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-forms-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FormDefinition": "entityId",
  "FormField": "entityId",
  "ValidationRule": "entityId",
  "WireEnvelope": "entityId",
  "FormResponse": "entityId",
  "SchemaVersion": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-form-definition": {
    "objectType": "FormDefinition",
    "primaryKey": "entityId"
  },
  "add-validation-rule": {
    "objectType": "ValidationRule",
    "primaryKey": "entityId"
  },
  "record-form-response": {
    "objectType": "FormResponse",
    "primaryKey": "entityId"
  },
  "rehydrate-wire-envelope": {
    "objectType": "WireEnvelope",
    "primaryKey": "entityId"
  },
  "snapshot-schema-version": {
    "objectType": "SchemaVersion",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
