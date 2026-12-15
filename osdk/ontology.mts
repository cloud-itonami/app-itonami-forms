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
  description: "Common governed interface for cloud-itonami/app-itonami-forms under ADR-2608130100 and ADR-0093.",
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

export const objFormDefinition = defineObject({
  apiName: "FormDefinition",
  displayName: "Form Definition",
  pluralDisplayName: "Form Definitions",
  description: "A Kotoba form artifact containing field declarations, layout metadata, and the :forms/form resource kind used by the shared office envelope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    formSlug: str(),
    displayName: str(),
    resourceKind: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFormField = defineObject({
  apiName: "FormField",
  displayName: "Form Field",
  pluralDisplayName: "Form Fields",
  description: "A single field declaration within a form definition, carrying type, label, and validation constraints read by forms.validate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fieldName: str(),
    fieldType: str(),
    label: str(),
    isRequired: bool(),
    sortOrder: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValidationRule = defineObject({
  apiName: "ValidationRule",
  displayName: "Validation Rule",
  pluralDisplayName: "Validation Rules",
  description: "A constraint applied to a form field during rehydration, checked by forms.validate after the payload is rehydrated from wire JSON.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleType: str(),
    ruleExpression: str(),
    errorMessage: str(),
    severity: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWireEnvelope = defineObject({
  apiName: "WireEnvelope",
  displayName: "Wire Envelope",
  pluralDisplayName: "Wire Envelopes",
  description: "A transit-serialized form payload wrapped in the shared Kotoba office envelope with application/json content type and :forms/form resource kind.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contentType: str(),
    resourceKind: str(),
    payloadSize: int(),
    submittedAt: ts(),
    isRehydrated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFormResponse = defineObject({
  apiName: "FormResponse",
  displayName: "Form Response",
  pluralDisplayName: "Form Responses",
  description: "A submitted response record produced by forms.responses, containing field values and validation outcomes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    responsePayload: str(),
    isValid: bool(),
    validationErrors: str(),
    submittedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSchemaVersion = defineObject({
  apiName: "SchemaVersion",
  displayName: "Schema Version",
  pluralDisplayName: "Schema Versions",
  description: "A versioned snapshot of the form schema, tracked via schema.edn and used to detect drift between wire payloads and current field definitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    versionNumber: int(),
    schemaEdn: str(),
    commitSha: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFormContainsField = defineLink({
  apiName: "formContainsField",
  one: {
    object: objFormDefinition,
    metadata: {
      apiName: "fields",
      displayName: "fields",
      pluralDisplayName: "fields",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFormField,
    metadata: {
      apiName: "parentForm",
      displayName: "parentForm",
      pluralDisplayName: "parentForm",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFieldHasValidation = defineLink({
  apiName: "fieldHasValidation",
  one: {
    object: objFormField,
    metadata: {
      apiName: "rules",
      displayName: "rules",
      pluralDisplayName: "rules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValidationRule,
    metadata: {
      apiName: "parentField",
      displayName: "parentField",
      pluralDisplayName: "parentField",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFormReceivesResponse = defineLink({
  apiName: "formReceivesResponse",
  one: {
    object: objFormDefinition,
    metadata: {
      apiName: "responses",
      displayName: "responses",
      pluralDisplayName: "responses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFormResponse,
    metadata: {
      apiName: "sourceForm",
      displayName: "sourceForm",
      pluralDisplayName: "sourceForm",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkResponseCarriesEnvelope = defineLink({
  apiName: "responseCarriesEnvelope",
  one: {
    object: objFormResponse,
    metadata: {
      apiName: "envelope",
      displayName: "envelope",
      pluralDisplayName: "envelope",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWireEnvelope,
    metadata: {
      apiName: "sourceResponse",
      displayName: "sourceResponse",
      pluralDisplayName: "sourceResponse",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFormTracksSchemaVersion = defineLink({
  apiName: "formTracksSchemaVersion",
  one: {
    object: objFormDefinition,
    metadata: {
      apiName: "schemaVersions",
      displayName: "schemaVersions",
      pluralDisplayName: "schemaVersions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSchemaVersion,
    metadata: {
      apiName: "trackedForm",
      displayName: "trackedForm",
      pluralDisplayName: "trackedForm",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishFormDefinition = defineCreateObjectAction({
  objectType: objFormDefinition,
  apiName: "publish-form-definition",
  displayName: "Publish Form Definition",
  description: "Sets isActive to true on a FormDefinition, making it available for submission through the wire envelope pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    formSlug: reqStr(),
    displayName: reqStr(),
    resourceKind: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAddValidationRule = defineCreateObjectAction({
  objectType: objValidationRule,
  apiName: "add-validation-rule",
  displayName: "Add Validation Rule",
  description: "Creates a new ValidationRule linked to a FormField, enforcing constraints during rehydration by forms.validate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleType: reqStr(),
    ruleExpression: reqStr(),
    errorMessage: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordFormResponse = defineCreateObjectAction({
  objectType: objFormResponse,
  apiName: "record-form-response",
  displayName: "Record Form Response",
  description: "Captures a submitted response payload and its validation outcome, linking it to the originating FormDefinition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    responsePayload: reqStr(),
    isValid: reqBool(),
    validationErrors: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRehydrateWireEnvelope = defineCreateObjectAction({
  objectType: objWireEnvelope,
  apiName: "rehydrate-wire-envelope",
  displayName: "Rehydrate Wire Envelope",
  description: "Marks a WireEnvelope as rehydrated, converting the projected JSON payload back into a form map with keyword keys and :forms/fields intact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contentType: reqStr(),
    resourceKind: reqStr(),
    payloadSize: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSnapshotSchemaVersion = defineCreateObjectAction({
  objectType: objSchemaVersion,
  apiName: "snapshot-schema-version",
  displayName: "Snapshot Schema Version",
  description: "Records the current schema.edn content and commit SHA as a new SchemaVersion linked to the active FormDefinition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    versionNumber: reqInt(),
    schemaEdn: reqStr(),
    commitSha: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
