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

export const objFormDefinition = defineObject({
  apiName: "FormDefinition",
  displayName: "Form Definition",
  pluralDisplayName: "Form Definitions",
  description: "A versioned Kotoba S-form definition that describes the structure and intent of a form artifact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    formName: str(),
    resourceKind: str(),
    schemaVersionId: str(),
    isPublished: bool(),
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

export const objFormField = defineObject({
  apiName: "FormField",
  displayName: "Form Field",
  pluralDisplayName: "Form Fields",
  description: "A single field within a FormDefinition, carrying type, label, and validation constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fieldName: str(),
    fieldLabel: str(),
    fieldType: str(),
    isRequired: bool(),
    sortOrder: int(),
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

export const objValidationRule = defineObject({
  apiName: "ValidationRule",
  displayName: "Validation Rule",
  pluralDisplayName: "Validation Rules",
  description: "A constraint rule attached to a FormField, enforcing data quality at admission time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleType: str(),
    ruleExpression: str(),
    isActive: bool(),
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

export const objFormResponse = defineObject({
  apiName: "FormResponse",
  displayName: "Form Response",
  pluralDisplayName: "Form Responses",
  description: "A captured respondent submission against a published FormDefinition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    respondentId: str(),
    payloadJson: str(),
    isRehydrated: bool(),
    submittedAt: ts(),
    validationPassed: bool(),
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

export const objSchemaVersion = defineObject({
  apiName: "SchemaVersion",
  displayName: "Schema Version",
  pluralDisplayName: "Schema Versions",
  description: "An immutable snapshot of the form schema at a point in time, used for version pinning and drift detection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    versionLabel: str(),
    schemaDigest: str(),
    fieldCount: int(),
    snapshotAt: ts(),
    isCurrent: bool(),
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

export const objWireEnvelope = defineObject({
  apiName: "WireEnvelope",
  displayName: "Wire Envelope",
  pluralDisplayName: "Wire Envelopes",
  description: "A Kotoba office envelope wrapping a form payload for transit, using application/json and :forms/form resource kind.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    envelopeKind: str(),
    contentType: str(),
    resourceKind: str(),
    transitSha: str(),
    sealedAt: ts(),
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

export const linkFormDefinitionHasFields = defineLink({
  apiName: "formDefinitionHasFields",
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

export const linkFormFieldCarriesRules = defineLink({
  apiName: "formFieldCarriesRules",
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
      apiName: "governedField",
      displayName: "governedField",
      pluralDisplayName: "governedField",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFormDefinitionPinnedToVersion = defineLink({
  apiName: "formDefinitionPinnedToVersion",
  one: {
    object: objFormDefinition,
    metadata: {
      apiName: "pinnedVersions",
      displayName: "pinnedVersions",
      pluralDisplayName: "pinnedVersions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSchemaVersion,
    metadata: {
      apiName: "pinnedDefinitions",
      displayName: "pinnedDefinitions",
      pluralDisplayName: "pinnedDefinitions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFormResponseSubmittedAgainst = defineLink({
  apiName: "formResponseSubmittedAgainst",
  one: {
    object: objFormResponse,
    metadata: {
      apiName: "responses",
      displayName: "responses",
      pluralDisplayName: "responses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFormDefinition,
    metadata: {
      apiName: "targetForm",
      displayName: "targetForm",
      pluralDisplayName: "targetForm",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWireEnvelopeCarriesResponse = defineLink({
  apiName: "wireEnvelopeCarriesResponse",
  one: {
    object: objWireEnvelope,
    metadata: {
      apiName: "carriedResponses",
      displayName: "carriedResponses",
      pluralDisplayName: "carriedResponses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFormResponse,
    metadata: {
      apiName: "sourceEnvelope",
      displayName: "sourceEnvelope",
      pluralDisplayName: "sourceEnvelope",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiFormsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiFormsGovernedRecords",
      displayName: "itonamiFormsGovernedRecords",
      pluralDisplayName: "itonamiFormsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFormDefinition,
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
  apiName: "itonamiFormsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiFormsDomainItems",
      displayName: "itonamiFormsDomainItems",
      pluralDisplayName: "itonamiFormsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFormDefinition,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPublishFormDefinition = defineCreateObjectAction({
  objectType: objFormDefinition,
  apiName: "publish-form-definition",
  displayName: "Publish Form Definition",
  description: "Marks a FormDefinition as published, making it available for response capture on the wire.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    formName: reqStr(),
    resourceKind: reqStr(),
    schemaVersionId: reqStr(),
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
  description: "Creates a new ValidationRule and links it to a FormField for enforcement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleType: reqStr(),
    ruleExpression: reqStr(),
    isActive: reqBool(),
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
  description: "Captures a respondent submission as a FormResponse linked to the target FormDefinition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    respondentId: reqStr(),
    payloadJson: reqStr(),
    isRehydrated: reqBool(),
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
  description: "Freezes the current FormDefinition field set into an immutable SchemaVersion snapshot.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    versionLabel: reqStr(),
    schemaDigest: reqStr(),
    fieldCount: reqInt(),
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
  description: "Rehydrates a sealed WireEnvelope payload from transit wire form back into structured form data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    envelopeKind: reqStr(),
    contentType: reqStr(),
    resourceKind: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
